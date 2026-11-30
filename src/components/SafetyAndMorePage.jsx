import React from 'react';
import { PhoneCall, ShieldAlert, Calendar, Tv, Crown, ArrowRight, Compass, CheckCircle2 } from 'lucide-react';
import PwaInstallPrompt from './PwaInstallPrompt';

export default function SafetyAndMorePage({
  selectedLang = 'english',
  t,
  onOpenEmergency,
  onOpenSafety,
  onOpenTravelPlanner,
  onOpenLiveTv,
  onOpenPro
}) {
  const isOdia = selectedLang === 'odia';
  const isHindi = selectedLang === 'hindi';

  const quickTools = [
    {
      id: 'helplines',
      title: isOdia ? 'ଜରୁରୀକାଳୀନ ହେଲ୍ପଲାଇନ୍' : isHindi ? 'आपातकालीन हेल्पलाइन' : 'Emergency Helplines',
      desc: isOdia
        ? 'NDRF, ODRAF, ଜିଲ୍ଲା ନିୟନ୍ତ୍ରଣ କକ୍ଷ ଓ ୧୧୨ SOS ନମ୍ବର'
        : isHindi
        ? 'NDRF, SDRF, जिला नियंत्रण कक्ष व 112 SOS नंबर'
        : '112 SOS, NDRF, State Disaster Control Rooms & Coastal Helpline Numbers',
      icon: PhoneCall,
      color: 'from-red-950/60 to-slate-900 border-red-800/60 hover:border-red-500/70',
      iconColor: 'text-red-400 bg-red-500/15 border-red-500/30',
      actionLabel: isOdia ? 'ନମ୍ବର ଦେଖନ୍ତୁ' : isHindi ? 'नंबर देखें' : 'View Helplines',
      onClick: onOpenEmergency
    },
    {
      id: 'safety',
      title: isOdia ? 'ସୁରକ୍ଷା ଓ ପ୍ରସ୍ତୁତି ଗାଇଡ୍' : isHindi ? 'सुरक्षा एवं तैयारी गाइड' : 'Safety & Preparedness',
      desc: isOdia
        ? 'ବାତ୍ୟା, ବଜ୍ରପାତ, ଘନ କୁହୁଡ଼ି ଓ ବନ୍ୟା ପୂର୍ବରୁ ଏବଂ ପରେ କଣ କରିବେ'
        : isHindi
        ? 'चक्रवात, बिजली, घने कोहरे व बाढ़ से पहले और बाद के सुरक्षा कदम'
        : 'Step-by-step checklists before, during, and after cyclones, squalls & cold waves',
      icon: ShieldAlert,
      color: 'from-amber-950/50 to-slate-900 border-amber-800/60 hover:border-amber-500/70',
      iconColor: 'text-amber-400 bg-amber-500/15 border-amber-500/30',
      actionLabel: isOdia ? 'ଗାଇଡ୍ ଖୋଲନ୍ତୁ' : isHindi ? 'गाइड खोलें' : 'Open Checklist',
      onClick: onOpenSafety
    },
    {
      id: 'planner',
      title: isOdia ? 'ଯାତ୍ରା ଓ ମଣ୍ଡି ଯୋଜନା' : isHindi ? 'यात्रा व मंडी प्लानर' : 'Plan Visit & Mandi Outlook',
      desc: isOdia
        ? 'ଆଗାମୀ ୭-୧୬ ଦିନର ପାଣିପାଗ, ବର୍ଷା ଓ ଶୀତ ପୋଷାକ ପରାମର୍ଶ'
        : isHindi
        ? 'अगले 7–16 दिनों का मौसम, बारिश व यात्रा सुरक्षा सलाह'
        : '16-day travel safety, mandi transit outlook & winter attire recommendations',
      icon: Calendar,
      color: 'from-sky-950/50 to-slate-900 border-sky-800/60 hover:border-sky-500/70',
      iconColor: 'text-sky-400 bg-sky-500/15 border-sky-500/30',
      actionLabel: isOdia ? 'ଯୋଜନା କରନ୍ତୁ' : isHindi ? 'प्लान करें' : 'Open Planner',
      onClick: onOpenTravelPlanner
    },
    {
      id: 'livetv',
      title: isOdia ? 'ଲାଇଭ୍ ଟିଭି ଓ ବୁଲେଟିନ୍' : isHindi ? 'लाइव टीवी व समाचार' : 'Live Regional News TV',
      desc: isOdia
        ? 'ଆଞ୍ଚଳିକ ଓ ଜାତୀୟ ପାଣିପାଗ ନ୍ୟୁଜ୍ ସିଧାସଳଖ ଦେଖନ୍ତୁ'
        : isHindi
        ? 'क्षेत्रीय एवं राष्ट्रीय मौसम समाचार लाइव देखें'
        : 'Watch live regional & national disaster/weather news broadcasts',
      icon: Tv,
      color: 'from-rose-950/50 to-slate-900 border-rose-800/60 hover:border-rose-500/70',
      iconColor: 'text-rose-400 bg-rose-500/15 border-rose-500/30',
      actionLabel: isOdia ? 'ଲାଇଭ୍ ଦେଖନ୍ତୁ' : isHindi ? 'लाइव देखें' : 'Watch Live TV',
      onClick: onOpenLiveTv
    }
  ];

  return (
    <div className="space-y-4">
      {/* Page Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm sm:text-base font-extrabold text-white flex items-center gap-2">
            <Compass className="w-4 h-4 text-sky-400" />
            <span>
              {isOdia ? 'ସୁରକ୍ଷା, ଯୋଜନା ଓ ପ୍ରୋ ସେବା' : isHindi ? 'सुरक्षा, योजना व प्रो सेवाएं' : 'Safety Tools, Travel Planner & Pro'}
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            {isOdia
              ? 'ଜରୁରୀକାଳୀନ ନମ୍ବର, ସୁରକ୍ଷା ନିୟମ, ଯାତ୍ରା ଯୋଜନା ଓ ଅଫଲାଇନ୍ ଆପ୍ ସେଟିଂସ୍।'
              : isHindi
              ? 'आपातकालीन नंबर, सुरक्षा निर्देश, यात्रा योजना और ऑफलाइन ऐप सेटिंग्स।'
              : 'Quick access to emergency helplines, field safety checklists, 16-day visit planner, and offline PWA install.'}
          </p>
        </div>
      </div>

      {/* 2x2 Action Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {quickTools.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={tool.onClick}
              className={`text-left bg-gradient-to-br ${tool.color} border rounded-2xl p-4 transition-all shadow-lg hover:shadow-xl active:scale-[0.99] cursor-pointer flex flex-col justify-between gap-3`}
            >
              <div className="flex items-start gap-3">
                <div className={`p-2.5 rounded-xl border flex-shrink-0 ${tool.iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white">{tool.title}</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">{tool.desc}</p>
                </div>
              </div>
              <div className="flex items-center justify-end text-xs font-bold text-sky-300 gap-1">
                <span>{tool.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Install PWA Prompt for Mobile Home Screen */}
      <PwaInstallPrompt selectedLang={selectedLang} />

      {/* ToofanSathi Pro • Commercial & Enterprise Advisory Card */}
      <section className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-amber-950/30 border border-amber-500/40 rounded-2xl p-4 sm:p-5 shadow-xl relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-black text-[10px] uppercase tracking-wider shadow-sm">
                <Crown className="w-3 h-3 fill-slate-950" />
                ToofanSathi Pro
              </span>
              <span className="text-[11px] font-bold text-amber-400">
                {isOdia ? 'ବାଣିଜ୍ୟିକ ଓ ଏଣ୍ଟରପ୍ରାଇଜ୍ ସଂସ୍କରଣ' : 'Commercial & Enterprise Edition'}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              {t.proTitle}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.proSubtitle}
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-amber-300/90 flex-wrap">
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> {isOdia ? 'ବାଧ୍ୟତାମୂଳକ KYC ଭେରିଫାଏଡ୍ ଲଗଇନ୍' : 'Mandatory KYC Verified Login'}</span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> {isOdia ? 'ଇମେଲ୍ OTP ସୁରକ୍ଷା' : 'Email OTP Security'}</span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> {isOdia ? '୧୫-ଦିନର ବର୍ଦ୍ଧିତ ପୂର୍ବାନୁମାନ' : '15-Day Extended Horizon'}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-2 w-full md:w-auto flex-shrink-0">
            <button
              type="button"
              onClick={onOpenPro}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition-all cursor-pointer group"
            >
              <span>{isOdia ? 'ଖୁବ୍ ଶୀଘ୍ର ଆସୁଛି ... ତୁଫାନ ସାଥୀ ପ୍ରୋ' : 'Coming Soon ... ToofanSathi Pro'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <span className="text-[10px] text-slate-400 text-center md:text-right font-medium">
              {isOdia ? 'ପ୍ରାଥମିକ ୱେଟିଂ ଲିଷ୍ଟ୍ ଚାଲୁଅଛି' : 'Enterprise Pilot Active • Priority Beta Waitlist'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
