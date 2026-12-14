import React, { useState, useEffect } from 'react';
import {
  X,
  Store,
  MapPin,
  Search,
  Navigation,
  PlusCircle,
  Trash2,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import {
  INDIAN_STATES,
  loadCustomMarkets,
  saveCustomMarket,
  deleteCustomMarket,
  geocodeMarketLocation,
  MARKETS_UPDATED_EVENT
} from '../services/customMarkets';

export default function AddMarketModal({
  isOpen,
  onClose,
  selectedLang = 'english',
  initialQuery = '',
  onSelectMarket
}) {
  const isOdia = selectedLang === 'odia';
  const isHindi = selectedLang === 'hindi';

  const [marketName, setMarketName] = useState(initialQuery || '');
  const [stateName, setStateName] = useState('Odisha');
  const [pincode, setPincode] = useState('');
  const [lat, setLat] = useState('');
  const [lon, setLon] = useState('');
  const [isLocating, setIsLocating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [savedMarkets, setSavedMarkets] = useState(() => loadCustomMarkets());

  useEffect(() => {
    if (isOpen && initialQuery) {
      setMarketName(initialQuery);
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    const sync = () => setSavedMarkets(loadCustomMarkets());
    window.addEventListener(MARKETS_UPDATED_EVENT, sync);
    return () => window.removeEventListener(MARKETS_UPDATED_EVENT, sync);
  }, []);

  if (!isOpen) return null;

  const handleAutoFetchGps = async () => {
    if (!marketName.trim() && !pincode.trim()) {
      setErrorMsg(
        isOdia
          ? 'GPS ଖୋଜିବା ପାଇଁ ଦୟାକରି ବଜାର ନାମ କିମ୍ବା ପିନକୋଡ୍ ଦିଅନ୍ତୁ।'
          : isHindi
          ? 'GPS खोजने के लिए कृपया मंडी का नाम या पिनकोड दर्ज करें।'
          : 'Enter a market name or pincode to auto-fetch GPS coordinates.'
      );
      return;
    }
    setErrorMsg('');
    setSuccessMsg('');
    setIsLocating(true);
    try {
      const result = await geocodeMarketLocation({
        marketName: marketName.trim(),
        state: stateName,
        pincode: pincode.trim()
      });
      setLat(String(result.lat));
      setLon(String(result.lon));
      if (result.resolvedState && INDIAN_STATES.includes(result.resolvedState)) {
        setStateName(result.resolvedState);
      }
      if (result.resolvedPincode && !pincode.trim()) {
        setPincode(result.resolvedPincode);
      }
      setSuccessMsg(
        `GPS matched: ${result.lat}, ${result.lon}${result.resolvedState ? ` (${result.resolvedState})` : ''}`
      );
    } catch (err) {
      setErrorMsg(err.message || 'Could not auto-fetch GPS coordinates.');
    } finally {
      setIsLocating(false);
    }
  };

  const handleUseCurrentGps = () => {
    if (!navigator.geolocation) {
      setErrorMsg('GPS is not supported on this device.');
      return;
    }
    setErrorMsg('');
    setSuccessMsg('');
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(String(Number(pos.coords.latitude.toFixed(4))));
        setLon(String(Number(pos.coords.longitude.toFixed(4))));
        setSuccessMsg('Current device GPS coordinates captured.');
        setIsLocating(false);
      },
      () => {
        setErrorMsg('Unable to read current GPS. Please allow location access or use Auto-Fetch GPS.');
        setIsLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanName = marketName.trim();
    if (!cleanName) {
      setErrorMsg('Please enter New Market / Mandi name.');
      return;
    }

    let finalLat = lat.trim();
    let finalLon = lon.trim();
    let finalState = stateName;
    let finalPin = pincode.trim();

    // Auto-resolve GPS if user hasn't fetched it yet
    if (!finalLat || !finalLon) {
      setIsLocating(true);
      try {
        const res = await geocodeMarketLocation({
          marketName: cleanName,
          state: stateName,
          pincode: finalPin
        });
        finalLat = String(res.lat);
        finalLon = String(res.lon);
        if (res.resolvedState && INDIAN_STATES.includes(res.resolvedState)) {
          finalState = res.resolvedState;
        }
        if (res.resolvedPincode && !finalPin) {
          finalPin = res.resolvedPincode;
        }
        setLat(finalLat);
        setLon(finalLon);
        setStateName(finalState);
        setPincode(finalPin);
      } catch (err) {
        setIsLocating(false);
        setErrorMsg(err.message || 'Please fetch or enter GPS coordinates.');
        return;
      }
      setIsLocating(false);
    }

    try {
      const saved = saveCustomMarket({
        name: cleanName,
        state: finalState,
        pincode: finalPin,
        lat: Number(finalLat),
        lon: Number(finalLon)
      });
      setSavedMarkets(loadCustomMarkets());
      setSuccessMsg(`"${saved.name}" added to ToofanSathi Market Database!`);
      setMarketName('');
      setPincode('');
      setLat('');
      setLon('');
      if (onSelectMarket) {
        onSelectMarket(saved);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save market.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-white">
                {isOdia
                  ? 'ନୂତନ ବଜାର / ମଣ୍ଡି ଓ GPS ଯୋଡ଼ନ୍ତୁ'
                  : isHindi
                  ? 'नई मंडी / बाज़ार व GPS जोड़ें'
                  : 'Add Market / Mandi & GPS to Database'}
              </h2>
              <p className="text-[11px] text-slate-400">
                {isOdia
                  ? 'ବଜାର ନାମ, ରାଜ୍ୟ, ପିନକୋଡ୍ ଓ GPS ଠିକଣା ସେଭ୍ କରନ୍ତୁ'
                  : isHindi
                  ? 'मंडी नाम, राज्य, पिनकोड व GPS निर्देशांक डेटाबेस में जोड़ें'
                  : 'Save missing markets with State, Pincode & auto-matched GPS coordinates'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 space-y-4">
          <form onSubmit={handleSave} className="space-y-3">
            {/* New Market Name */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">
                {isOdia ? 'ନୂତନ ବଜାର / ମଣ୍ଡି ନାମ *' : isHindi ? 'नई मंडी / बाज़ार का नाम *' : 'New Market / Mandi Name *'}
              </label>
              <input
                type="text"
                value={marketName}
                onChange={(e) => setMarketName(e.target.value)}
                placeholder="e.g., Attabira RMC, Anand APMC, Kolar Mandi..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* State + Pincode */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  {isOdia ? 'ରାଜ୍ୟ *' : isHindi ? 'राज्य *' : 'State *'}
                </label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-500"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  {isOdia ? 'ପିନକୋଡ୍' : isHindi ? 'पिनकोड' : 'Pincode'}
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="e.g., 768027"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* GPS Lookup Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleAutoFetchGps}
                disabled={isLocating}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-sky-600/20 hover:bg-sky-600/30 border border-sky-500/40 text-sky-300 font-bold text-xs cursor-pointer disabled:opacity-60"
              >
                {isLocating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                <span>Auto-Fetch GPS</span>
              </button>
              <button
                type="button"
                onClick={handleUseCurrentGps}
                disabled={isLocating}
                className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs cursor-pointer disabled:opacity-60"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Use My GPS</span>
              </button>
            </div>

            {/* GPS Lat / Lon */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  GPS Latitude
                </label>
                <input
                  type="text"
                  value={lat}
                  onChange={(e) => setLat(e.target.value)}
                  placeholder="Auto or e.g. 21.3672"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  GPS Longitude
                </label>
                <input
                  type="text"
                  value={lon}
                  onChange={(e) => setLon(e.target.value)}
                  placeholder="Auto or e.g. 83.7815"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-xl bg-red-950/50 border border-red-700/60 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            {successMsg && (
              <div className="p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-700/60 text-xs text-emerald-200 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLocating}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg shadow-amber-500/20 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60"
            >
              <PlusCircle className="w-4 h-4" />
              <span>
                {isOdia ? 'ବଜାର ଡାଟାବେସ୍‌ରେ ସେଭ୍ କରନ୍ତୁ' : isHindi ? 'डेटाबेस में मंडी जोड़ें' : 'Save Market & Activate Tracking'}
              </span>
            </button>
          </form>

          {/* Saved Custom Markets List */}
          {savedMarkets.length > 0 && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-3.5 space-y-2">
              <h3 className="text-xs font-extrabold text-slate-200 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Added Markets ({savedMarkets.length})</span>
              </h3>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {savedMarkets.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => {
                      if (onSelectMarket) onSelectMarket(m);
                      onClose();
                    }}
                    className="flex items-center justify-between gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl px-3 py-2 text-xs cursor-pointer transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-white truncate">{m.name}</div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {m.state}
                        {m.pincode ? ` • PIN ${m.pincode}` : ''} • {m.lat}, {m.lon}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSavedMarkets(deleteCustomMarket(m.id));
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/40 cursor-pointer"
                      title="Delete market"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
