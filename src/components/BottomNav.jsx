import React, { useRef } from 'react';
import { Siren, Map, Clock, History, LayoutGrid, ScanLine } from 'lucide-react';

export default function BottomNav({
  activePage,
  onSelectPage,
  selectedLang = 'english',
  onOpenGuide,
  onCloseGuide
}) {
  const holdTimerRef = useRef(null);
  const didLongPressRef = useRef(false);

  const startHold = (id) => {
    didLongPressRef.current = false;
    if (!onOpenGuide) return;
    clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      didLongPressRef.current = true;
      onOpenGuide(id);
    }, 350);
  };

  const endHold = () => {
    clearTimeout(holdTimerRef.current);
    if (didLongPressRef.current) {
      onCloseGuide?.();
      setTimeout(() => {
        didLongPressRef.current = false;
      }, 60);
    }
  };
  const isOdia = selectedLang === 'odia';
  const isHindi = selectedLang === 'hindi';

  const tabs = [
    {
      id: 'overview',
      icon: Siren,
      label: isOdia ? 'ସତର୍କତା' : isHindi ? 'अलर्ट' : 'Alert'
    },
    {
      id: 'radar',
      icon: Map,
      label: isOdia ? 'ରାଡାର୍' : isHindi ? 'रडार' : 'Radar'
    },
    {
      id: 'forecast',
      icon: Clock,
      label: isOdia ? 'ପୂର୍ବାନୁମାନ' : isHindi ? 'मौसम' : 'Forecast'
    },
    {
      id: 'archive',
      icon: History,
      label: isOdia ? 'ଅଭିଲେଖ' : isHindi ? 'पुरालेख' : 'Archive'
    },
    {
      id: 'more',
      icon: LayoutGrid,
      label: isOdia ? 'ଅଧିକ' : isHindi ? 'अधिक' : 'More'
    }
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/80 px-1.5 py-1.5 shadow-2xl safe-area-pb">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onTouchStart={() => startHold(tab.id)}
              onTouchEnd={endHold}
              onTouchCancel={endHold}
              onContextMenu={(e) => e.preventDefault()}
              onClick={() => {
                if (didLongPressRef.current) {
                  didLongPressRef.current = false;
                  return;
                }
                onSelectPage(tab.id);
              }}
              className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all select-none ${
                isActive
                  ? 'text-sky-400 font-bold bg-sky-950/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive && tab.id === 'overview' ? 'animate-pulse text-sky-400' : ''}`} />
              <span className="text-[10px] mt-0.5">{tab.label}</span>
            </button>
          );
        })}
        <a
          href="/deepr/"
          onTouchStart={() => startHold('deepr')}
          onTouchEnd={endHold}
          onTouchCancel={endHold}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => {
            if (didLongPressRef.current) {
              e.preventDefault();
              didLongPressRef.current = false;
            }
          }}
          className="flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all text-sky-300 hover:text-sky-200 hover:bg-sky-950/40 select-none"
          title="Hold to view guide, tap to open Deepr"
        >
          <ScanLine className="w-5 h-5 text-sky-400" />
          <span className="text-[10px] mt-0.5 font-semibold">Deepr</span>
        </a>
      </div>
    </nav>
  );
}
