import React, { useState } from 'react';
import { Radio, Wifi, WifiOff, PhoneCall, ShieldAlert, Tv, Siren, Map, Clock, History, ScanLine, X, ArrowRight } from 'lucide-react';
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
  onSelectPage
}) {
  const [showDeeprGuide, setShowDeeprGuide] = useState(false);
  const t = getTranslation(selectedLang);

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
                  onClick={() => onSelectPage(item.id)}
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
              onMouseEnter={() => setShowDeeprGuide(true)}
              onFocus={() => setShowDeeprGuide(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all cursor-pointer border bg-slate-950/40 text-sky-300 border-sky-500/30 hover:bg-sky-500/20 hover:border-sky-400/60"
            >
              <ScanLine className="w-3.5 h-3.5 flex-shrink-0 text-sky-400" />
              <span>Deepr</span>
            </a>
          </nav>
        )}

        {/* Deepr Hover Guide Box (matches container width, dismissible with X) */}
        {showDeeprGuide && (
          <div className="mt-2.5 rounded-xl bg-slate-950/95 border border-sky-500/40 p-3.5 sm:p-4 shadow-xl shadow-sky-950/40 relative">
            <button
              type="button"
              onClick={() => setShowDeeprGuide(false)}
              className="absolute top-2.5 right-2.5 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close Deepr guide"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-2.5 pr-7">
              <div className="p-2 rounded-lg bg-sky-500/15 border border-sky-500/30 flex-shrink-0 mt-0.5">
                <ScanLine className="w-4 h-4 text-sky-400" />
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white">
                  Deepr — Fine-Print &amp; Dark-Pattern Scanner
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>How to use:</strong> Open Deepr and scan any paper contract with your{' '}
                  <strong>Camera</strong>, upload a <strong>PDF or Screenshot</strong>, paste a{' '}
                  <strong>Terms / Checkout Link</strong>, or paste text directly.
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>What you achieve:</strong> Instantly expose hidden auto-renewals,
                  difficult cancellation hoops, surprise fees, and pre-checked add-ons before you
                  agree—translate results into 13 languages, and save 1-tap calendar reminders so
                  you never miss a cancel window.
                </p>
                <div className="pt-1">
                  <a
                    href="/deepr/"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold transition-colors"
                  >
                    <span>Open Deepr Scanner</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
