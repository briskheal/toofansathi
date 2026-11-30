import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, Circle, Polyline, Polygon, useMap, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import {
  MapPin,
  Radio,
  Satellite,
  Info,
  Crosshair,
  RefreshCw,
  Check,
  Globe2,
  Compass,
  Layers,
  ArrowRight,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Waves,
  Eye,
  Sliders,
  Wind,
  ShieldAlert,
  History,
  Sun,
  Sprout,
  CheckCircle2,
  Mountain
} from 'lucide-react';
import { calculateDistanceKm } from '../services/cycloneEngine';
import { getStateAgroIntelligence } from '../data/agroIntelligence';
import { HISTORICAL_STORM_TRACKS, getHistoricalStorm } from '../data/historicalStormTracks';

// Dynamic Real-Time Storm Progression Engine based on Current Clock Time
export function getLiveAkvanState() {
  const now = new Date();
  const date = now.getDate();
  const hours = now.getHours() + now.getMinutes() / 60;
  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

  // On Nov 21, 2026 or later, Cyclone Akvan has completed landfall and weakened inland
  const isPostLandfallDay = date >= 21 || now.getMonth() > 10 || now.getFullYear() > 2026;

  let liveIndex = 6;
  let landfallPhase = 'weakened_inland';
  let landfallTitle = '🟢 Cyclone Weakened into Well-Marked Low (Landfall Completed)';
  let landfallBadge = 'WEAKENED LOW';
  let landfallStatus = '✅ Landfall Completed Yesterday (20 Nov 13:00 IST)';
  let landfallWindow = 'Landfall Completed: 20 Nov 12:30–13:30 IST';
  let landfallDetail = `Live Situation (${timeStr} IST): Severe Cyclone Akvan made landfall near Gopalpur yesterday and rapidly weakened. It is now a Well-Marked Low Pressure Area centered inland at 22.50°N, 84.80°E over North Odisha / Jharkhand border. Destructive gale winds have ceased.`;
  let landfallAction = 'Coastal Red Alerts withdrawn. Port warning signals lowered to LC-III. Watch for localized waterlogging and fallen branches in northern interior.';

  if (!isPostLandfallDay) {
    // 20 Nov Progression
    if (hours < 7.0) {
      liveIndex = 0;
      landfallPhase = 'approaching';
      landfallTitle = '⚠️ Severe Cyclone Akvan Approaching Coast';
      landfallBadge = 'APPROACHING COAST';
      landfallStatus = 'Landfall Expected: 12:00 PM – 03:00 PM';
      landfallWindow = 'Expected Landfall Window: Today 12:00 PM – 03:00 PM IST';
      landfallDetail = `Observed center ~40 km offshore. Advancing NNW towards Gopalpur / Padmapur sector at 16 km/h.`;
      landfallAction = 'Ensure evacuation to designated cyclone shelters is completed immediately.';
    } else if (hours < 11.0) {
      liveIndex = 1;
      landfallPhase = 'approaching';
      landfallTitle = '⚠️ Severe Cyclone Akvan Approaching Coast';
      landfallBadge = 'APPROACHING COAST';
      landfallStatus = 'Landfall Expected: 12:00 PM – 03:00 PM';
      landfallWindow = 'Expected Landfall Window: Today 12:00 PM – 03:00 PM IST';
      landfallDetail = `Observed center ~40 km offshore. Advancing NNW towards Gopalpur / Padmapur sector at 16 km/h.`;
      landfallAction = 'Ensure evacuation to designated cyclone shelters is completed immediately.';
    } else if (hours < 14.5) {
      liveIndex = 2;
      landfallPhase = 'in_progress';
      landfallTitle = '🚨 Landfall In Progress (Eyewall Crossing Coast)';
      landfallBadge = 'LANDFALL ONGOING';
      landfallStatus = 'Eyewall Crossing Now (Gopalpur / Padmapur)';
      landfallWindow = 'Active Landfall Window: Ongoing (12:00 PM – 03:00 PM IST)';
      landfallDetail = `Live Situation (${timeStr} IST): Forward eyewall of Severe Cyclone Akvan is traversing South Odisha coastline right now. Maximum destructive winds (95–115 km/h, gusts 125 km/h) & 1.0–1.5m peak storm surge inundation occurring along Ganjam & Srikakulam coastal belt.`;
      landfallAction = 'PEAK DANGER: Stay strictly indoors in pucca shelters. Do not venture out even during temporary lull if the eye passes overhead!';
    } else if (hours < 17.5) {
      liveIndex = 3;
      landfallPhase = 'inland';
      landfallTitle = '⚠️ Landfall Completed • Eye Moving Inland';
      landfallBadge = 'EYE MOVING INLAND';
      landfallStatus = 'Landfall Completed (~01:30 PM) • Eye Inland';
      landfallWindow = 'Landfall Crossing Completed';
      landfallDetail = `Live Situation (${timeStr} IST): Cyclone Akvan crossed coast near Gopalpur between 12:00 PM & 01:30 PM. Center is now advancing inland across Ganjam & Gajapati districts heading NNW at 16 km/h.`;
      landfallAction = 'Heavy inland squalls, flash floods, and uprooted trees alert across Rayagada, Gajapati & Ganjam interior.';
    } else if (hours < 21.5) {
      liveIndex = 4;
      landfallPhase = 'weakening';
      landfallTitle = '🟠 Weakening into Cyclonic Storm / Depression';
      landfallBadge = 'WEAKENING INLAND';
      landfallStatus = 'Weakening System Inland';
      landfallWindow = 'Post-Landfall Stage';
      landfallDetail = `Live Situation (${timeStr} IST): System weakened over central Odisha interior. Torrential rains persisting across Boudh, Kandhamal & Sambalpur.`;
      landfallAction = 'Avoid waterlogged areas, fallen power lines, and swollen riverbanks.';
    } else {
      liveIndex = 5;
      landfallPhase = 'weakening';
      landfallTitle = '🟠 Inland Deep Depression';
      landfallBadge = 'DEEP DEPRESSION';
      landfallStatus = 'Depression over Central Odisha';
      landfallWindow = 'Weakening Rapidly';
      landfallDetail = `Live Situation (${timeStr} IST): System center over Boudh/Sambalpur area.`;
      landfallAction = 'Avoid waterlogged areas and swollen riverbanks.';
    }
  } else {
    // Nov 21 or later
    const isPostStormDate = (now.getDate() >= 22 && now.getMonth() >= 10) || now.getFullYear() > 2026;
    if (isPostStormDate) {
      return {
        liveIndex: 6,
        timeStr,
        isNormalDay: true,
        landfallPhase: 'dissipated',
        landfallTitle: '🟢 Basin All-Clear: Cyclone Akvan Dissipated (Landfall 20 Nov)',
        landfallBadge: 'DISSIPATED',
        landfallStatus: '✅ System Dissipated • Fair Weather Routine',
        landfallWindow: 'Landfall Completed: 20 Nov 2026',
        landfallDetail: `Situation (${timeStr} IST): Severe Cyclone Akvan made landfall on 20 Nov near Gopalpur and weakened into an inland depression before dissipating. There are currently no active tropical storms in the Bay of Bengal or Arabian Sea.`,
        landfallAction: 'Normal agricultural operations, paddy sun-drying, and coastal marine fishing fully permitted.'
      };
    }

    if (hours < 5.0) {
      liveIndex = 5;
      landfallPhase = 'weakening';
      landfallTitle = '🟠 Inland Deep Depression';
      landfallBadge = 'DEEP DEPRESSION';
      landfallStatus = 'Deep Depression over Central Odisha';
      landfallWindow = 'Post-Landfall Night Track';
      landfallDetail = `Live Situation (${timeStr} IST): Cyclone remnant tracked across Sambalpur and Angul as a Deep Depression.`;
      landfallAction = 'Stay clear of waterlogged roads and low bridges.';
    } else {
      liveIndex = 6;
      landfallPhase = 'weakened_inland';
      landfallTitle = '🟢 Cyclone Weakened into Well-Marked Low (Landfall Completed)';
      landfallBadge = 'WEAKENED LOW';
      landfallStatus = '✅ Landfall Completed (20 Nov 13:00 IST)';
      landfallWindow = 'Landfall Completed: 20 Nov 12:30–13:30 IST';
      landfallDetail = `Live Situation (${timeStr} IST): Severe Cyclone Akvan made landfall near Gopalpur on 20 Nov and rapidly weakened. Destructive gale winds have ceased.`;
      landfallAction: 'Coastal Red Alerts withdrawn. Port warning signals lowered to LC-III. Watch for localized waterlogging in northern interior.';
    }
  }

  return {
    liveIndex,
    timeStr,
    landfallPhase,
    landfallTitle,
    landfallBadge,
    landfallStatus,
    landfallWindow,
    landfallDetail,
    landfallAction
  };
}

// Chronological Multi-Stage Storm Progressions (Zoom Earth & IMD Consensus Track)
export const AKVAN_TIMELINE_STEPS = [
  { id: 'step-0', time: '05:30 AM', date: '20 Nov', lat: 17.40, lon: 83.80, stage: 'Deep Depression', status: 'Advancing off Visakhapatnam Coast', wind: '75–85 km/h', gusts: '100 km/h', pressure: '992 hPa' },
  { id: 'step-1', time: '08:00 AM', date: '20 Nov', lat: 18.10, lon: 83.40, stage: 'Severe Cyclone Akvan (Morning Eye)', status: 'Observed Center ~40 km off Padmapur / Gopalpur Coast', wind: '95 km/h', gusts: '115 km/h', pressure: '988 hPa' },
  { id: 'step-2', time: '12:00 PM', date: '20 Nov', lat: 18.90, lon: 83.60, stage: 'Landfall Completed', status: 'Eyewall Crossed Coast (Gopalpur / Padmapur Sector)', wind: '95–115 km/h', gusts: '125 km/h', pressure: '988 hPa', isLandfall: true },
  { id: 'step-3', time: '03:00 PM', date: '20 Nov', lat: 19.35, lon: 83.75, stage: 'Eye Moving Inland', status: 'Ganjam, Gajapati & Eastern Ghats Interior', wind: '80–90 km/h', gusts: '105 km/h', pressure: '992 hPa' },
  { id: 'step-4', time: '06:00 PM', date: '20 Nov', lat: 19.80, lon: 83.90, stage: 'Cyclonic Storm', status: 'Inland Crossing Rayagada / Kandhamal border', wind: '70–80 km/h', gusts: '90 km/h', pressure: '996 hPa' },
  { id: 'step-5', time: '12:00 AM', date: '21 Nov', lat: 21.10, lon: 84.30, stage: 'Inland Deep Depression', status: 'Central Odisha (Boudh / Angul / Sambalpur)', wind: '50–60 km/h', gusts: '70 km/h', pressure: '1000 hPa' },
  { id: 'step-6', time: '06:00 AM', date: '21 Nov', lat: 22.50, lon: 84.80, stage: 'Well-Marked Low (Dissipated)', status: 'North Odisha & Jharkhand Border (System Dissipated)', wind: '35–45 km/h', gusts: '55 km/h', pressure: '1004 hPa', isDissipated: true }
];

// Clean Minimalist Map Dot Icons - Clutter-Free with Hover/Tap Details
const userDotIcon = L.divIcon({
  className: 'custom-user-dot',
  html: `<div style="position:relative; width:18px; height:18px; cursor:pointer; display:flex; align-items:center; justify-content:center;">
          <div style="position:absolute; inset:-4px; border-radius:50%; background:#38bdf8; opacity:0.5; animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="width:14px; height:14px; border-radius:50%; background:#0284c7; border:2.5px solid #ffffff; box-shadow:0 0 10px #38bdf8; display:flex; align-items:center; justify-content:center;">
            <div style="width:4px; height:4px; border-radius:50%; background:#ffffff;"></div>
          </div>
         </div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9]
});

const landfallDotIcon = L.divIcon({
  className: 'custom-landfall-dot',
  html: `<div style="position:relative; width:20px; height:20px; cursor:pointer; display:flex; align-items:center; justify-content:center;">
          <div style="position:absolute; inset:-4px; border-radius:50%; background:#ef4444; opacity:0.5; animation: ping 1.4s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="width:16px; height:16px; border-radius:50%; background:#dc2626; border:2.5px solid #ffffff; box-shadow:0 0 10px #ef4444; display:flex; align-items:center; justify-content:center; color:white; font-size:9px; font-weight:bold;">
            🎯
          </div>
         </div>`,
  iconSize: [20, 20],
  iconAnchor: [10, 10]
});

const milestoneDotIcon = L.divIcon({
  className: 'custom-milestone-dot',
  html: `<div style="position:relative; width:12px; height:12px; cursor:pointer; display:flex; align-items:center; justify-content:center;">
          <div style="width:10px; height:10px; border-radius:50%; background:#ea580c; border:2px solid #ffffff; box-shadow:0 0 6px rgba(0,0,0,0.6);"></div>
         </div>`,
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

const cycloneBobIcon = L.divIcon({
  className: 'custom-cyclone-bob',
  html: `<div style="position:relative; width:30px; height:30px;">
          <div style="position:absolute; inset:0; border-radius:50%; background:#ef4444; opacity:0.5; animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="position:absolute; inset:4px; border-radius:50%; background:#dc2626; border:2px solid #ffffff; display:flex; align-items:center; justify-content:center; color:white; font-size:11px; font-weight:bold;">🌀</div>
         </div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const cycloneArbIcon = L.divIcon({
  className: 'custom-cyclone-arb',
  html: `<div style="position:relative; width:30px; height:30px;">
          <div style="position:absolute; inset:0; border-radius:50%; background:#f59e0b; opacity:0.5; animation: ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="position:absolute; inset:4px; border-radius:50%; background:#d97706; border:2px solid #ffffff; display:flex; align-items:center; justify-content:center; color:white; font-size:11px; font-weight:bold;">🌀</div>
         </div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 15]
});

const calmSeaBuoyIcon = L.divIcon({
  className: 'custom-calm-buoy',
  html: `<div style="position:relative; width:28px; height:28px; cursor:pointer; display:flex; align-items:center; justify-content:center;">
          <div style="position:absolute; inset:0px; border-radius:50%; background:#10b981; opacity:0.35; animation: ping 2.5s cubic-bezier(0, 0, 0.2, 1) infinite;"></div>
          <div style="width:24px; height:24px; border-radius:50%; background:#064e3b; border:2px solid #34d399; box-shadow:0 0 10px #10b981; display:flex; align-items:center; justify-content:center; font-size:12px;">
            🌊
          </div>
         </div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

// Animated Rain & Easterly Wave Icons (Clean icon-only markers; details appear on hover tooltip)
const rainThunderPulseIcon = L.divIcon({
  className: 'custom-rain-thunder',
  html: `<div style="position:relative; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:32px; height:32px; border-radius:50%; background:rgba(15,23,42,0.92); border:2px solid #f59e0b; box-shadow:0 0 12px rgba(245,158,11,0.55); display:flex; align-items:center; justify-content:center; gap:1px;">
            <span style="font-size:15px;">⛈️</span>
            <span class="lightning-anim" style="font-size:10px; color:#fde047; font-weight:900; margin-left:-2px;">⚡</span>
          </div>
          <div style="display:flex; gap:2px; font-size:9px; margin-top:1px;">
            <span class="rain-drop-anim">💧</span>
            <span class="rain-drop-anim" style="animation-delay:0.3s;">💧</span>
            <span class="rain-drop-anim" style="animation-delay:0.6s;">💧</span>
          </div>
         </div>`,
  iconSize: [36, 44],
  iconAnchor: [18, 18]
});

const rainAreaPulseIcon = () => L.divIcon({
  className: 'custom-rain-area',
  html: `<div style="position:relative; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:28px; height:28px; border-radius:50%; background:rgba(15,23,42,0.92); border:1.5px solid #38bdf8; box-shadow:0 0 10px rgba(56,189,248,0.45); display:flex; align-items:center; justify-content:center;">
            <span style="font-size:14px;">🌧️</span>
          </div>
          <div style="display:flex; gap:2px; font-size:8px; margin-top:1px;">
            <span class="rain-drop-anim">💧</span>
            <span class="rain-drop-anim" style="animation-delay:0.4s;">💧</span>
          </div>
         </div>`,
  iconSize: [30, 38],
  iconAnchor: [15, 15]
});

// Animated Snowfall & Mountain Freeze Icon (J&K, Ladakh, Himachal, Uttarakhand)
const snowfallPulseIcon = () => L.divIcon({
  className: 'custom-snow-pulse',
  html: `<div style="position:relative; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:30px; height:30px; border-radius:50%; background:rgba(15,23,42,0.92); border:1.5px solid #38bdf8; box-shadow:0 0 12px rgba(56,189,248,0.55); display:flex; align-items:center; justify-content:center;">
            <span style="font-size:15px;">❄️</span>
          </div>
          <div style="display:flex; gap:2px; font-size:9px; margin-top:1px;">
            <span class="snow-flake-anim">❄️</span>
            <span class="snow-flake-anim" style="animation-delay:0.7s;">❄️</span>
          </div>
         </div>`,
  iconSize: [32, 40],
  iconAnchor: [16, 16]
});

// Animated Dense Fog Wave Icon for Northern Plains & Highway Belts
const animatedDenseFogIcon = () => L.divIcon({
  className: 'custom-fog-pulse',
  html: `<div style="position:relative; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:28px; height:28px; border-radius:50%; background:rgba(15,23,42,0.92); border:1.5px solid #facc15; box-shadow:0 0 10px rgba(250,204,21,0.45); display:flex; align-items:center; justify-content:center;">
            <span style="font-size:14px;">🌫️</span>
          </div>
          <div class="fog-pulse-anim" style="background:linear-gradient(90deg, rgba(254,240,138,0.1), rgba(254,240,138,0.7), rgba(254,240,138,0.1)); border-radius:4px; height:3px; width:28px; margin-top:2px;"></div>
         </div>`,
  iconSize: [30, 35],
  iconAnchor: [15, 15]
});

const denseFogMarkerIcon = () => animatedDenseFogIcon();

// Island Coral & Ocean Swell Icon (Lakshadweep & Andaman-Nicobar)
const islandCoralIcon = () => L.divIcon({
  className: 'custom-island-marker',
  html: `<div style="width:26px; height:26px; border-radius:50%; background:rgba(15,23,42,0.92); border:1.5px solid #2dd4bf; box-shadow:0 0 8px rgba(45,212,191,0.45); display:flex; align-items:center; justify-content:center; cursor:pointer;">
          <span style="font-size:13px;">🌴</span>
         </div>`,
  iconSize: [26, 26],
  iconAnchor: [13, 13]
});

// Animated Live Wind & Clear Sky Breeze Icon for any selected city
const liveWindBreezeIcon = () => L.divIcon({
  className: 'custom-wind-breeze',
  html: `<div style="position:relative; display:flex; flex-direction:column; align-items:center; cursor:pointer;">
          <div style="width:26px; height:26px; border-radius:50%; background:rgba(15,23,42,0.92); border:1.5px solid #34d399; box-shadow:0 0 10px rgba(52,211,153,0.45); display:flex; align-items:center; justify-content:center;">
            <span style="font-size:13px;">🌬️</span>
          </div>
          <div style="display:flex; gap:2px; font-size:8px; margin-top:1px; color:#6ee7b7;">
            <span class="fog-pulse-anim">〰️</span>
          </div>
         </div>`,
  iconSize: [28, 36],
  iconAnchor: [14, -10]
});

const easterlyWaveVectorTagIcon = L.divIcon({
  className: 'custom-easterly-tag',
  html: `<div style="width:28px; height:28px; border-radius:50%; background:rgba(2,132,199,0.9); border:1.5px solid #38bdf8; box-shadow:0 0 10px rgba(56,189,248,0.55); display:flex; align-items:center; justify-content:center; cursor:pointer;">
          <span style="font-size:14px;">🌊</span>
         </div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14]
});

// Component to handle smooth pan/fly to coordinates and invalidate size on fullscreen toggle
function MapRecenterController({ centerCoords, zoomLevel, triggerKey, isTheaterMode }) {
  const map = useMap();
  useEffect(() => {
    if (centerCoords && centerCoords[0] && centerCoords[1]) {
      map.flyTo(centerCoords, zoomLevel || 6, { duration: 1.4 });
    }
  }, [centerCoords, zoomLevel, triggerKey, map]);

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 150);
    return () => clearTimeout(timer);
  }, [isTheaterMode, map]);

  return null;
}

export default function CycloneMap({
  userLocation,
  stormCenter,
  landfallArea,
  onRefreshLocation,
  isGpsActive,
  activeStorm,
  allStorms = [],
  weatherData,
  selectedLang = 'english',
  replayRequest = null,
  onExitReplay = null
}) {
  // Real-time observation metrics for selected area
  const liveWind = weatherData ? Math.round(weatherData.current.wind_speed_10m) : 11;
  const liveGusts = weatherData ? Math.round(weatherData.current.wind_gusts_10m) : 21;
  const livePressure = weatherData ? Math.round(weatherData.current.surface_pressure) : 1013;
  const liveHumidity = weatherData?.current?.relative_humidity_2m !== undefined ? Math.round(weatherData.current.relative_humidity_2m) : 88;
  const livePrecip = weatherData?.current?.precipitation !== undefined ? Math.round(weatherData.current.precipitation * 10) / 10 : 0.0;
  const liveTemp = weatherData?.current?.temperature_2m !== undefined ? Math.round(weatherData.current.temperature_2m) : 26;

  const stateAgro = getStateAgroIntelligence(userLocation?.state || userLocation?.name, selectedLang, livePrecip, liveWind, userLocation?.name);

  const [activeTab, setActiveTab] = useState('trajectory'); // 'trajectory' | 'radar' | 'satellite' | 'global' | 'zoomearth'
  const [mapViewMode, setMapViewMode] = useState('bay-of-bengal'); // Focus on active Severe Cyclone by default
  const [satChannel, setSatChannel] = useState('ir1'); // 'ir1' | 'vis' | 'wv'
  const [selectedRadarStation, setSelectedRadarStation] = useState('gopalpur');
  const [satTimestamp, setSatTimestamp] = useState(Date.now());
  const [isRefreshingSat, setIsRefreshingSat] = useState(false);
  const [satRefreshedToast, setSatRefreshedToast] = useState(false);

  // Storm distance helpers
  const bobStorm = allStorms.find(s => s.basin === 'Bay of Bengal') || activeStorm;
  const arbStorm = allStorms.find(s => s.basin === 'Arabian Sea');
  const bobDist = bobStorm ? calculateDistanceKm(userLocation.lat, userLocation.lon, bobStorm.center.lat, bobStorm.center.lon) : null;
  const arbDist = arbStorm ? calculateDistanceKm(userLocation.lat, userLocation.lon, arbStorm.center.lat, arbStorm.center.lon) : null;

  const handleRefreshSatFeed = () => {
    setIsRefreshingSat(true);
    setSatTimestamp(Date.now());
    setTimeout(() => {
      setIsRefreshingSat(false);
      setSatRefreshedToast(true);
      setTimeout(() => setSatRefreshedToast(false), 2500);
    }, 800);
  };

  const [clockTick, setClockTick] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setClockTick(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const liveState = getLiveAkvanState();
  const isNormalDay = liveState.isNormalDay;

  const isCoromandelBelt = userLocation?.state === 'Tamil Nadu' ||
                           userLocation?.state === 'Puducherry' ||
                           userLocation?.id === 'chennai' ||
                           (userLocation?.state === 'Andhra Pradesh' && userLocation?.lat < 15.5);

  const [mapMode, setMapMode] = useState(isNormalDay ? 'live' : 'history');
  const [flyTarget, setFlyTarget] = useState(isNormalDay ? [userLocation.lat, userLocation.lon] : [18.90, 83.60]);
  const [flyZoom, setFlyZoom] = useState(isCoromandelBelt ? 7 : 6);
  const [flyTrigger, setFlyTrigger] = useState(0);
  const [isLocating, setIsLocating] = useState(false);
  const [justUpdated, setJustUpdated] = useState(false);

  // Historical Storm Replay State
  const [replayStormId, setReplayStormId] = useState('akvan-2026');
  const activeReplayStorm = getHistoricalStorm(replayStormId);
  const currentTimelineSteps = mapMode === 'history' ? activeReplayStorm.steps : AKVAN_TIMELINE_STEPS;

  // Sync external replay launch requests from the Storm Replay Archive Hub
  useEffect(() => {
    if (replayRequest) {
      const stormKey = replayRequest.stormId || 'akvan-2026';
      setReplayStormId(stormKey);
      const targetStorm = getHistoricalStorm(stormKey);
      setMapMode('history');
      const landfallIdx = targetStorm.steps.findIndex(s => s.isLandfall);
      setTimeStepIndex(landfallIdx !== -1 ? landfallIdx : Math.floor(targetStorm.steps.length / 2));
      setIsPlayingTime(false);
      setMapViewMode('bay-of-bengal');
      setFlyTarget(targetStorm.flyCenter || [targetStorm.steps[0].lat, targetStorm.steps[0].lon]);
      setFlyZoom(targetStorm.flyZoom || 7.2);
      setFlyTrigger(prev => prev + 1);
    }
  }, [replayRequest]);

  const handleSwitchReplayStorm = (newStormId) => {
    setReplayStormId(newStormId);
    const targetStorm = getHistoricalStorm(newStormId);
    const landfallIdx = targetStorm.steps.findIndex(s => s.isLandfall);
    setTimeStepIndex(landfallIdx !== -1 ? landfallIdx : Math.floor(targetStorm.steps.length / 2));
    setIsPlayingTime(false);
    setFlyTarget(targetStorm.flyCenter || [targetStorm.steps[0].lat, targetStorm.steps[0].lon]);
    setFlyZoom(targetStorm.flyZoom || 7.2);
    setFlyTrigger(prev => prev + 1);
  };

  // Zoom Earth-Style Immersive Theater Mode & Temporal Scrubbing
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [timeStepIndex, setTimeStepIndex] = useState(() => getLiveAkvanState().liveIndex); // Real-time active step!
  const [isPlayingTime, setIsPlayingTime] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(false);
  const [activeWeatherOverlay, setActiveWeatherOverlay] = useState(isCoromandelBelt ? 'easterly-waves' : 'none'); // 'none' | 'wind' | 'rain' | 'pressure' | 'easterly-waves'
  const [isLayerDrawerOpen, setIsLayerDrawerOpen] = useState(false);
  const [radarPath, setRadarPath] = useState(null);

  // Fetch live global Doppler radar tiles from RainViewer API
  useEffect(() => {
    fetch('https://api.rainviewer.com/public/weather-maps.json')
      .then(res => res.json())
      .then(data => {
        const latest = data.radar?.past?.slice(-1)[0]?.path;
        if (latest) setRadarPath(latest);
      })
      .catch(err => console.warn('RainViewer fetch error:', err));
  }, []);

  // Sync map center, zoom and weather overlay whenever activeLocation changes
  useEffect(() => {
    if (userLocation?.lat && userLocation?.lon) {
      setFlyTarget([userLocation.lat, userLocation.lon]);
      setFlyZoom(isCoromandelBelt ? 7 : 6);
      setFlyTrigger(prev => prev + 1);
      if (isCoromandelBelt) {
        setActiveWeatherOverlay('easterly-waves');
      } else {
        setActiveWeatherOverlay('none');
      }
    }
  }, [userLocation?.lat, userLocation?.lon, userLocation?.state, userLocation?.id, isCoromandelBelt]);

  const timelineScrollRef = useRef(null);
  const timeStepButtonRefs = useRef([]);

  // Time scrubber auto-playback
  useEffect(() => {
    let interval = null;
    if (isPlayingTime) {
      interval = setInterval(() => {
        setTimeStepIndex((prev) => (prev + 1) % currentTimelineSteps.length);
      }, 2200);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlayingTime, currentTimelineSteps.length]);

  // Auto-scroll timeline scrubber to keep active time step centered & visible on mobile
  useEffect(() => {
    const container = timelineScrollRef.current;
    const activeButton = timeStepButtonRefs.current[timeStepIndex];
    if (container && activeButton) {
      const containerWidth = container.offsetWidth;
      const buttonLeft = activeButton.offsetLeft;
      const buttonWidth = activeButton.offsetWidth;
      // Center the active button smoothly within the scrollable container
      const targetScrollLeft = buttonLeft - (containerWidth / 2) + (buttonWidth / 2);
      container.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: 'smooth'
      });
    }
  }, [timeStepIndex]);

  // Switch map viewports
  const switchMapView = (mode) => {
    setMapViewMode(mode);
    if (mode === 'all-india') {
      setFlyTarget([20.5937, 80.9629]); // Geometric center of India
      setFlyZoom(5);
    } else if (mode === 'bay-of-bengal') {
      const bob = allStorms.find(s => s.basin === 'Bay of Bengal') || activeStorm;
      setFlyTarget([bob.center.lat, bob.center.lon]);
      setFlyZoom(6);
    } else if (mode === 'arabian-sea') {
      const arb = allStorms.find(s => s.basin === 'Arabian Sea') || activeStorm;
      setFlyTarget([arb.center.lat, arb.center.lon]);
      setFlyZoom(6);
    } else if (mode === 'my-location') {
      setFlyTarget([userLocation.lat, userLocation.lon]);
      setFlyZoom(7);
    }
    setFlyTrigger(prev => prev + 1);
  };

  // Re-fetch GPS and auto-fly map to new position
  const handleRefreshGps = async () => {
    if (!onRefreshLocation) return;
    setIsLocating(true);
    setJustUpdated(false);

    try {
      const newLoc = await onRefreshLocation();
      if (newLoc && newLoc.lat && newLoc.lon) {
        setFlyTarget([newLoc.lat, newLoc.lon]);
        setFlyZoom(7);
        setFlyTrigger(prev => prev + 1);
        setMapViewMode('my-location');
        setJustUpdated(true);
        setTimeout(() => setJustUpdated(false), 3000);
      }
    } catch (err) {
      console.warn('Map refresh GPS failed:', err);
    } finally {
      setIsLocating(false);
    }
  };

  const satImages = {
    ir1: {
      name: 'Infrared (Thermal Cloud Tops)',
      url: `https://mausam.imd.gov.in/Satellite/3Dasiasec_ir1.jpg?t=${satTimestamp}`,
      desc: 'Shows high storm cloud tops and cold convective thunderstorm towers in deep red/white across the Indian subcontinent.'
    },
    vis: {
      name: 'Visible Optical (Daylight)',
      url: `https://mausam.imd.gov.in/Satellite/3Dasiasec_vis.jpg?t=${satTimestamp}`,
      desc: 'Natural daylight satellite view highlighting spiral vortex arms and cyclone eye structure.'
    },
    wv: {
      name: 'Water Vapor Channel',
      url: `https://mausam.imd.gov.in/Satellite/3Dasiasec_wv.jpg?t=${satTimestamp}`,
      desc: 'Monitors upper tropospheric moisture conveyor belts feeding cyclonic depressions.'
    }
  };

  const radarStations = {
    gopalpur: {
      name: 'Gopalpur Coastal DWR (South Odisha)',
      range: '400 km radial coverage',
      status: 'Direct Real-Time Tracking: Akvan Eyewall & Landfall Crossing'
    },
    visakhapatnam: {
      name: 'Visakhapatnam Naval DWR (AP)',
      range: '400 km radial coverage',
      status: 'Direct Real-Time Tracking: Southern Eye Quadrant & Gale Inflow'
    },
    paradip: {
      name: 'Paradip Coastal DWR (Odisha)',
      range: '400 km radial coverage',
      status: 'Tracking Northern Inflow & Heavy Rain Feeder Bands'
    },
    kolkata: {
      name: 'Kolkata Subhasgram DWR (WB)',
      range: '400 km radial coverage',
      status: 'Tracking Outer Squall Bands'
    }
  };

  // Official Multi-Stage Track Vectors & IMD Cone of Uncertainty
  const getTrackForStorm = (storm) => {
    const lat = storm.center.lat;
    const lon = storm.center.lon;

    if (storm.basin === 'Bay of Bengal') {
      const isWeakenedLow = liveState.landfallPhase === 'weakened_inland' || lat >= 21.0;

      if (isWeakenedLow) {
        return {
          pastCoords: [
            [12.40, 86.20], // Southwest Bay origin (18 Nov)
            [14.50, 84.80], // Deep depression stage (19 Nov)
            [16.20, 84.20], // Upgraded to Cyclonic Storm Akvan (19 Nov)
            [17.40, 83.80], // Severe Cyclone off Visakhapatnam (20 Nov 05:30 AM)
            [18.10, 83.40], // 20 Nov 08:00 AM offshore
            [18.90, 83.60], // 20 Nov 12:30 PM Landfall near Gopalpur
            [19.80, 83.90], // 20 Nov 06:00 PM Inland Rayagada/Kandhamal
            [21.10, 84.30], // 21 Nov 12:00 AM Midnight Sambalpur/Central Odisha
            [22.50, 84.80], // 21 Nov 06:00 AM Dissipated Low [Sundargarh]
            [23.40, 85.50]  // 21 Nov 02:00 PM Final Inland Remnant Dissipation
          ],
          forecastCoords: [], // System dissipated; NO future forecast track vector
          coneCoords: [],     // Cone decommissioned; all coastal warnings withdrawn
          checkpoints: [
            { 
              label: 'Offshore Track (20 Nov 08:00 AM)', 
              lat: 18.10, 
              lon: 83.40, 
              time: '20 Nov 08:00 AM',
              statusDesc: 'Observed center ~40 km offshore before landfall traversal'
            },
            { 
              label: 'Landfall: Gopalpur / Padmapur Sector', 
              lat: 18.90, 
              lon: 83.60, 
              time: '20 Nov 12:30–13:30 IST', 
              isLandfall: true,
              isPast: true,
              phase: liveState.landfallPhase,
              badge: 'LANDFALL COMPLETED',
              title: 'Landfall Completed on 20 Nov 13:00 IST',
              detail: 'Severe Cyclone Akvan crossed coast near Gopalpur with peak winds of 100–110 km/h.',
              action: 'Coastal relief, restoration, and rabi farming operations ongoing.',
              statusDesc: '✅ Landfall Completed on 20 Nov near Gopalpur'
            },
            { 
              label: 'Inland Crossing (Rayagada/Ganjam)', 
              lat: 19.80, 
              lon: 83.90, 
              time: '20 Nov 06:00 PM',
              statusDesc: 'Passed inland with heavy squally rain'
            },
            { 
              label: 'Central Odisha (Sambalpur)', 
              lat: 21.10, 
              lon: 84.30, 
              time: '21 Nov 12:00 AM',
              statusDesc: 'Weakened to Deep Depression midnight'
            },
            { 
              label: 'Dissipated Low (Sundargarh / Jharkhand)', 
              lat: 22.50, 
              lon: 84.80, 
              time: '21 Nov 06:00 AM',
              statusDesc: '🟢 Final Remnant Dissipated into Low Pressure Area'
            }
          ]
        };
      }

      return {
        pastCoords: [
          [12.40, 86.20], // Southwest Bay origin
          [14.50, 84.80], // Deep depression stage
          [16.20, 84.20], // Upgraded to Cyclonic Storm Akvan off AP coast
          [17.40, 83.80], // Severe Cyclone off Visakhapatnam
          [lat, lon]      // Live Eye (near Padmapur / Gopalpur / Srikakulam)
        ],
        forecastCoords: [
          [lat, lon],
          [18.90, 83.60], // Expected Landfall: Gopalpur / Padmapur sector (South Odisha / North AP)
          [19.80, 83.90], // Inland Rayagada / Kandhamal / Ganjam
          [21.10, 84.30], // Central Odisha (Boudh / Nayagarh / Sambalpur)
          [22.50, 84.80]  // Weakening depression towards Jharkhand
        ],
        coneCoords: [
          [lat, lon],
          [17.60, 83.20], // Left coastal bound (Visakhapatnam)
          [18.60, 82.80], // Left inland bound (Eastern Ghats / Koraput)
          [20.50, 83.30], // Western interior apex (Bolanagir / Bargarh)
          [22.80, 84.30], // Northern apex (Sundargarh / Jharkhand)
          [22.20, 85.80], // East-North bound (Keonjhar / Mayurbhanj)
          [20.30, 86.00], // East bound (Cuttack / Bhubaneswar)
          [19.70, 85.80], // Right coastal bound (Puri)
          [18.90, 84.80], // Right coastal bound (Gopalpur offshore)
          [lat, lon]
        ],
        checkpoints: [
          { 
            label: 'Offshore Track (08:00 AM)', 
            lat: 18.10, 
            lon: 83.40, 
            time: '08:00 AM',
            statusDesc: 'Observed center ~40 km offshore before landfall traversal'
          },
          { 
            label: `Landfall Sector: Gopalpur / Padmapur`, 
            lat: 18.90, 
            lon: 83.60, 
            time: liveState.landfallWindow, 
            isLandfall: true,
            phase: liveState.landfallPhase,
            badge: liveState.landfallBadge,
            title: liveState.landfallTitle,
            detail: liveState.landfallDetail,
            action: liveState.landfallAction,
            statusDesc: liveState.landfallStatus
          },
          { 
            label: 'Inland Crossing (Rayagada/Ganjam)', 
            lat: 19.80, 
            lon: 83.90, 
            time: '06:00 PM',
            statusDesc: 'Projected eye position inland this evening'
          },
          { 
            label: 'Inland Depression (Central Odisha)', 
            lat: 21.10, 
            lon: 84.30, 
            time: '12:00 AM (Tonight)',
            statusDesc: 'Weakening deep depression stage'
          }
        ]
      };
    } else {
      // Arabian Sea track
      return {
        pastCoords: [
          [18.20, 68.80],
          [19.40, 67.50],
          [lat, lon]
        ],
        forecastCoords: [
          [lat, lon],
          [21.20, 65.50],
          [21.90, 64.20],
          [22.60, 62.80]
        ],
        coneCoords: [
          [lat, lon],
          [20.80, 64.80],
          [22.50, 62.00],
          [23.20, 63.50],
          [21.80, 66.20],
          [lat, lon]
        ],
        checkpoints: [
          { label: 'West-Northwest Vector', lat: 21.20, lon: 65.50, time: '12 hrs' },
          { label: 'Open Ocean Recurvature', lat: 21.90, lon: 64.20, time: '24 hrs' }
        ]
      };
    }
  };

  return (
    <div className={isTheaterMode 
      ? "fixed inset-0 z-[99999] bg-slate-950 flex flex-col w-screen h-screen overflow-hidden" 
      : "bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl transition-all"}>
      {/* Top Header with Tab Switcher - Mobile Optimized Swipeable Bar */}
      <div className="p-2 sm:p-2.5 border-b border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 bg-slate-900/95 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-sky-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              Live Radar & Basin Monitor
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            {isGpsActive && (
              <span className="sm:hidden flex items-center gap-1 text-[9px] font-semibold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-800">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Live GPS
              </span>
            )}
            <button
              onClick={() => setIsTheaterMode(!isTheaterMode)}
              className="sm:hidden flex items-center gap-1 px-2 py-1 text-[10px] font-bold rounded-lg border border-cyan-800/80 bg-cyan-950/50 text-cyan-300"
              title={isTheaterMode ? "Exit Fullscreen" : "Fullscreen"}
            >
              {isTheaterMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{isTheaterMode ? 'Exit' : 'Full'}</span>
            </button>
          </div>
        </div>

        {/* Tab Controls (Swipeable on mobile) + Desktop Theater Mode */}
        <div className="flex items-center justify-between sm:justify-end gap-1.5">
          <div className="flex items-center bg-slate-800/90 rounded-xl p-1 border border-slate-700/80 overflow-x-auto no-scrollbar gap-1 scroll-smooth">
            <button
              onClick={() => setActiveTab('trajectory')}
              className={`whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors ${
                activeTab === 'trajectory' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Dual Track Vector
            </button>
            <button
              onClick={() => setActiveTab('satellite')}
              className={`whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors ${
                activeTab === 'satellite' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Live INSAT-3DR
            </button>
            <button
              onClick={() => setActiveTab('radar')}
              className={`whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors ${
                activeTab === 'radar' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              IMD Radar
            </button>
            <button
              onClick={() => setActiveTab('zoomearth')}
              className={`whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors ${
                activeTab === 'zoomearth' ? 'bg-cyan-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              🌀 Zoom Earth Live Eye
            </button>
            <button
              onClick={() => setActiveTab('global')}
              className={`whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 text-[11px] font-bold rounded-lg transition-colors ${
                activeTab === 'global' ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Foreign (JTWC/ECMWF)
            </button>
          </div>

          <button
            onClick={() => setIsTheaterMode(!isTheaterMode)}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold rounded-xl border transition-all ${
              isTheaterMode
                ? 'bg-cyan-600 border-cyan-400 text-white shadow-md'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
            }`}
            title={isTheaterMode ? "Exit Fullscreen Theater Mode" : "Expand to Fullscreen Theater Mode"}
          >
            {isTheaterMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-white" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Fullscreen Radar</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 1. Basin Focus Switcher & Quick Navigation Bar (Hidden in Fullscreen Theater Mode) */}
      {activeTab === 'trajectory' && !isTheaterMode && (
        <div className="bg-slate-950 px-2.5 py-2 border-b border-slate-800 flex items-center overflow-x-auto no-scrollbar gap-1.5 text-xs">
          <div className="flex items-center gap-1 flex-shrink-0 pr-1">
            <Layers className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">Focus:</span>
          </div>

          <div className="flex items-center gap-1.5 flex-nowrap w-full">
            {/* Bay of Bengal Button (Adapts to Active Cyclone vs Basin All-Clear vs Replay) */}
            <button
              onClick={() => switchMapView('bay-of-bengal')}
              className={`whitespace-nowrap flex-shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border flex items-center gap-1.5 ${
                mapViewMode === 'bay-of-bengal'
                  ? (isNormalDay && mapMode === 'live' ? 'bg-emerald-600 text-white border-emerald-400 shadow-md ring-1 ring-emerald-400' : 'bg-red-600 text-white border-red-400 shadow-md ring-1 ring-red-400')
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {isNormalDay && mapMode === 'live' ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>🌊 Bay of Bengal</span>
                  <span className="text-[10px] text-emerald-300 font-semibold">• All-Clear</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
                  <span>🌀 {mapMode === 'history' ? activeReplayStorm.name : 'Severe Cyclone Akvan'}</span>
                  {mapMode === 'history' ? (
                    <span className="text-[10px] opacity-90 font-mono">• {activeReplayStorm.dates}</span>
                  ) : bobDist ? (
                    <span className="text-[10px] opacity-90 font-mono">• {bobDist} km</span>
                  ) : null}
                </>
              )}
            </button>

            {/* Arabian Sea Button */}
            <button
              onClick={() => switchMapView('arabian-sea')}
              className={`whitespace-nowrap flex-shrink-0 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all border flex items-center gap-1.5 ${
                mapViewMode === 'arabian-sea'
                  ? 'bg-amber-600 text-white border-amber-400 shadow-md ring-1 ring-amber-400'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>🟠 Arabian Sea Basin</span>
              {arbDist && <span className="text-[10px] opacity-90 font-mono">• {arbDist} km</span>}
            </button>

            {/* Entire India Button */}
            <button
              onClick={() => switchMapView('all-india')}
              className={`whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all border ${
                mapViewMode === 'all-india'
                  ? 'bg-sky-600 text-white border-sky-400 shadow-md'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              🇮🇳 Entire India
            </button>

            {/* My Location Button */}
            <button
              onClick={() => switchMapView('my-location')}
              className={`whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all border ${
                mapViewMode === 'my-location'
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-md'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              📍 My Location
            </button>

            {/* Active Replay Exit Button or Archive Hub Link */}
            {mapMode === 'history' ? (
              <button
                onClick={() => {
                  setMapMode('live');
                  if (onExitReplay) onExitReplay();
                }}
                className="whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all border bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400 shadow-sm flex items-center gap-1 ml-auto active:scale-95"
              >
                <span>✕ Exit Replay (Back to Live Radar)</span>
              </button>
            ) : (
              <a
                href="#storm-archive-section"
                className="whitespace-nowrap flex-shrink-0 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all border bg-slate-900 hover:bg-slate-800 text-amber-300 border-amber-500/30 flex items-center gap-1 ml-auto"
              >
                <History className="w-3.5 h-3.5 text-amber-400" />
                <span>Storm Archive Hub ➔</span>
              </a>
            )}
          </div>
        </div>
      )}

      {/* 2. Key Status Briefing Bar (Hidden in Fullscreen Theater Mode) */}
      {activeTab === 'trajectory' && !isTheaterMode && (
        <div className="bg-slate-950/95 border-b border-slate-800/90 px-2.5 sm:px-3 py-2 text-xs">
          {isNormalDay && mapMode === 'live' ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1.5 border-b border-slate-800/60 pb-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="flex h-2.5 w-2.5 relative flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="font-extrabold text-white text-[11px] sm:text-sm truncate">
                    {isCoromandelBelt
                      ? `Daily Coastal Weather Radar • Northeast Monsoon & Easterly Waves (${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })})`
                      : `Daily Coastal Weather Radar • All-Clear Routine (${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })})`}
                  </span>
                  <span className={`text-[9px] sm:text-[10px] font-black px-2 py-0.5 rounded border whitespace-nowrap flex-shrink-0 ${
                    isCoromandelBelt
                      ? 'bg-amber-950/80 text-amber-300 border-amber-600'
                      : 'bg-emerald-700/80 text-white border border-emerald-500'
                  }`}>
                    {isCoromandelBelt ? '⚠️ NE MONSOON / EASTERLY WAVES' : '🟢 NO ACTIVE CYCLONE'}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 text-[10px] text-cyan-300 font-mono">
                  <span>{isCoromandelBelt ? '🌊 SW BAY SQUALLS' : '🟢 BASIN CALM'}</span>
                </div>
              </div>

              {/* 4 Points Horizontal Slider for Peacetime & Active Monsoon */}
              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible gap-2 text-[11px] pb-1 sm:pb-0 no-scrollbar snap-x snap-mandatory">
                {/* Point 1: Your Area Weather */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">1. Local Field Weather</span>
                    <strong className="text-white text-xs block truncate" title={`${userLocation.name} (${userLocation.state || 'Local'})`}>
                      {userLocation.name} ({userLocation.state || 'Local'})
                    </strong>
                    <span className={`text-[10px] font-semibold block truncate ${isCoromandelBelt || livePrecip >= 2.5 ? 'text-amber-300' : 'text-sky-300'}`} title={isCoromandelBelt || livePrecip > 0 ? `🌧️ Showers & Rain (${livePrecip > 0 ? livePrecip + ' mm' : 'Active'}) • ${liveTemp}°C` : `🌤️ Fair Skies • Gentle Breeze • ${liveTemp}°C`}>
                      {isCoromandelBelt || livePrecip >= 2.5
                        ? `🌧️ Showers & Rain (${livePrecip > 0 ? livePrecip + ' mm' : 'Active'}) • ${liveTemp}°C`
                        : livePrecip > 0
                        ? `🌦️ Light Drizzle (${livePrecip} mm) • ${liveTemp}°C`
                        : `🌤️ Fair Skies • Gentle Breeze • ${liveTemp}°C`}
                    </span>
                    <span className={`text-[9px] block font-semibold truncate ${isCoromandelBelt ? 'text-amber-400' : liveGusts >= 45 || liveWind >= 35 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {isCoromandelBelt
                        ? `⚠️ Wind ${liveWind} km/h (Gusts ${liveGusts} km/h) • Easterly Waves`
                        : `✓ Wind ${liveWind} km/h (Gusts ${liveGusts} km/h) • Calm Routine`}
                    </span>
                  </div>
                </div>

                {/* Point 2: Sea State & Waves / Terrestrial Regional Safety */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  {stateAgro.isCoastal ? (
                    <Waves className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Mountain className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">
                      {stateAgro.isCoastal ? '2. INCOIS Ocean State' : (stateAgro.point2Header || '2. Terrain & Transit Safety')}
                    </span>
                    <strong className="text-cyan-300 text-xs block truncate" title={stateAgro.waveHeight}>
                      {stateAgro.isCoastal ? `Waves: ${stateAgro.waveHeight}` : stateAgro.waveHeight}
                    </strong>
                    <span className="text-[10px] text-slate-300 block truncate" title={stateAgro.offshoreWind}>
                      {stateAgro.isCoastal ? `Offshore: ${stateAgro.offshoreWind}` : stateAgro.offshoreWind}
                    </span>
                    <span className={`text-[9px] block font-semibold truncate ${stateAgro.marineStatusClass?.includes('amber') ? 'text-amber-400' : 'text-emerald-400'}`} title={stateAgro.fishermenWarning}>
                      {stateAgro.marineStatus}
                    </span>
                  </div>
                </div>

                {/* Point 3: 7-Day Cyclogenesis */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Compass className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">3. Basin Cyclogenesis Watch</span>
                    <strong className="text-emerald-300 text-xs block truncate">
                      0% Risk (Next 7 Days)
                    </strong>
                    <span className="text-[10px] text-slate-300 block truncate" title={isCoromandelBelt ? 'SW Bay Easterly Wave Stream' : 'Bay of Bengal & Arabian Sea'}>
                      {isCoromandelBelt ? 'SW Bay Easterly Wave Stream' : 'Bay of Bengal & Arabian Sea'}
                    </span>
                    <span className="text-[9px] text-emerald-400 block font-semibold truncate">
                      ✓ Nil Cyclonic Disturbances
                    </span>
                  </div>
                </div>

                {/* Point 4: Farming & Field Routine */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Sprout className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">4. Farm Harvest Advisory</span>
                    <strong className="text-amber-300 text-xs block truncate font-bold" title={stateAgro.advisory1Title}>
                      {stateAgro.advisory1Title}
                    </strong>
                    <span className="text-[10px] text-slate-300 block truncate mt-0.5" title={stateAgro.advisory1Desc}>
                      {stateAgro.advisory1Desc}
                    </span>
                    <span className="text-[9px] text-cyan-300 block font-semibold truncate mt-0.5" title={stateAgro.advisory2Title}>
                      {stateAgro.advisory2Title}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (mapViewMode === 'bay-of-bengal' || mapViewMode === 'all-india') ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1.5 border-b border-slate-800/60 pb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="flex h-2.5 w-2.5 relative flex-shrink-0">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${liveState.landfallPhase === 'weakened_inland' || isNormalDay ? 'bg-amber-400' : 'bg-red-400'}`}></span>
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${liveState.landfallPhase === 'weakened_inland' || isNormalDay ? 'bg-amber-500' : 'bg-red-600'}`}></span>
                  </span>
                  <span className="font-extrabold text-white text-[11px] sm:text-sm truncate">
                    {isNormalDay ? `Historical Replay: ${mapMode === 'history' ? activeReplayStorm.name : 'Severe Cyclone Akvan'} (${currentTimelineSteps[timeStepIndex]?.date} • ${currentTimelineSteps[timeStepIndex]?.time})` : `Current Status: ${liveState.landfallStatus} (${liveState.timeStr} IST)`}
                  </span>
                  <span className={`text-[9px] sm:text-[10px] font-black px-1.5 py-0.5 rounded whitespace-nowrap flex-shrink-0 ${
                    isNormalDay ? 'bg-amber-950 text-amber-400 border border-amber-800' : liveState.landfallPhase === 'weakened_inland' ? 'bg-emerald-700 text-white border border-emerald-500' : 'bg-red-600 text-white border border-red-400 animate-pulse'
                  }`}>
                    {isNormalDay ? 'HISTORICAL REPLAY' : liveState.landfallBadge}
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 text-[10px] text-cyan-300 font-mono">
                  <span>⏱️ {currentTimelineSteps[timeStepIndex]?.date} • {currentTimelineSteps[timeStepIndex]?.time}</span>
                  <span className="sm:hidden text-[9px] text-sky-400 font-sans font-medium">Swipe cards 👉</span>
                </div>
              </div>

              {/* 4 Points Horizontal Slider (Mobile horizontal slider with snap, Desktop 4-col grid) */}
              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible gap-2 text-[11px] pb-1 sm:pb-0 no-scrollbar snap-x snap-mandatory">
                {/* Point 1: Location & Distance */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">1. Storm Center Position</span>
                    <strong className="text-white text-xs block truncate">
                      {currentTimelineSteps[timeStepIndex]?.lat.toFixed(2)}°N, {currentTimelineSteps[timeStepIndex]?.lon.toFixed(2)}°E
                    </strong>
                    <span className="text-[10px] text-sky-300 font-semibold block truncate">
                      📍 ~{calculateDistanceKm(userLocation.lat, userLocation.lon, currentTimelineSteps[timeStepIndex]?.lat || 20, currentTimelineSteps[timeStepIndex]?.lon || 86)} km to you ({userLocation.name})
                    </span>
                    <span className="text-[9px] text-emerald-400 block font-semibold truncate">
                      {currentTimelineSteps[timeStepIndex]?.status}
                    </span>
                  </div>
                </div>

                {/* Point 2: Winds & Intensity */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Wind className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">2. Wind & Pressure</span>
                    <strong className="text-amber-300 text-xs block truncate">
                      {currentTimelineSteps[timeStepIndex]?.wind} (Gusts: {currentTimelineSteps[timeStepIndex]?.gusts})
                    </strong>
                    <span className="text-[10px] text-slate-300 block truncate">
                      Pressure: <strong className="font-mono text-cyan-300">{currentTimelineSteps[timeStepIndex]?.pressure}</strong>
                    </span>
                    <span className="text-[9px] text-slate-400 block truncate">
                      Stage: {currentTimelineSteps[timeStepIndex]?.stage}
                    </span>
                  </div>
                </div>

                {/* Point 3: Landfall & Speed */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Compass className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">3. Track Progression</span>
                    <strong className="text-emerald-300 text-xs block truncate">
                      {currentTimelineSteps[timeStepIndex]?.isLandfall ? (mapMode === 'history' ? activeReplayStorm.landfallPoint : 'Gopalpur Sector (Landfall)') : 'Inland Track'}
                    </strong>
                    <span className="text-[10px] text-amber-300 font-bold block truncate">
                      {currentTimelineSteps[timeStepIndex]?.stage}
                    </span>
                    <span className="text-[9px] text-slate-300 block truncate">
                      {currentTimelineSteps[timeStepIndex]?.date} • {currentTimelineSteps[timeStepIndex]?.time}
                    </span>
                  </div>
                </div>

                {/* Point 4: Govt Alerts */}
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <ShieldAlert className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-400" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">4. Official Warning Mandate</span>
                    <strong className="text-xs block text-amber-300 truncate">
                      {isNormalDay ? (currentTimelineSteps[timeStepIndex]?.action || 'Historical Archive Record') : liveState.landfallPhase === 'weakened_inland' ? 'De-escalated: Red Alert Withdrawn' : 'Severe Coastal Gale'}
                    </strong>
                    <span className="text-[10px] text-slate-300 block truncate">
                      IMD RSMC Official Trajectory
                    </span>
                    <span className="text-[9px] text-slate-400 block truncate">
                      {currentTimelineSteps[timeStepIndex]?.detail || 'Historical bulletin archive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : mapViewMode === 'arabian-sea' ? (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1.5 border-b border-slate-800/60 pb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse flex-shrink-0"></span>
                  <span className="font-extrabold text-white text-[11px] sm:text-sm truncate">
                    Current Status: Arabian Sea Low Pressure / Depression
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40 whitespace-nowrap flex-shrink-0">
                    YELLOW ADVISORY
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 text-[10px] text-slate-400 font-mono">
                  <span className="hidden sm:inline">Moving away from Indian Coast</span>
                  <span className="sm:hidden text-[9px] text-sky-400 font-sans font-medium">Swipe cards 👉</span>
                </div>
              </div>

              {/* 4 Points Horizontal Slider for Arabian Sea */}
              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible gap-2 text-[11px] pb-1 sm:pb-0 no-scrollbar snap-x snap-mandatory">
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">1. Location & Distance</span>
                    <strong className="text-white text-xs block truncate">20.80°N, 67.20°E</strong>
                    <span className="text-[10px] text-sky-300 font-semibold block truncate">
                      📍 ~{arbDist || 2043} km to you ({userLocation.name})
                    </span>
                    <span className="text-[9px] text-slate-400 block truncate">
                      ~260 km WSW of Porbandar Coast
                    </span>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Wind className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">2. Wind & Pressure</span>
                    <strong className="text-amber-300 text-xs block truncate">Sustained 45 km/h (Gusts: 60)</strong>
                    <span className="text-[10px] text-slate-300 block truncate">
                      Pressure: <strong className="font-mono text-cyan-300">1000 hPa</strong>
                    </span>
                    <span className="text-[9px] text-slate-400 block truncate">Well-Marked Low / Depression</span>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Compass className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">3. Movement & Trajectory</span>
                    <strong className="text-emerald-300 text-xs block truncate">Moving WNW at 14 km/h</strong>
                    <span className="text-[10px] text-slate-300 block truncate">Heading into open Arabian Sea</span>
                    <span className="text-[9px] text-emerald-400 block truncate">Zero Direct Indian Coast Landfall</span>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">4. Official Threat Level</span>
                    <strong className="text-amber-400 text-xs block truncate">Squally Weather for Fishermen</strong>
                    <span className="text-[10px] text-slate-300 block truncate">IMD: Fishermen warning in deep sea</span>
                    <span className="text-[9px] text-slate-400 block truncate">Coastal Gujarat/Maharashtra safe</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* My Location Summary */
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1.5 border-b border-slate-800/60 pb-1">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 flex-shrink-0"></span>
                  <span className="font-extrabold text-white text-[11px] sm:text-sm truncate">
                    Location Status: {userLocation.name}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-400 border border-sky-500/40 whitespace-nowrap flex-shrink-0">
                    LOCAL WEATHER ZONE
                  </span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 text-[10px] text-slate-400 font-mono">
                  <span className="hidden sm:inline">{userLocation.lat.toFixed(4)}°N, {userLocation.lon.toFixed(4)}°E</span>
                  <span className="sm:hidden text-[9px] text-sky-400 font-sans font-medium">Swipe cards 👉</span>
                </div>
              </div>

              {/* 4 Points Horizontal Slider for My Location */}
              <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 overflow-x-auto sm:overflow-visible gap-2 text-[11px] pb-1 sm:pb-0 no-scrollbar snap-x snap-mandatory">
                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">1. Nearest Cyclone</span>
                    <strong className="text-red-400 text-xs block truncate">Akvan: ~{bobDist || 369} km away</strong>
                    <span className="text-[10px] text-slate-300 block truncate">Advancing towards South Odisha</span>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Wind className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">2. Inflow Winds</span>
                    <strong className="text-amber-300 text-xs block truncate">Gusts 35–45 km/h</strong>
                    <span className="text-[10px] text-slate-300 block truncate">Outer squall bands active</span>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <Compass className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">3. Landfall Impact</span>
                    <strong className="text-emerald-300 text-xs block truncate">Gopalpur / Padmapur Crossing</strong>
                    <span className="text-[10px] text-slate-300 block truncate">Inland track through South Odisha</span>
                  </div>
                </div>

                <div className="flex-shrink-0 w-[240px] sm:w-auto snap-start bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 flex items-start gap-2 shadow-sm min-w-0 overflow-hidden">
                  <ShieldAlert className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1 overflow-hidden">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block truncate">4. Emergency Readiness</span>
                    <strong className="text-sky-300 text-xs block truncate">Keep Helpline & PWA Ready</strong>
                    <span className="text-[10px] text-slate-300 block truncate">Follow State DEOC instructions</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 1. Track Vector Map View (All-India + Both Basins Plotted Simultaneously) */}
      {activeTab === 'trajectory' && (
        <div className={isTheaterMode ? "flex-1 h-full w-full relative z-0" : "h-[380px] sm:h-[460px] w-full relative z-0"}>
          <MapContainer
            center={flyTarget}
            zoom={flyZoom}
            scrollWheelZoom={false}
            zoomControl={false}
            className="h-full w-full"
          >
            <TileLayer
              attribution='&copy; OpenStreetMap'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <ZoomControl position="bottomright" />

            <MapRecenterController centerCoords={flyTarget} zoomLevel={flyZoom} triggerKey={flyTrigger} isTheaterMode={isTheaterMode} />

            {/* User Location Marker (Clean, clutter-free dot with hover/tap tooltip) */}
            <Marker position={[userLocation.lat, userLocation.lon]} icon={userDotIcon}>
              <Tooltip direction="auto" offset={[0, -10]} opacity={0.96} className="custom-map-tooltip">
                <div className="font-bold text-xs text-sky-400 flex items-center gap-1">
                  <span>📍</span>
                  <span>Your Location</span>
                </div>
                <div className="text-sm font-extrabold text-white mt-0.5">{userLocation.name}</div>
                <div className="text-[10px] text-slate-300 mt-0.5">
                  Lat: {userLocation.lat.toFixed(4)}°N, Lon: {userLocation.lon.toFixed(4)}°E
                  {userLocation.accuracy && ` (Accuracy: ±${Math.round(userLocation.accuracy)}m)`}
                </div>
                <div className="text-[9px] text-sky-300 font-mono mt-0.5">
                  📅 {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                </div>
              </Tooltip>
            </Marker>

            {/* GPS Accuracy Circle */}
            {userLocation.accuracy && (
              <Circle
                center={[userLocation.lat, userLocation.lon]}
                radius={Math.min(userLocation.accuracy, 20000)}
                pathOptions={{ color: '#0284c7', fillColor: '#38bdf8', fillOpacity: 0.18, weight: 1.5 }}
              />
            )}

            {/* Live RainViewer Doppler Weather Radar Tile Layer */}
            {radarPath && (activeWeatherOverlay === 'rain' || activeWeatherOverlay === 'radar') && (
              <TileLayer
                url={`https://tilecache.rainviewer.com${radarPath}/256/{z}/{x}/{y}/2/1_1.png`}
                opacity={0.65}
                zIndex={350}
              />
            )}

            {/* IMD Northeast Monsoon & Easterly Waves Animated Vector System (23-27 Nov) */}
            {(activeWeatherOverlay === 'easterly-waves' || activeWeatherOverlay === 'rain' || activeWeatherOverlay === 'wind' || isCoromandelBelt) && (
              <>
                {/* Animated Easterly Waves Streamline Polyline Vectors */}
                <Polyline
                  positions={[[13.6, 85.5], [13.3, 82.8], [13.08, 80.27]]}
                  pathOptions={{ color: '#38bdf8', weight: 3.5, dashArray: '10, 14', className: 'easterly-wave-flow' }}
                />
                <Polyline
                  positions={[[12.2, 85.8], [11.9, 83.0], [11.75, 79.77]]}
                  pathOptions={{ color: '#38bdf8', weight: 3.5, dashArray: '10, 14', className: 'easterly-wave-flow' }}
                />
                <Polyline
                  positions={[[10.8, 85.2], [10.6, 82.8], [10.76, 79.84]]}
                  pathOptions={{ color: '#38bdf8', weight: 3.5, dashArray: '10, 14', className: 'easterly-wave-flow' }}
                />
                <Polyline
                  positions={[[9.5, 84.8], [9.2, 82.0], [8.08, 77.54]]}
                  pathOptions={{ color: '#38bdf8', weight: 3.5, dashArray: '10, 14', className: 'easterly-wave-flow' }}
                />

                {/* Easterly Wave Tag in SW Bay */}
                <Marker position={[12.6, 83.2]} icon={easterlyWaveVectorTagIcon}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-sky-300">IMD Easterly Waves Advisory (23–27 Nov)</div>
                    <div className="text-[10px] text-white">East-to-West squalls advancing towards Tamil Nadu coast</div>
                    <div className="text-[10px] text-amber-300 font-semibold">Speed: 40–50 km/h, Gusts: 60 km/h</div>
                  </Tooltip>
                </Marker>

                {/* Chennai & North TN Rain Hazard Zone */}
                <Circle
                  center={[13.0827, 80.2707]}
                  radius={50000}
                  pathOptions={{ color: '#f59e0b', fillColor: '#3b82f6', fillOpacity: 0.25, weight: 2, dashArray: '6, 6' }}
                />
                <Marker position={[13.0827, 80.2707]} icon={rainThunderPulseIcon}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-amber-400">Chennai: Active Rain & Squalls</div>
                    <div className="text-[10px] text-white">Northeast Monsoon Easterly Wave Convection</div>
                    <div className="text-[10px] text-sky-300 font-semibold">Wind: 40–50 km/h (Gusts to 60 km/h)</div>
                  </Tooltip>
                </Marker>

                {/* Cuddalore / Puducherry Rain Marker */}
                <Circle
                  center={[11.75, 79.77]}
                  radius={45000}
                  pathOptions={{ color: '#f59e0b', fillColor: '#3b82f6', fillOpacity: 0.25, weight: 2, dashArray: '6, 6' }}
                />
                <Marker position={[11.75, 79.77]} icon={rainAreaPulseIcon('Puducherry & Cuddalore', '45 km/h')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-amber-400">Puducherry & Cuddalore Heavy Rain</div>
                    <div className="text-[10px] text-white">Convective downpour window 23-27 Nov</div>
                  </Tooltip>
                </Marker>

                {/* Coastal AP / Nellore */}
                <Marker position={[14.46, 79.98]} icon={rainAreaPulseIcon('Nellore / Coastal AP', '35 km/h')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-sky-400">South Coastal AP / Rayalaseema</div>
                    <div className="text-[10px] text-white">Moderate to heavy showers with squalls</div>
                  </Tooltip>
                </Marker>
              </>
            )}

            {/* Kerala & Mahe Showers (visible during Rain/Easterly layer or active Kerala rainfall) */}
            {(activeWeatherOverlay === 'easterly-waves' || activeWeatherOverlay === 'rain' || (userLocation?.state === 'Kerala' && livePrecip >= 0.5)) && (
              <Marker position={[10.85, 76.27]} icon={rainAreaPulseIcon('Kerala & Mahe', `${livePrecip > 0 ? livePrecip + ' mm' : '35 km/h'}`)}>
                <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                  <div className="text-xs font-bold text-sky-400">Kerala & Mahe: Monsoon Showers</div>
                  <div className="text-[10px] text-white">Active convective showers across central & south Kerala</div>
                </Tooltip>
              </Marker>
            )}

            {/* Live Dynamic Weather Animation for Selected City (Wind / Rain / Snow) */}
            {mapMode === 'live' && userLocation?.lat && userLocation?.lon && !['chennai', 'srinagar', 'leh', 'shimla', 'bhubaneswar', 'delhi', 'amritsar', 'port-blair', 'kavaratti'].includes(userLocation?.id) && (
              <Marker
                position={[userLocation.lat, userLocation.lon]}
                icon={
                  liveTemp <= 2
                    ? snowfallPulseIcon(userLocation.name, `${liveTemp}°C`, 'Sub-Zero Chill')
                    : livePrecip >= 0.1
                    ? rainAreaPulseIcon(userLocation.name, `${livePrecip} mm • ${liveWind} km/h`)
                    : liveWindBreezeIcon(userLocation.name, liveWind, liveTemp)
                }
              >
                <Tooltip direction="top" offset={[0, -10]} opacity={0.96} className="custom-map-tooltip">
                  <div className="text-xs font-bold text-sky-300">{userLocation.name} • Live Field Weather</div>
                  <div className="text-[10px] text-white">
                    {liveTemp <= 2 ? `❄️ Sub-Zero Chill (${liveTemp}°C)` : livePrecip >= 0.1 ? `🌧️ Rain: ${livePrecip} mm` : `🌤️ Fair Skies • ${liveTemp}°C`}
                  </div>
                  <div className="text-[10px] text-emerald-300 font-semibold">
                    Wind: {liveWind} km/h (Gusts {liveGusts} km/h)
                  </div>
                </Tooltip>
              </Marker>
            )}

            {/* All-India Weather Animations (Fog, Snowfall & Islands) — Always visible in Live Radar Mode */}
            {mapMode === 'live' && (
              <>

                {/* Animated Dense Fog Markers across Northern Plains */}
                <Marker position={[31.63, 74.87]} icon={animatedDenseFogIcon('Amritsar (Punjab)', '<50m', 'GT Road NH-44')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-amber-300">Amritsar (Punjab): Radiation Dense Fog</div>
                    <div className="text-[10px] text-white">Morning visibility down to 50 meters (GT Road Corridor)</div>
                    <div className="text-[9px] text-slate-300">Safe transit with low beam fog lights after 09:30 AM</div>
                  </Tooltip>
                </Marker>

                <Marker position={[28.61, 77.21]} icon={animatedDenseFogIcon('Delhi NCR', '<100m', 'Yamuna Exp')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-amber-300">New Delhi (NCR): Morning Fog & Smog</div>
                    <div className="text-[10px] text-white">Morning visibility 50–150m across expressways</div>
                  </Tooltip>
                </Marker>

                <Marker position={[27.18, 78.01]} icon={animatedDenseFogIcon('Agra Belt', '<150m', 'Expressway')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-amber-300">Agra / Western UP: Winter Fog</div>
                    <div className="text-[10px] text-white">Yamuna & Agra-Lucknow Expressway morning fog</div>
                  </Tooltip>
                </Marker>

                <Marker position={[20.29, 85.82]} icon={animatedDenseFogIcon('Bhubaneswar', '<50m', 'Coastal Fog')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-amber-300">Bhubaneswar (Odisha): Dense Morning Fog</div>
                    <div className="text-[10px] text-white">Morning radiation fog visibility down to 50 meters</div>
                  </Tooltip>
                </Marker>

                {/* Animated Snowfall & Mountain Freeze Markers across Himalayan High Belts */}
                <Marker position={[34.08, 74.80]} icon={snowfallPulseIcon('Srinagar (J&K)', '2°C / -2°C', 'Valley Frost')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-sky-300">Srinagar (Kashmir Valley): Sub-Zero Dip</div>
                    <div className="text-[10px] text-white">Night minimum -2°C • Ground Frost & Chilly Morning Mist</div>
                    <div className="text-[9px] text-amber-300">SKUAST Advisory: Protect apple basins & polyhouses</div>
                  </Tooltip>
                </Marker>

                <Marker position={[34.05, 74.38]} icon={snowfallPulseIcon('Gulmarg', '-5°C', 'Snowpack')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-sky-300">Gulmarg High Range: Sub-Zero Snowpack</div>
                    <div className="text-[10px] text-white">Temperature: -5°C • Light Snow Flurries & Icy Slopes</div>
                  </Tooltip>
                </Marker>

                <Marker position={[34.15, 77.58]} icon={snowfallPulseIcon('Leh (Ladakh)', '-12°C', 'Cold Desert')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-sky-300">Leh (Ladakh): Severe Winter Chill</div>
                    <div className="text-[10px] text-white">Night lows -12°C to -15°C • Extreme High Altitude Freeze</div>
                  </Tooltip>
                </Marker>

                <Marker position={[31.10, 77.17]} icon={snowfallPulseIcon('Shimla (HP)', '3°C / 11°C', 'Mountain Frost')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-sky-300">Shimla (Himachal Pradesh): Mountain Chill</div>
                    <div className="text-[10px] text-white">Night dip to 3°C • Clear Mountain Air & Ground Frost</div>
                  </Tooltip>
                </Marker>

                {/* Island Coral Reef & Oceanic Marine Markers (Lakshadweep & Andaman-Nicobar) */}
                <Marker position={[11.62, 92.73]} icon={islandCoralIcon('Port Blair (A&N)', '29°C Tropical', 'Swell 1.1m')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-teal-300">Port Blair (Andaman & Nicobar Islands)</div>
                    <div className="text-[10px] text-white">Tropical Fair Skies • Swell 1.1m (Slight)</div>
                    <div className="text-[9px] text-emerald-300">Safe for inter-island ferries & coastal fishing</div>
                  </Tooltip>
                </Marker>

                <Marker position={[9.15, 92.76]} icon={islandCoralIcon('Car Nicobar', '29°C Tropical', 'Swell 1.2m')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-teal-300">Car Nicobar (Ten Degree Channel)</div>
                    <div className="text-[10px] text-white">Deep Sea Tropical Breeze • Swell 1.2m</div>
                  </Tooltip>
                </Marker>

                <Marker position={[10.57, 72.64]} icon={islandCoralIcon('Kavaratti (Lakshadweep)', '28°C Coral Lagoon', 'Swell 0.9m')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-teal-300">Kavaratti (Lakshadweep Capital)</div>
                    <div className="text-[10px] text-white">Coral Atoll Lagoon • Calm Swell 0.9m</div>
                    <div className="text-[9px] text-emerald-300">Safe for Skipjack Tuna pole-and-line boats</div>
                  </Tooltip>
                </Marker>

                <Marker position={[8.28, 73.05]} icon={islandCoralIcon('Minicoy Island', '28°C Maliku Atoll', 'Swell 1.0m')}>
                  <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                    <div className="text-xs font-bold text-teal-300">Minicoy Island (Southern Atoll)</div>
                    <div className="text-[10px] text-white">Oceanic Reef Swell 1.0m • Nine Degree Channel Calm</div>
                  </Tooltip>
                </Marker>
              </>
            )}

            {/* Peacetime Calm Basin Marker in Bay of Bengal */}
            {isNormalDay && mapMode === 'live' && (
              <Marker
                position={[18.5, 87.5]}
                icon={calmSeaBuoyIcon}
              >
                <Tooltip direction="top" opacity={0.96} className="custom-map-tooltip">
                  <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                    <span>🟢</span>
                    <span>Bay of Bengal: Basin All-Clear</span>
                  </div>
                  <div className="text-[11px] text-white">
                    Sea State: Calm • Wave Height: 0.9m – 1.4m
                  </div>
                  <div className="text-[10px] text-slate-300">
                    INCOIS Marine Safety: Fishing Permitted & Safe
                  </div>
                  <div className="text-[10px] text-emerald-300 font-semibold mt-0.5">
                    No Tropical Depressions Active • Normal Routine
                  </div>
                </Tooltip>
              </Marker>
            )}

            {/* Plot storms: Active in emergency mode, or when user clicks Historical Replay */}
            {mapMode === 'history' ? (
              <React.Fragment key={`replay-${activeReplayStorm.id}`}>
                {/* Replay Storm Center Marker */}
                {currentTimelineSteps[timeStepIndex] && (
                  <>
                    <Marker
                      position={[currentTimelineSteps[timeStepIndex].lat, currentTimelineSteps[timeStepIndex].lon]}
                      icon={cycloneBobIcon}
                    >
                      <Tooltip direction="auto" offset={[0, -16]} opacity={0.96} className="custom-map-tooltip">
                        <div className="text-xs font-extrabold text-amber-400 flex items-center gap-1">
                          <span>🌀</span>
                          <span>{activeReplayStorm.name}</span>
                        </div>
                        <div className="text-[11px] font-semibold text-white mt-0.5">
                          {currentTimelineSteps[timeStepIndex].status}
                        </div>
                        <div className="text-[10px] text-sky-300 mt-1">
                          📍 To You ({userLocation.name}): <strong>{calculateDistanceKm(userLocation.lat, userLocation.lon, currentTimelineSteps[timeStepIndex].lat, currentTimelineSteps[timeStepIndex].lon)} km</strong>
                        </div>
                        <div className="text-[10px] text-amber-300">
                          ⏱️ {currentTimelineSteps[timeStepIndex].date} {currentTimelineSteps[timeStepIndex].time} • {currentTimelineSteps[timeStepIndex].stage} ({currentTimelineSteps[timeStepIndex].wind})
                        </div>
                        <div className="text-[10px] text-slate-300">
                          Coords: {currentTimelineSteps[timeStepIndex].lat.toFixed(2)}°N, {currentTimelineSteps[timeStepIndex].lon.toFixed(2)}°E • Barometer: {currentTimelineSteps[timeStepIndex].pressure}
                        </div>
                      </Tooltip>
                      <Popup>
                        <div className="text-xs text-slate-900 font-sans p-1">
                          <strong className="block text-red-600 text-sm font-bold">{activeReplayStorm.name}</strong>
                          <span className="text-[11px] font-semibold text-slate-700 block">Basin: {activeReplayStorm.basin} ({activeReplayStorm.dates})</span>
                          <span className="text-[10px] text-slate-600 block mt-1">{currentTimelineSteps[timeStepIndex].status}</span>
                          <div className="mt-1 pt-1 border-t border-slate-200 space-y-0.5">
                            <span className="text-[11px] font-bold text-sky-700 block">
                              📍 To You ({userLocation.name}): {calculateDistanceKm(userLocation.lat, userLocation.lon, currentTimelineSteps[timeStepIndex].lat, currentTimelineSteps[timeStepIndex].lon)} km
                            </span>
                            <span className="text-[10px] font-bold text-amber-700 block">
                              ⏱️ Milestone: {currentTimelineSteps[timeStepIndex].date} {currentTimelineSteps[timeStepIndex].time} • {currentTimelineSteps[timeStepIndex].wind}
                            </span>
                            <span className="text-[10px] text-slate-800 block">
                              Landfall Sector: {activeReplayStorm.landfallPoint}
                            </span>
                          </div>
                        </div>
                      </Popup>
                    </Marker>

                    {/* Core Eyewall Zone (35 km radius) */}
                    <Circle
                      center={[currentTimelineSteps[timeStepIndex].lat, currentTimelineSteps[timeStepIndex].lon]}
                      radius={35000}
                      pathOptions={{
                        color: '#ef4444',
                        fillColor: '#dc2626',
                        fillOpacity: 0.35,
                        weight: 2
                      }}
                    />

                    {/* Gale Danger Zone (85 km radius) */}
                    <Circle
                      center={[currentTimelineSteps[timeStepIndex].lat, currentTimelineSteps[timeStepIndex].lon]}
                      radius={85000}
                      pathOptions={{
                        color: '#ea580c',
                        fillColor: '#ea580c',
                        fillOpacity: 0.16,
                        weight: 1.5,
                        dashArray: '4, 4'
                      }}
                    />

                    {/* Outer Squally Zone (180 km radius) */}
                    <Circle
                      center={[currentTimelineSteps[timeStepIndex].lat, currentTimelineSteps[timeStepIndex].lon]}
                      radius={180000}
                      pathOptions={{
                        color: '#eab308',
                        fillColor: '#eab308',
                        fillOpacity: 0.08,
                        weight: 1,
                        dashArray: '6, 6'
                      }}
                    />
                  </>
                )}

                {/* Historical Trajectory Polyline */}
                {activeReplayStorm.pastCoords && (
                  <Polyline
                    positions={activeReplayStorm.pastCoords}
                    pathOptions={{
                      color: '#f59e0b',
                      weight: 3.5,
                      dashArray: '4, 6'
                    }}
                  />
                )}

                {/* Trajectory Milestones & Landfall Checkpoints */}
                {activeReplayStorm.steps.map((pt, pIdx) => (
                  <Marker
                    key={pIdx}
                    position={[pt.lat, pt.lon]}
                    icon={pt.isLandfall ? landfallDotIcon : milestoneDotIcon}
                  >
                    <Tooltip
                      direction={pt.isLandfall ? "bottom" : "auto"}
                      offset={[0, pt.isLandfall ? 14 : -10]}
                      opacity={0.96}
                      className="custom-map-tooltip"
                    >
                      {pt.isLandfall ? (
                        <div className="space-y-1">
                          <div className="text-xs font-black text-red-400 flex items-center justify-between gap-1 border-b border-red-500/30 pb-0.5">
                            <span className="flex items-center gap-1.5">
                              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                              <span>🎯 HISTORICAL LANDFALL</span>
                            </span>
                            <span className="text-[10px] font-mono text-cyan-300 font-bold">{pt.date} {pt.time}</span>
                          </div>
                          <div className="text-sm font-black text-white">{activeReplayStorm.landfallPoint}</div>
                          <div className="text-[11px] font-bold text-amber-300">
                            {pt.wind} (Gusts: {pt.gusts}) • {pt.pressure}
                          </div>
                          <div className="text-[10px] text-slate-200 leading-snug">
                            {pt.detail}
                          </div>
                          <div className="text-[9px] text-amber-300 font-semibold bg-amber-950/60 p-1 rounded border border-amber-800/80">
                            {pt.action}
                          </div>
                          <div className="text-[9px] text-slate-400 font-mono">
                            Coords: {pt.lat.toFixed(2)}°N, {pt.lon.toFixed(2)}°E
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-0.5">
                          <div className="text-xs font-bold text-orange-400 flex items-center gap-1">
                            <span>⏱️</span>
                            <span>{pt.date} {pt.time} • {pt.stage}</span>
                          </div>
                          <div className="text-sm font-bold text-white">{pt.status}</div>
                          <div className="text-[10px] text-slate-300">
                            Winds: {pt.wind} (Gusts {pt.gusts}) • {pt.pressure}
                          </div>
                          <div className="text-[9px] text-slate-400 font-mono">
                            Coords: {pt.lat.toFixed(2)}°N, {pt.lon.toFixed(2)}°E
                          </div>
                        </div>
                      )}
                    </Tooltip>
                    <Popup>
                      <div className="text-xs text-slate-900 font-sans p-1 space-y-1 max-w-[260px]">
                        <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                          <strong className="text-red-600 font-black flex items-center gap-1 text-xs">
                            <span>{pt.isLandfall ? '🎯' : '⏱️'}</span>
                            <span>{pt.isLandfall ? 'Landfall Checkpoint' : 'Track Milestone'}</span>
                          </strong>
                          <span className="text-[10px] font-mono text-slate-500 font-bold">{pt.date} {pt.time}</span>
                        </div>
                        <div className="font-bold text-slate-900 text-xs">{pt.isLandfall ? activeReplayStorm.landfallPoint : pt.stage}</div>
                        <div className="text-[11px] text-amber-800 font-bold">{pt.wind} • {pt.pressure}</div>
                        <p className="text-[10px] text-slate-700 leading-snug">
                          {pt.detail}
                        </p>
                        <div className="text-[10px] text-red-700 font-bold bg-red-50 p-1.5 rounded border border-red-200">
                          {pt.action}
                        </div>
                        <span className="text-[9px] text-slate-500 font-mono block">
                          Coords: {pt.lat.toFixed(2)}°N, {pt.lon.toFixed(2)}°E
                        </span>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </React.Fragment>
            ) : (!isNormalDay) && allStorms.map((storm) => {
              const isBob = storm.basin === 'Bay of Bengal';
              const activeStep = (isBob && AKVAN_TIMELINE_STEPS[timeStepIndex]) ? AKVAN_TIMELINE_STEPS[timeStepIndex] : null;
              const stormLat = (isBob && activeStep) ? activeStep.lat : storm.center.lat;
              const stormLon = (isBob && activeStep) ? activeStep.lon : storm.center.lon;
              const stormDist = calculateDistanceKm(userLocation.lat, userLocation.lon, stormLat, stormLon);
              const trackData = getTrackForStorm(storm);

              return (
                <React.Fragment key={storm.id}>
                  {/* Storm Center Marker with hover/tap description */}
                  <Marker
                    position={[stormLat, stormLon]}
                    icon={isBob ? cycloneBobIcon : cycloneArbIcon}
                  >
                    <Tooltip direction="auto" offset={[0, -16]} opacity={0.96} className="custom-map-tooltip">
                      <div className="text-xs font-extrabold text-red-400 flex items-center gap-1">
                        <span>🌀</span>
                        <span>{storm.name} ({storm.basin})</span>
                      </div>
                      <div className="text-[11px] font-semibold text-white mt-0.5">
                        {activeStep ? activeStep.status : storm.center.locationDesc}
                      </div>
                      <div className="text-[10px] text-sky-300 mt-1">
                        📍 To You ({userLocation.name}): <strong>{stormDist} km</strong>
                      </div>
                      {isBob && activeStep && (
                        <div className="text-[10px] text-amber-300">
                          ⏱️ Track Stage: {activeStep.time} • {activeStep.stage} ({activeStep.wind})
                        </div>
                      )}
                      {storm.distanceToCoastKm && (
                        <div className="text-[10px] text-emerald-300">
                          🌊 To Coast: ~<strong>{storm.distanceToCoastKm} km</strong> ({storm.nearestCoastName})
                        </div>
                      )}
                      <div className="text-[10px] text-slate-300">
                        Coords: {stormLat.toFixed(2)}°N, {stormLon.toFixed(2)}°E
                      </div>
                    </Tooltip>
                    <Popup>
                      <div className="text-xs text-slate-900 font-sans p-1">
                        <strong className="block text-red-600 text-sm font-bold">{storm.name}</strong>
                        <span className="text-[11px] font-semibold text-slate-700 block">Basin: {storm.basin}</span>
                        <span className="text-[10px] text-slate-600 block mt-1">
                          {activeStep ? activeStep.status : storm.center.locationDesc}
                        </span>
                        <div className="mt-1 pt-1 border-t border-slate-200 space-y-0.5">
                          <span className="text-[11px] font-bold text-sky-700 block">
                            📍 To You ({userLocation.name}): {stormDist} km
                          </span>
                          {isBob && activeStep && (
                            <span className="text-[10px] font-bold text-amber-700 block">
                              ⏱️ Projected Stage: {activeStep.time} ({activeStep.wind})
                            </span>
                          )}
                          {storm.distanceToCoastKm && (
                            <span className="text-[11px] font-bold text-emerald-700 block">
                              🌊 To Coast ({storm.nearestCoastName}): ~{storm.distanceToCoastKm} km
                            </span>
                          )}
                          <span className="text-[10px] text-slate-800 block">Status: {storm.status}</span>
                        </div>
                      </div>
                    </Popup>
                  </Marker>

                  {/* Eyewall Core Zone (35 km radius) */}
                  {isBob && (
                    <Circle
                      center={[stormLat, stormLon]}
                      radius={35000}
                      pathOptions={{
                        color: '#ef4444',
                        fillColor: '#dc2626',
                        fillOpacity: 0.35,
                        weight: 2
                      }}
                    />
                  )}

                  {/* Gale Wind Danger Zone (85 km radius) */}
                  <Circle
                    center={[stormLat, stormLon]}
                    radius={85000}
                    pathOptions={{
                      color: isBob ? '#ea580c' : '#f59e0b',
                      fillColor: isBob ? '#ea580c' : '#f59e0b',
                      fillOpacity: 0.16,
                      weight: 1.5,
                      dashArray: '4, 4'
                    }}
                  />

                  {/* Squally Wind Zone (180 km radius) */}
                  <Circle
                    center={[stormLat, stormLon]}
                    radius={180000}
                    pathOptions={{
                      color: isBob ? '#eab308' : '#fbbf24',
                      fillColor: isBob ? '#eab308' : '#fbbf24',
                      fillOpacity: 0.08,
                      weight: 1,
                      dashArray: '6, 6'
                    }}
                  />

                  {/* IMD Official Cone of Uncertainty (Error Cone Polygon) */}
                  {trackData.coneCoords && (
                    <Polygon
                      positions={trackData.coneCoords}
                      pathOptions={{
                        color: isBob ? '#ef4444' : '#f59e0b',
                        fillColor: isBob ? '#ef4444' : '#f59e0b',
                        fillOpacity: 0.12,
                        weight: 1.5,
                        dashArray: '4, 4'
                      }}
                    />
                  )}

                  {/* Past Observed Track Line */}
                  <Polyline
                    positions={trackData.pastCoords}
                    pathOptions={{
                      color: isBob ? '#94a3b8' : '#cbd5e1',
                      weight: 2,
                      dashArray: '3, 4'
                    }}
                  />

                  {/* Projected Forecast Track Line */}
                  <Polyline
                    positions={trackData.forecastCoords}
                    pathOptions={{
                      color: isBob ? '#ef4444' : '#f59e0b',
                      weight: 3.5
                    }}
                  />

                  {/* Forecast Checkpoints (Clean clutter-free dots with hover/tap description) */}
                  {trackData.checkpoints && trackData.checkpoints.map((pt, pIdx) => (
                    <Marker
                      key={pIdx}
                      position={[pt.lat, pt.lon]}
                      icon={pt.isLandfall ? landfallDotIcon : milestoneDotIcon}
                    >
                      <Tooltip
                        direction={pt.isLandfall ? "bottom" : "auto"}
                        offset={[0, pt.isLandfall ? 14 : -10]}
                        opacity={0.96}
                        className="custom-map-tooltip"
                      >
                        {pt.isLandfall ? (
                          <div className="space-y-1">
                            <div className="text-xs font-black text-red-400 flex items-center justify-between gap-1 border-b border-red-500/30 pb-0.5">
                              <span className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                                <span>{pt.badge || '🚨 LANDFALL ONGOING'}</span>
                              </span>
                              <span className="text-[10px] font-mono text-cyan-300 font-bold">{liveState.timeStr} IST</span>
                            </div>
                            <div className="text-sm font-black text-white">{pt.label}</div>
                            <div className="text-[11px] font-bold text-amber-300">
                              {pt.time}
                            </div>
                            <div className="text-[10px] text-slate-200 leading-snug">
                              {pt.detail}
                            </div>
                            <div className="text-[9px] text-amber-300 font-semibold bg-amber-950/60 p-1 rounded border border-amber-800/80">
                              {pt.action}
                            </div>
                            <div className="text-[9px] text-slate-400 font-mono">
                              Coords: {pt.lat.toFixed(2)}°N, {pt.lon.toFixed(2)}°E • Movement: NNW at 16 km/h
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-0.5">
                            <div className="text-xs font-bold text-orange-400 flex items-center gap-1">
                              <span>⏱️</span>
                              <span>Forecast Milestone: {pt.time}</span>
                            </div>
                            <div className="text-sm font-bold text-white">{pt.label}</div>
                            <div className="text-[10px] text-slate-300">
                              {pt.statusDesc || `Projected track position at ${pt.time}`}
                            </div>
                            <div className="text-[9px] text-slate-400 font-mono">
                              Coords: {pt.lat.toFixed(2)}°N, {pt.lon.toFixed(2)}°E
                            </div>
                          </div>
                        )}
                      </Tooltip>
                      <Popup>
                        <div className="text-xs text-slate-900 font-sans p-1 space-y-1 max-w-[260px]">
                          <div className="flex items-center justify-between border-b border-slate-200 pb-1">
                            <strong className="text-red-600 font-black flex items-center gap-1 text-xs">
                              <span>🚨</span>
                              <span>{pt.badge || 'Landfall In Progress'}</span>
                            </strong>
                            <span className="text-[10px] font-mono text-slate-500 font-bold">{liveState.timeStr} IST</span>
                          </div>
                          <div className="font-bold text-slate-900 text-xs">{pt.label}</div>
                          <div className="text-[11px] text-amber-800 font-bold">{pt.status || pt.time}</div>
                          <p className="text-[10px] text-slate-700 leading-snug">
                            {pt.detail || 'Severe Cyclone Akvan eyewall is crossing coastline between Gopalpur & Padmapur right now.'}
                          </p>
                          <div className="text-[10px] text-red-700 font-bold bg-red-50 p-1.5 rounded border border-red-200">
                            {pt.action || 'Stay strictly indoors in designated cyclone shelters.'}
                          </div>
                          <span className="text-[9px] text-slate-500 font-mono block">
                            Coords: {pt.lat.toFixed(2)}°N, {pt.lon.toFixed(2)}°E • Advancing NNW
                          </span>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </React.Fragment>
              );
            })}
          </MapContainer>

          {/* Floating Action Controls on Map (Top Right) */}
          <div className="absolute top-2.5 right-2.5 z-[400] flex flex-col gap-1.5">
            <button
              onClick={() => switchMapView('my-location')}
              className="px-2.5 py-1.5 bg-slate-900/90 hover:bg-slate-800 text-sky-400 border border-slate-700 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md backdrop-blur-sm transition-all"
              title="Focus and zoom map directly to my location"
            >
              <Crosshair className="w-3.5 h-3.5 text-sky-400" />
              <span>Center Me</span>
            </button>

            {onRefreshLocation && (
              <button
                onClick={handleRefreshGps}
                disabled={isLocating}
                className={`px-2.5 py-1.5 border rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md backdrop-blur-sm transition-all ${
                  justUpdated
                    ? 'bg-emerald-950/90 text-emerald-400 border-emerald-600'
                    : isLocating
                    ? 'bg-sky-950/90 text-sky-300 border-sky-600'
                    : 'bg-slate-900/90 hover:bg-slate-800 text-slate-100 border-slate-700'
                }`}
                title="Scan latest GPS coordinates and fly map to location"
              >
                {justUpdated ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Updated!</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className={`w-3.5 h-3.5 ${isLocating ? 'animate-spin text-sky-400' : 'text-slate-300'}`} />
                    <span>{isLocating ? 'Locating...' : 'Refresh GPS'}</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Floating Layer Menu (Zoom Earth Style from animation2.mp4) */}
          <div className="absolute top-2.5 left-2.5 z-[400]">
            <button
              onClick={() => setIsLayerDrawerOpen(!isLayerDrawerOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-950/90 hover:bg-slate-900 backdrop-blur-md border border-slate-700/80 rounded-xl text-xs font-bold text-slate-200 shadow-xl transition-all active:scale-95"
            >
              <Layers className="w-3.5 h-3.5 text-cyan-400" />
              <span>Layers</span>
              {activeWeatherOverlay !== 'none' && (
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              )}
            </button>

            {/* Floating Layer Drawer Modal */}
            {isLayerDrawerOpen && (
              <div className="mt-1.5 bg-slate-950/95 backdrop-blur-xl border border-slate-800 rounded-2xl p-3 shadow-2xl text-xs text-slate-200 w-56 space-y-2 animate-in fade-in duration-150">
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-800">
                  <span className="font-extrabold text-white text-xs">Meteorological Layers</span>
                  <button onClick={() => setIsLayerDrawerOpen(false)} className="text-slate-400 hover:text-white px-1">✕</button>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Live Synoptic Overlays</span>
                  <div className="space-y-1">
                    <button
                      onClick={() => { setActiveWeatherOverlay('easterly-waves'); setIsLayerDrawerOpen(false); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                        activeWeatherOverlay === 'easterly-waves' ? 'bg-sky-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span>🌊</span>
                        <span>Easterly Waves & Rain (IMD)</span>
                      </span>
                      <span className="text-[9px] font-mono text-sky-200">23–27 Nov</span>
                    </button>

                    <button
                      onClick={() => { setActiveWeatherOverlay('rain'); setIsLayerDrawerOpen(false); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                        activeWeatherOverlay === 'rain' ? 'bg-blue-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span>🌧️</span>
                        <span>Live Doppler Rain Radar</span>
                      </span>
                      <span className="text-[9px] font-mono text-blue-200">Real-Time</span>
                    </button>

                    <button
                      onClick={() => { setActiveWeatherOverlay('none'); setIsLayerDrawerOpen(false); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        activeWeatherOverlay === 'none' ? 'bg-slate-700 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      🌀 Standard Track Vector
                    </button>
                  </div>
                </div>

                <div className="pt-1.5 border-t border-slate-800">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block mb-1">Forecast Dynamics</span>
                  <div className="space-y-1">
                    <button
                      onClick={() => { setActiveWeatherOverlay('wind'); setIsLayerDrawerOpen(false); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                        activeWeatherOverlay === 'wind' ? 'bg-amber-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Wind className="w-3.5 h-3.5 text-amber-400" />
                        <span>Wind Speed & Gusts</span>
                      </span>
                      <span className="text-[9px] font-mono text-amber-200">{liveWind} km/h (Gusts {liveGusts} km/h)</span>
                    </button>

                    <button
                      onClick={() => { setActiveWeatherOverlay('pressure'); setIsLayerDrawerOpen(false); }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                        activeWeatherOverlay === 'pressure' ? 'bg-rose-600 text-white font-bold' : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Compass className="w-3.5 h-3.5 text-rose-400" />
                        <span>Pressure & Isobars</span>
                      </span>
                      <span className="text-[9px] font-mono text-rose-200">{livePressure} hPa</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Top Horizontal Metric Scale Bar (Zoom Earth Style from animation2.mp4) */}
          {activeWeatherOverlay !== 'none' && (
            <div className="absolute top-2.5 left-24 right-28 sm:left-32 sm:right-32 z-[400] bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-xl px-2.5 py-1 text-center shadow-lg pointer-events-none">
              {activeWeatherOverlay === 'easterly-waves' && (
                <div>
                  <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-sky-300 font-bold mb-0.5">
                    <span>SW Bay Streamlines</span>
                    <span>Tamil Nadu / Puducherry Rain</span>
                    <span>Squalls 40-50 km/h (Gusts 60)</span>
                  </div>
                  <div className="h-1.5 sm:h-2 w-full rounded-full bg-gradient-to-r from-sky-400 via-blue-500 via-amber-400 to-rose-500 shadow-inner"></div>
                </div>
              )}
              {activeWeatherOverlay === 'wind' && (
                <div>
                  <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-amber-300 font-bold mb-0.5">
                    <span>{userLocation.name} Wind: {liveWind} km/h</span>
                    <span>Peak Gusts: {liveGusts} km/h</span>
                    <span>{liveWind < 20 ? 'Gentle Breeze' : liveWind < 40 ? 'Moderate Squall' : 'High Wind'}</span>
                  </div>
                  <div className="h-1.5 sm:h-2 w-full rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 via-amber-400 via-orange-500 to-rose-600 shadow-inner"></div>
                </div>
              )}
              {activeWeatherOverlay === 'pressure' && (
                <div>
                  <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-rose-300 font-bold mb-0.5">
                    <span>{userLocation.name} Barometer: {livePressure} hPa</span>
                    <span>Atmospheric Status: {livePressure >= 1010 ? 'Stable Normal' : 'Low Pressure System'}</span>
                  </div>
                  <div className="h-1.5 sm:h-2 w-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 via-sky-500 to-blue-700 shadow-inner"></div>
                </div>
              )}

              {activeWeatherOverlay === 'rain' && (
                <div>
                  <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-slate-300 font-bold mb-0.5">
                    <span>Drizzle (0.5)</span>
                    <span>Mod (5)</span>
                    <span>Heavy (25)</span>
                    <span>Extreme (&gt;50 mm/h)</span>
                  </div>
                  <div className="h-1.5 sm:h-2 w-full rounded-full bg-gradient-to-r from-sky-300 via-blue-500 via-indigo-600 to-purple-600 shadow-inner"></div>
                </div>
              )}

              {activeWeatherOverlay === 'pressure' && (
                <div>
                  <div className="flex items-center justify-between text-[8px] sm:text-[9px] font-mono text-slate-300 font-bold mb-0.5">
                    <span className="text-red-400 font-extrabold">Deep Low (&lt;990)</span>
                    <span>1000</span>
                    <span>1008</span>
                    <span>High (&gt;1018 hPa)</span>
                  </div>
                  <div className="h-1.5 sm:h-2 w-full rounded-full bg-gradient-to-r from-red-600 via-amber-500 via-sky-500 to-blue-700 shadow-inner"></div>
                </div>
              )}
            </div>
          )}



          {/* Bottom Floating Time Scrubber Bar (Only rendered during active Historical Replay Studio) */}
          {mapMode === 'history' && (
            <div className="absolute bottom-2.5 inset-x-2 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-[400] bg-slate-950/95 backdrop-blur-md border border-slate-800/90 rounded-2xl p-2 shadow-2xl flex flex-col gap-1.5 max-w-full">
              {/* Quick Storm Switcher Tabs */}
              <div className="flex items-center justify-between gap-1 border-b border-slate-800/80 pb-1.5 overflow-x-auto no-scrollbar">
                <div className="flex items-center gap-1">
                  <span className="text-[10px] uppercase font-bold text-amber-400 flex items-center gap-1 flex-shrink-0 mr-1">
                    <History className="w-3 h-3 text-amber-400" />
                    <span>Replay:</span>
                  </span>
                  {Object.values(HISTORICAL_STORM_TRACKS).map((s) => {
                    const isSelected = s.id === replayStormId;
                    return (
                      <button
                        key={s.id}
                        onClick={() => handleSwitchReplayStorm(s.id)}
                        className={`whitespace-nowrap px-2 py-0.5 rounded-lg text-[10px] font-bold border transition-all ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-sm'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                        }`}
                      >
                        {s.name.replace('Severe Cyclonic Storm ', '').replace('Deep Depression ', '')}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => {
                    setMapMode('live');
                    if (onExitReplay) onExitReplay();
                  }}
                  className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-[10px] font-bold transition-all flex-shrink-0 active:scale-95 ml-1"
                  title="Exit Replay and Return to Today's Live Radar"
                >
                  <span>✕ Exit Replay</span>
                </button>
              </div>

              {/* Player Controls & Scrubber Buttons */}
              <div className="flex items-center gap-1 sm:gap-1.5 w-full">
                {/* Play / Pause Toggle */}
                <button
                  onClick={() => setIsPlayingTime(!isPlayingTime)}
                  className="flex items-center gap-1 px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold transition-all shadow-sm active:scale-95 flex-shrink-0"
                  title={isPlayingTime ? "Pause Storm Timeline" : "Play Storm Progression"}
                >
                  {isPlayingTime ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span className="hidden sm:inline">{isPlayingTime ? 'Pause' : 'Play'}</span>
                </button>

                {/* Stepper Chevrons */}
                <button
                  onClick={() => setTimeStepIndex((prev) => Math.max(0, prev - 1))}
                  disabled={timeStepIndex === 0}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0"
                  title="Previous Time Step"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {/* Step Time Buttons - Auto-scrolling on Mobile to keep active step centered */}
                <div 
                  ref={timelineScrollRef}
                  className="flex-1 min-w-0 relative flex items-center gap-1 flex-nowrap overflow-x-auto no-scrollbar py-0.5 scroll-smooth"
                >
                  {currentTimelineSteps.map((step, idx) => {
                    const isSelected = timeStepIndex === idx;
                    const isLandfall = step.isLandfall;
                    const isDissipated = step.isDissipated;
                    return (
                      <button
                        key={step.id || idx}
                        ref={(el) => (timeStepButtonRefs.current[idx] = el)}
                        onClick={() => {
                          setTimeStepIndex(idx);
                          setIsPlayingTime(false);
                        }}
                        className={`whitespace-nowrap flex-shrink-0 px-2 sm:px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold transition-all border ${
                          isSelected
                            ? isLandfall
                              ? 'bg-amber-600 text-white border-amber-400 shadow-md scale-105 ring-1 ring-amber-400'
                              : isDissipated
                              ? 'bg-emerald-600 text-white border-emerald-400 shadow-md scale-105 ring-1 ring-emerald-400'
                              : 'bg-cyan-600 text-white border-cyan-400 shadow-md scale-105'
                            : isLandfall
                            ? 'bg-amber-950/80 text-amber-300 border-amber-700/80'
                            : isDissipated
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/80'
                            : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {isLandfall ? '🎯 ' : isDissipated ? '🟢 ' : ''}
                        {step.date} • {step.time} {isLandfall ? '(Landfall)' : isDissipated ? '(Dissipated)' : ''}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setTimeStepIndex((prev) => Math.min(currentTimelineSteps.length - 1, prev + 1))}
                  disabled={timeStepIndex === currentTimelineSteps.length - 1}
                  className="p-1 text-slate-400 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0"
                  title="Next Time Step"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Legend Overlay - Responsive & Collapsible on Mobile */}
          <div className="absolute bottom-14 left-2.5 z-[400]">
            {!isLegendOpen ? (
              <button
                onClick={() => setIsLegendOpen(true)}
                className="px-2 py-1 bg-slate-950/90 hover:bg-slate-900 backdrop-blur-md border border-slate-800 rounded-lg text-[10px] text-slate-300 hover:text-white shadow-lg flex items-center gap-1 transition-all"
              >
                <span>ℹ️ Map Legend</span>
              </button>
            ) : (
              <div className="bg-slate-950/95 backdrop-blur-md border border-slate-800 rounded-xl p-2.5 text-[10px] text-slate-300 space-y-1.5 shadow-2xl max-w-[220px]">
                <div className="flex items-center justify-between pb-1 border-b border-slate-800">
                  <span className="font-bold text-white text-[11px]">Map Legend</span>
                  <button onClick={() => setIsLegendOpen(false)} className="text-slate-400 hover:text-white text-xs px-1">✕</button>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-500 border border-white inline-block shadow-sm"></span>
                  <span className="font-semibold text-white">Your Location</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 border border-white inline-block"></span>
                  <span className="text-red-400 font-semibold">🎯 Expected Landfall</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-orange-500 border border-white inline-block"></span>
                  <span className="text-orange-300 font-medium">⏱️ Forecast Milestones</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-1 bg-red-500 inline-block rounded"></span>
                  <span>Forecast Track Vector</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-3.5 h-2.5 bg-red-500/25 border border-dashed border-red-500 inline-block rounded"></span>
                  <span>IMD Cone of Uncertainty</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-0.5 border-b border-dashed border-slate-400 inline-block"></span>
                  <span>Past Observed Path</span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. Embedded Live INSAT-3DR Satellite Viewer (Rendered Directly in App) */}
      {activeTab === 'satellite' && (
        <div className="p-3 bg-slate-950 flex flex-col space-y-3">
          {/* Channel Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-1.5">
              <Satellite className="w-4 h-4 text-sky-400" />
              <span className="text-xs font-bold text-white">INSAT-3DR Live Geosynchronous Satellite</span>
            </div>

            <div className="flex items-center gap-1 bg-slate-900 rounded-lg p-1 border border-slate-800">
              <button
                onClick={() => setSatChannel('ir1')}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                  satChannel === 'ir1' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Infrared (IR1)
              </button>
              <button
                onClick={() => setSatChannel('vis')}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                  satChannel === 'vis' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Visible Optical
              </button>
              <button
                onClick={() => setSatChannel('wv')}
                className={`px-2 py-0.5 text-[11px] font-semibold rounded ${
                  satChannel === 'wv' ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Water Vapor
              </button>

              <button
                onClick={handleRefreshSatFeed}
                disabled={isRefreshingSat}
                className="flex items-center gap-1 px-2 py-0.5 hover:bg-slate-800 bg-slate-900 border border-slate-700 rounded text-slate-300 ml-1 active:scale-95 transition-all"
                title="Reload Latest Live IMD Satellite Feed"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingSat ? 'animate-spin text-sky-400' : 'text-slate-400'}`} />
                <span className="text-[10px] text-slate-300 font-medium">
                  {isRefreshingSat ? 'Refreshing...' : satRefreshedToast ? '✓ Feed Updated' : 'Reload'}
                </span>
              </button>
            </div>
          </div>

          {/* Embedded Image Container */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 flex flex-col items-center justify-center min-h-[320px] max-h-[460px]">
            <img
              key={`${satChannel}-${satTimestamp}`}
              src={satImages[satChannel].url}
              alt="IMD INSAT-3DR Live Satellite Feed"
              className={`w-full h-auto max-h-[440px] object-contain rounded-lg transition-opacity duration-300 ${isRefreshingSat ? 'opacity-50' : 'opacity-100'}`}
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://mausam.imd.gov.in/Satellite/3Dasiasec_ir1.jpg';
              }}
            />
            <div className="absolute top-2 left-2 bg-slate-950/85 backdrop-blur-sm border border-slate-800 px-2 py-1 rounded text-[10px] text-slate-300">
              <span>{satImages[satChannel].name}</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 px-1">
            {satImages[satChannel].desc}
          </p>
        </div>
      )}

      {/* 3. Embedded IMD Doppler Weather Radar (DWR) Viewer */}
      {activeTab === 'radar' && (
        <div className="p-3 bg-slate-950 flex flex-col space-y-3">
          {/* Station Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-1.5">
              <Radio className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-white">IMD Doppler Weather Radar (DWR) Network</span>
            </div>

            <select
              value={selectedRadarStation}
              onChange={(e) => setSelectedRadarStation(e.target.value)}
              className="bg-slate-800 text-slate-200 text-xs font-semibold rounded-lg px-2.5 py-1 border border-slate-700"
            >
              <option value="paradip">Paradip Coastal Radar (Odisha)</option>
              <option value="gopalpur">Gopalpur Radar (Odisha)</option>
              <option value="kolkata">Kolkata Radar (West Bengal)</option>
              <option value="visakhapatnam">Visakhapatnam Radar (AP)</option>
            </select>
          </div>

          {/* Radar Station Status Card */}
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <div>
                <h4 className="text-sm font-bold text-slate-100">{radarStations[selectedRadarStation].name}</h4>
                <p className="text-[11px] text-slate-400">{radarStations[selectedRadarStation].range}</p>
              </div>
              <span className="px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded text-[11px] font-bold">
                OPERATIONAL
              </span>
            </div>

            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800/80 space-y-2 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Scan Frequency:</span>
                <span className="font-mono">Every 10 Minutes</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Observation Mode:</span>
                <span className="font-mono">MaxZ / PPI Precipitation Reflectivity</span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="text-slate-400">Current Storm Coverage:</span>
                <span className="text-amber-400 font-semibold">{radarStations[selectedRadarStation].status}</span>
              </div>
            </div>

            {/* Radar Reflectivity Scale Legend */}
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Doppler Reflectivity Intensity Scale (dBZ):
              </span>
              <div className="flex items-center rounded overflow-hidden h-3 w-full text-[9px] font-bold">
                <div className="bg-sky-400 flex-1 text-center text-slate-950">Light (15)</div>
                <div className="bg-emerald-400 flex-1 text-center text-slate-950">Mod (30)</div>
                <div className="bg-amber-400 flex-1 text-center text-slate-950">Heavy (45)</div>
                <div className="bg-red-600 flex-1 text-center text-white">Gale &gt;55</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Global Multi-Agency Comparison (IMD vs JTWC vs ECMWF) */}
      {activeTab === 'global' && (
        <div className="p-3 bg-slate-950 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-1.5">
              <Globe2 className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold text-white">
                Multi-Agency Cyclone Track Comparison: {activeStorm.name}
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Consensus Analysis</span>
          </div>

          <p className="text-[11px] text-slate-300 leading-relaxed">
            Comparing the official Indian mandate with international naval and global ensemble forecast models:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {activeStorm.agencyComparison && activeStorm.agencyComparison.map((agency, i) => (
              <div
                key={i}
                className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col justify-between space-y-2.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <span>{agency.flag}</span>
                      <span>{agency.agency}</span>
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-sky-400 border border-slate-700">
                      {agency.confidence}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block line-clamp-1">{agency.fullname}</span>
                </div>

                <div className="space-y-1.5 text-xs border-t border-slate-800 pt-2">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Class / Status:</span>
                    <span className="font-bold text-slate-100">{agency.status}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block">Max Wind & Standard:</span>
                    <span className="font-bold text-amber-300">{agency.windSpeed}</span>
                    <span className="text-[9px] text-slate-500 block leading-tight">{agency.windStandard}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-400 block">Expected Landfall Zone:</span>
                    <span className="font-medium text-slate-200 block text-[11px]">{agency.landfallEstimate}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-sky-950/40 border border-sky-800/60 rounded-xl p-2.5 text-[11px] text-sky-200">
            <strong>Key Difference Note:</strong> IMD measures wind speeds over a <strong>3-minute sustained window</strong> (Indian Standard), whereas the US Navy JTWC uses a <strong>1-minute sustained window</strong> (which results in ~10–12% higher reported wind speeds for the exact same storm system).
          </div>
        </div>
      )}

      {/* 5. Live Zoom Earth & Satellite Wind Vector Tracker */}
      {activeTab === 'zoomearth' && (
        <div className="p-3 bg-slate-950 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-white">
                Live Eye & Wind Vector Tracker: Severe Cyclone Akvan
              </span>
            </div>
            <a
              href="https://zoom.earth/maps/satellite/#view=18.066,83.368,6z"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-2.5 py-1 bg-cyan-600 hover:bg-cyan-500 text-white text-[11px] font-bold rounded-lg transition-colors shadow-sm"
            >
              <span>Launch Fullscreen HD</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          {/* Quick Storm Stats Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <span className="text-[10px] text-slate-400 block">System Name</span>
              <strong className="text-red-400 font-extrabold text-xs">Cyclone Akvan</strong>
              <span className="text-[9px] text-slate-500 block">Name contributed by Iran</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <span className="text-[10px] text-slate-400 block">Live Eye Coordinates</span>
              <strong className="text-cyan-300 font-mono text-xs">18.1°N, 83.4°E</strong>
              <span className="text-[9px] text-emerald-400 block">~40 km to Padmapur Coast</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <span className="text-[10px] text-slate-400 block">Winds & Peak Gusts</span>
              <strong className="text-amber-400 font-bold text-xs">95 km/h (Gusts: 115)</strong>
              <span className="text-[9px] text-slate-500 block">Severe Cyclone Standard</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-lg">
              <span className="text-[10px] text-slate-400 block">Central Pressure</span>
              <strong className="text-slate-100 font-mono text-xs">988 hPa</strong>
              <span className="text-[9px] text-rose-400 block">Deep Pressure Well</span>
            </div>
          </div>

          {/* Interactive Live Eye Satellite Preview Card */}
          <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[340px] max-h-[460px] flex flex-col items-center justify-center">
            <img
              src="https://mausam.imd.gov.in/Satellite/3Dasiasec_ir1.jpg"
              alt="Live Geostationary Cyclone Akvan Satellite Observation"
              className="w-full h-auto max-h-[420px] object-contain rounded-lg opacity-90 hover:opacity-100 transition-opacity"
              loading="lazy"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://mausam.imd.gov.in/Satellite/3Dasiasec_ir1.jpg';
              }}
            />
            {/* Live Eye Overlay Badge */}
            <div className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-md border border-cyan-500/50 px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
              <div>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-cyan-300 block">Akvan Eye Center</span>
                <span className="text-[11px] font-mono font-bold text-white">18.10°N, 83.40°E (Gopalpur Sector)</span>
              </div>
            </div>

            {/* Launch Zoom Earth Overlay Button */}
            <div className="absolute bottom-3 inset-x-3 sm:inset-x-auto sm:right-3 flex items-center justify-center">
              <a
                href="https://zoom.earth/maps/satellite/#view=18.066,83.368,6z"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-xl transition-all border border-cyan-400/40 active:scale-95"
              >
                <Compass className="w-4 h-4 animate-spin text-cyan-200" style={{ animationDuration: '6s' }} />
                <span>Open Live Radar & Eye in Zoom Earth HD</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 rounded-lg p-2.5 text-[11px] text-slate-300 space-y-1">
            <p>
              <strong>Multi-Model Real-Time Observation:</strong> Zoom Earth integrates high-resolution geostationary satellite feeds (INSAT-3DR / EUMETSAT) and real-time wind vector forecasts from ECMWF & GFS. The live eyewall is tracking North-Northwest towards the <strong>North Andhra Pradesh – South Odisha coast (Padmapur / Gopalpur sector)</strong>, with landfall commencing today (20-Nov) around noon to afternoon.
            </p>
          </div>
        </div>
      )}

      {/* Prominent Courtesy / Attribution Bar */}
      <div className="p-2.5 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between gap-2 text-[10px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
          <span>
            <strong className="text-slate-300">Courtesy:</strong> India Meteorological Department (IMD / INSAT-3DR), US Navy JTWC (Hawaii), ECMWF European Ensemble & OpenStreetMap.
          </span>
        </div>
        <span className="font-mono text-slate-500 hidden sm:inline flex-shrink-0">Multi-Agency Consensus</span>
      </div>
    </div>
  );
}
