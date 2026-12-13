import React, { useState } from 'react';
import { Radio, Wifi, WifiOff, PhoneCall, ShieldAlert, Tv, Siren, Map, Clock, History, ScanLine, X, ArrowRight, HelpCircle } from 'lucide-react';
import { getTranslation } from '../data/translations';

export default function Navbar({
  isOffline,
  lastUpdated,
  selectedLang,
  setSelectedLang,
  onOpenEmergency,
  onOpenSafety,
  onOpenLiveTv,
  onOpenWelcome,
  activePage = 'overview',
  onSelectPage,
  hoveredGuideId: controlledGuideId,
  setHoveredGuideId: setControlledGuideId
}) {
  const [internalGuideId, setInternalGuideId] = useState(null);
  const hoveredGuideId = controlledGuideId !== undefined ? controlledGuideId : internalGuideId;
  const setHoveredGuideId = setControlledGuideId || setInternalGuideId;
  const t = getTranslation(selectedLang);

  const pageGuides = {
    overview: {
      id: 'overview',
      icon: Siren,
      title: 'Overview — Live Alert & Storm Status',
      howToUse:
        'Select your area or enable GPS at the top to view current cyclone warnings, live wind/rain alerts, and active storm tracking.',
      benefit:
        'Gives you an instant safety verdict (Green / Yellow / Red) and distance to the nearest weather system before you step out.'
    },
    radar: {
      id: 'radar',
      icon: Map,
      title: 'Live Radar — Interactive Storm & Rain Map',
      howToUse:
        'Tap Live Radar to inspect real-time satellite cloud movement, rainfall bands, and storm-track overlays around your coordinates.',
      benefit:
        'Helps you see exactly when rain or squalls will hit your route so you can plan travel and field work safely.'
    },
    forecast: {
      id: 'forecast',
      icon: Clock,
      title: 'Forecast & Agro — Hourly & 16-Day Outlook',
      howToUse:
        'Browse the 24-hour timeline, multi-day weather trends, and agricultural advisories tailored to your selected location.',
      benefit:
        'Lets you schedule outdoor operations, crop protection, and visits days ahead with wind, gust, and rain probabilities.'
    },
    archive: {
      id: 'archive',
      icon: History,
      title: 'Storm Archive — Past Cyclones & Patterns',
      howToUse:
        'Open Storm Archive to review historical cyclone tracks, landfall intensity, and seasonal impact records.',
      benefit:
        'Helps field teams and families compare current weather systems against past storms in your region.'
    },
    more: {
      id: 'more',
      icon: ShieldAlert,
      title: 'Safety & More — Helplines, Checklists & Tools',
      howToUse:
        'Access emergency SOS numbers, cyclone preparedness checklists, 16-day visit planner, and offline PWA install options.',
      benefit:
        'Keeps critical emergency contacts and step-by-step safety checklists one tap away even during low network.'
    },
    deepr: {
      id: 'deepr',
      icon: ScanLine,
      title: 'Deepr — Fine-Print & Dark-Pattern Scanner',
      howToUse:
        'Open Deepr and scan any paper contract with your Camera, upload a PDF or Screenshot, paste a Terms/Checkout Link, or paste text directly.',
      benefit:
        'Instantly exposes hidden auto-renewals, difficult cancellation hoops, surprise fees, and pre-checked add-ons—with 13-language translation and 1-tap cancel reminders.'
    }
  };

  const activeGuide = hoveredGuideId ? pageGuides[hoveredGuideId] : null;

  const navItems = [
    {
      id: 'overview',
      icon: Siren,
      label: selectedLang === 'odia' ? 'ସାରାଂଶ' : selectedLang === 'hindi' ? 'अलर्ट व सारांश' : 'Overview'
    },
    {
      id: 'radar',
      icon: Map,
      label: selectedLang === 'odia' ? 'ଲାଇଭ୍ ରାଡାର୍' : selectedLang === 'hindi' ? 'लाइव रडार' : 'Live Radar'
    },
    {
      id: 'forecast',
      icon: Clock,
      label: selectedLang === 'odia' ? 'ପୂର୍ବାନୁମାନ ଓ କୃଷି' : selectedLang === 'hindi' ? 'पूर्वानुमान व कृषि' : 'Forecast & Agro'
    },
    {
      id: 'archive',
      icon: History,
      label: selectedLang === 'odia' ? 'ବାତ୍ୟା ଅଭିଲେଖାଗାର' : selectedLang === 'hindi' ? 'तूफान पुरालेख' : 'Storm Archive'
    },
    {
      id: 'more',
      icon: ShieldAlert,
      label: selectedLang === 'odia' ? 'ସୁରକ୍ଷା ଓ ପ୍ରୋ' : selectedLang === 'hindi' ? 'सुरक्षा व प्रो' : 'Safety & More'
    }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 w-full overflow-x-clip">
      {/* Container aligned with main content blocks (max-w-4xl with px-3 sm:px-5) */}
      <div className="max-w-4xl w-full mx-auto px-3 sm:px-5 py-2 sm:py-2.5">
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          {/* Brand Logo & Title with Replay Welcome Swirl trigger */}
          <div
            onClick={onOpenWelcome}
            className="flex items-center gap-1.5 sm:gap-2 min-w-0 flex-shrink cursor-pointer group"
            title="Click to view Cyclone Swirling Welcome & Overview"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:border-sky-400">
              <Radio className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-400 animate-pulse group-hover:text-emerald-300" />
              <span className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500 ring-2 ring-slate-900"></span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white group-hover:text-sky-300 transition-colors truncate">
                  {t.appTitle}
                </span>
                <span className="text-[9px] sm:text-[10px] font-mono px-1 py-0.2 rounded bg-sky-950 text-sky-400 border border-sky-800 flex-shrink-0 font-bold">
                  {t.appBadge}
                </span>
              </div>
              <p className="text-[9px] sm:text-[10px] text-slate-400 leading-none truncate">
                {isOffline ? (
                  <span className="text-amber-400 flex items-center gap-1">
                    <WifiOff className="w-2.5 h-2.5 inline flex-shrink-0" />
                    <span>{t.offline}</span>
                  </span>
                ) : (
                  <span className="text-emerald-400 flex items-center gap-1">
                    <Wifi className="w-2.5 h-2.5 inline flex-shrink-0" />
                    <span>{t.syncLive} • {lastUpdated || 'Live'}</span>
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Action Controls (Responsive & boundary-safe on mobile) */}
          <div className="flex items-center gap-1 sm:gap-1.5 flex-shrink-0">
            {/* Language Selector */}
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              className="text-[11px] sm:text-xs bg-slate-800 text-slate-200 border border-slate-700 rounded-lg px-1.5 sm:px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-sky-500 font-semibold cursor-pointer max-w-[85px] xs:max-w-[105px] sm:max-w-none truncate"
              title="Select Language"
            >
              <option value="english">English</option>
              <option value="odia">ଓଡ଼ିଆ (Odia)</option>
              <option value="hindi">हिन्दी (Hindi)</option>
              <option value="bengali">বাংলা (Bengali)</option>
              <option value="telugu">తెలుగు (Telugu)</option>
              <option value="gujarati">ગુજરાતી (Gujarati)</option>
              <option value="tamil">தமிழ் (Tamil)</option>
              <option value="malayalam">മലയാളം (Malayalam)</option>
              <option value="kannada">ಕನ್ನಡ (Kannada)</option>
            </select>

            {/* Live TV News Button */}
            {onOpenLiveTv && (
              <button
                onClick={onOpenLiveTv}
                className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 bg-rose-600/90 hover:bg-rose-600 text-white rounded-lg text-xs font-bold transition-all border border-rose-500/60 shadow-sm shadow-rose-950/40 relative flex-shrink-0"
                title="Watch Live Regional News TV & Emergency Broadcast"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping flex-shrink-0"></span>
                <Tv className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="hidden sm:inline">{t.liveTv}</span>
              </button>
            )}

            {/* Emergency SOS Button */}
            <button
              onClick={onOpenEmergency}
              className="flex items-center gap-1 px-2 sm:px-2.5 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold shadow-sm shadow-red-900/50 transition-colors flex-shrink-0"
              title="Emergency Helpline Numbers"
            >
              <PhoneCall className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="hidden sm:inline">{t.helplines}</span>
            </button>

            {/* Safety Tips (Hidden on ultra-narrow mobile since it's already in BottomNav) */}
            <button
              onClick={onOpenSafety}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 transition-colors flex-shrink-0 hidden xs:flex items-center justify-center"
              title="Safety Guidelines"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400 flex-shrink-0" />
            </button>

            {/* Mobile Guide Toggle (? Guide button) */}
            <button
              type="button"
              onClick={() => setHoveredGuideId((prev) => (prev ? null : activePage || 'overview'))}
              className={`sm:hidden px-2 py-1.5 rounded-lg border transition-colors flex-shrink-0 flex items-center gap-1 text-[11px] font-bold ${
                hoveredGuideId
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/60'
                  : 'bg-slate-800 hover:bg-slate-700 text-sky-300 border-slate-700'
              }`}
              aria-label="How to use buttons"
              title="How to use buttons"
            >
              <HelpCircle className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Guide</span>
            </button>
          </div>
        </div>

        {/* Desktop / Tablet Horizontal Multi-Page Navigation Menu */}
        {onSelectPage && (
          <nav
            aria-label="Primary Page Navigation"
            className="hidden sm:flex items-center gap-1.5 pt-2 mt-2 border-t border-slate-800/80 overflow-x-auto no-scrollbar"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setHoveredGuideId(null);
                    onSelectPage(item.id);
                  }}
                  onMouseEnter={() => setHoveredGuideId(item.id)}
                  onFocus={() => setHoveredGuideId(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-sky-500/20 text-sky-300 border-sky-500/60 shadow-sm'
                      : 'bg-slate-950/40 text-slate-400 border-transparent hover:bg-slate-800/70 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
            <a
              href="/deepr/"
              onMouseEnter={() => setHoveredGuideId('deepr')}
              onFocus={() => setHoveredGuideId('deepr')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer border bg-slate-950/40 text-sky-300 border-sky-500/30 hover:bg-sky-500/20 hover:border-sky-400/60"
            >
              <ScanLine className="w-3.5 h-3.5 flex-shrink-0 text-sky-400" />
              <span>Deepr</span>
            </a>
          </nav>
        )}

        {/* Unified Hover / Mobile-Tap Guide Box for all navigation buttons (dismissible with X) */}
        {activeGuide && (
          <div className="mt-2.5 rounded-xl bg-slate-950/95 border border-sky-500/40 p-3.5 sm:p-4 shadow-xl shadow-sky-950/40 relative">
            <button
              type="button"
              onClick={() => setHoveredGuideId(null)}
              className="absolute top-2.5 right-2.5 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close guide"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Mobile quick-switcher chips for each button guide */}
            <div className="sm:hidden flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2.5 mb-2.5 border-b border-slate-800/80 pr-6">
              {[...navItems.map((n) => ({ id: n.id, label: n.label })), { id: 'deepr', label: 'Deepr' }].map(
                (chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setHoveredGuideId(chip.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap border transition-colors ${
                      hoveredGuideId === chip.id
                        ? 'bg-sky-500/20 text-sky-300 border-sky-500/60'
                        : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {chip.label}
                  </button>
                )
              )}
            </div>

            <div className="flex items-start gap-2.5 pr-7">
              <div className="p-2 rounded-lg bg-sky-500/15 border border-sky-500/30 flex-shrink-0 mt-0.5">
                <activeGuide.icon className="w-4 h-4 text-sky-400" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white">
                  {activeGuide.title}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>How to use:</strong> {activeGuide.howToUse}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>What you achieve:</strong> {activeGuide.benefit}
                </p>
                <div className="pt-1">
                  {activeGuide.id === 'deepr' ? (
                    <a
                      href="/deepr/"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors"
                    >
                      <span>Open Deepr Scanner</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPage(activeGuide.id);
                        setHoveredGuideId(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>Go to {activeGuide.title.split(' — ')[0]}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
