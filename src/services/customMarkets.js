import { ALL_INDIA_REGIONS } from '../data/districts';

const CUSTOM_MARKETS_KEY = 'toofansathi_custom_markets_v1';
export const MARKETS_UPDATED_EVENT = 'toofansathi:markets-updated';

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman & Nicobar Islands',
  'Chandigarh',
  'Dadra & Nagar Haveli and Daman & Diu',
  'Delhi',
  'Jammu & Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry'
];

export function loadCustomMarkets() {
  try {
    const raw = localStorage.getItem(CUSTOM_MARKETS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getAllMergedRegions() {
  const custom = loadCustomMarkets();
  return [...ALL_INDIA_REGIONS, ...custom];
}

function notifyMarketsUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(MARKETS_UPDATED_EVENT));
  }
}

export function saveCustomMarket({ name, state, pincode = '', lat, lon }) {
  const cleanName = String(name || '').trim();
  const cleanState = String(state || '').trim() || 'India';
  const cleanPincode = String(pincode || '').trim();
  const numLat = Number(lat);
  const numLon = Number(lon);

  if (!cleanName || !Number.isFinite(numLat) || !Number.isFinite(numLon)) {
    throw new Error('Market name and valid GPS coordinates are required.');
  }

  const slug = cleanName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
  const id = `custom_${slug}_${Date.now().toString(36)}`;

  const newEntry = {
    id,
    name: cleanName,
    state: cleanState,
    pincode: cleanPincode,
    basin: 'Custom Market',
    lat: Number(numLat.toFixed(4)),
    lon: Number(numLon.toFixed(4)),
    highRisk: false,
    isMajorCity: false,
    isCustom: true,
    category: cleanPincode ? `Farmer Market • PIN ${cleanPincode}` : 'Farmer Added Market',
    market: `${cleanName}${cleanPincode ? ` (PIN: ${cleanPincode})` : ''}`,
    deoc: '112',
    addedAt: new Date().toISOString()
  };

  const existing = loadCustomMarkets();
  // Avoid exact duplicate by name + state
  const filtered = existing.filter(
    (m) =>
      !(
        m.name.toLowerCase() === cleanName.toLowerCase() &&
        m.state.toLowerCase() === cleanState.toLowerCase()
      )
  );
  const updated = [newEntry, ...filtered].slice(0, 50);

  try {
    localStorage.setItem(CUSTOM_MARKETS_KEY, JSON.stringify(updated));
  } catch {
    // ignore quota error
  }
  notifyMarketsUpdated();
  return newEntry;
}

export function deleteCustomMarket(id) {
  const existing = loadCustomMarkets();
  const updated = existing.filter((m) => m.id !== id);
  try {
    localStorage.setItem(CUSTOM_MARKETS_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  notifyMarketsUpdated();
  return updated;
}

/**
 * Resolve GPS coordinates, State, and Pincode for an Indian market name / pincode.
 * Uses Open-Meteo Geocoding first, then OpenStreetMap Nominatim as fallback.
 */
export async function geocodeMarketLocation({ marketName = '', state = '', pincode = '' }) {
  const cleanName = String(marketName || '').trim();
  const cleanState = String(state || '').trim();
  const cleanPin = String(pincode || '').trim();

  // 1. Try Open-Meteo Geocoding API (fast, no-cors issues, India-filtered)
  if (cleanName) {
    try {
      const omUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
        cleanName
      )}&count=8&language=en&format=json`;
      const res = await fetch(omUrl);
      if (res.ok) {
        const data = await res.json();
        const indiaMatches = (data.results || []).filter(
          (r) => r.country_code === 'IN' || r.country === 'India'
        );
        const stateMatch = cleanState
          ? indiaMatches.find((r) =>
              String(r.admin1 || '')
                .toLowerCase()
                .includes(cleanState.toLowerCase())
            )
          : null;
        const best = stateMatch || indiaMatches[0];
        if (best) {
          return {
            lat: Number(best.latitude.toFixed(4)),
            lon: Number(best.longitude.toFixed(4)),
            resolvedName: best.name || cleanName,
            resolvedState: best.admin1 || cleanState || '',
            resolvedPincode: cleanPin
          };
        }
      }
    } catch {
      // fall through to Nominatim
    }
  }

  // 2. Fallback to OpenStreetMap Nominatim (supports pincodes & smaller towns/mandis)
  const parts = [cleanName, cleanPin, cleanState, 'India'].filter(Boolean).join(', ');
  if (parts) {
    try {
      const nomUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        parts
      )}&countrycodes=in&format=json&addressdetails=1&limit=3`;
      const res = await fetch(nomUrl, {
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        const items = await res.json();
        if (Array.isArray(items) && items.length > 0) {
          const top = items[0];
          const addr = top.address || {};
          return {
            lat: Number(parseFloat(top.lat).toFixed(4)),
            lon: Number(parseFloat(top.lon).toFixed(4)),
            resolvedName:
              cleanName ||
              addr.city ||
              addr.town ||
              addr.village ||
              addr.county ||
              'Custom Market',
            resolvedState: addr.state || cleanState || '',
            resolvedPincode: addr.postcode || cleanPin || ''
          };
        }
      }
    } catch {
      // ignore network error
    }
  }

  throw new Error('Could not find GPS coordinates for this market. Please enter GPS manually or use Current GPS.');
}
