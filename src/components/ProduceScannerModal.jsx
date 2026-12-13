import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  X,
  Camera,
  Upload,
  Sprout,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Thermometer,
  Droplets,
  Volume2,
  Square,
  History,
  Trash2,
  BookmarkPlus,
  RotateCcw,
  Languages,
  ScanLine,
  RefreshCw,
  ChevronDown,
  Check
} from 'lucide-react';
import {
  SCANNER_LANGUAGES,
  PRODUCE_CATEGORIES,
  STORAGE_CONDITIONS,
  analyzeImagePixels,
  captureVideoFrameDataUrl,
  createThumbnailDataUrl,
  evaluateProduceStatus,
  loadDecayLog,
  saveDecayLogEntry,
  deleteDecayLogEntry,
  clearDecayLog
} from '../services/produceScannerEngine';
import { speechService } from '../services/speechService';

const UI_COPY = {
  english: {
    title: 'Vegetable Basket Freshness & Decay Scanner',
    subtitle: 'Offline camera check • Shelf-life window & decay guidance for farmers',
    weatherLabel: 'Local Weather Factor:',
    scanBtn: 'Live Basket Scan',
    uploadBtn: 'Upload / Photo',
    lockScanBtn: 'Lock & Save Report',
    stopScanBtn: 'Stop Scan',
    scanningHint: 'Hold produce inside the green frame — scanning live...',
    tip: 'Tip: Point the live scanner box directly at the vegetables in daylight (avoid dark background around the edges).',
    produceLabel: 'Produce / Basket Type',
    storageLabel: 'Storage Condition',
    analyzing: 'Analyzing produce freshness & decay...',
    windowLabel: 'Recommended Use / Sell Window',
    freshPigment: 'Fresh Pigment',
    darkBruised: 'Dark / Bruised',
    yellowWilt: 'Yellow / Wilt',
    moldRisk: 'Mold / Pale Risk',
    instructionsTitle: 'Farmer Action Instructions',
    listen: 'Listen',
    stop: 'Stop',
    basketPlaceholder: 'Basket label (e.g., Morning Tomato Crate)...',
    saveLog: 'Save to Decay Log',
    saved: 'Saved!',
    logTitle: 'Decay Observation Log',
    clear: 'Clear',
    freshStatus: 'Fresh & Healthy',
    useSoonStatus: 'Use or Sell Soon',
    decayStatus: 'Early Decay — Sort Now',
    spoiledStatus: 'High Decay — Sort Immediately'
  },
  hindi: {
    title: 'सब्ज़ी टोकरी स्कैनर (ताज़गी व सड़न जांच)',
    subtitle: 'ऑफलाइन कैमरा जांच • किसानों के लिए उपयोग व मंडी बिक्री सलाह',
    weatherLabel: 'स्थानीय मौसम प्रभाव:',
    scanBtn: 'लाइव टोकरी स्कैन',
    uploadBtn: 'फोटो चुनें',
    lockScanBtn: 'स्कैन लॉक करें व रिपोर्ट देखें',
    stopScanBtn: 'बंद करें',
    scanningHint: 'सब्ज़ी को हरे बॉक्स के अंदर रखें — लाइव स्कैन जारी है...',
    tip: 'सुझाव: लाइव स्कैनर बॉक्स को सीधे सब्ज़ियों पर रखें ताकि आसपास का अंधेरा बैकग्राउंड न आए।',
    produceLabel: 'सब्ज़ी का प्रकार चुनें',
    storageLabel: 'भंडारण की स्थिति',
    analyzing: 'फोटो की जांच की जा रही है...',
    windowLabel: 'उपयोग / बिक्री अवधि',
    freshPigment: 'ताज़ा रंग',
    darkBruised: 'काले धब्बे / चोट',
    yellowWilt: 'पीलापन / मुरझाना',
    moldRisk: 'फफूंद / नमी',
    instructionsTitle: 'किसान के लिए निर्देश',
    listen: 'सुनें',
    stop: 'रोकें',
    basketPlaceholder: 'टोकरी का नाम (जैसे: सुबह की टमाटर टोकरी)...',
    saveLog: 'लॉग में सेव करें',
    saved: 'सेव हो गया!',
    logTitle: 'सड़न निगरानी लॉग',
    clear: 'साफ करें',
    freshStatus: 'ताज़ा और अच्छी स्थिति',
    useSoonStatus: 'जल्द उपयोग / बिक्री करें',
    decayStatus: 'सड़न की शुरुआत — छंटाई करें',
    spoiledStatus: 'खराब स्थिति — तुरंत अलग करें'
  },
  odia: {
    title: 'ପରିବା ଟୋକେଇ ସ୍କାନର୍ (ତାଜାପଣ ଓ ପଚିବା ଯାଞ୍ଚ)',
    subtitle: 'ଅଫଲାଇନ୍ କ୍ୟାମେରା ଯାଞ୍ଚ • ଚାଷୀଙ୍କ ପାଇଁ ବ୍ୟବହାର ଓ ବିକ୍ରୟ ସମୟ ସୂଚନା',
    weatherLabel: 'ସ୍ଥାନୀୟ ପାଣିପାଗ ପ୍ରଭାବ:',
    scanBtn: 'ଲାଇଭ୍ ଟୋକେଇ ସ୍କାନ୍',
    uploadBtn: 'ଫଟୋ ଅପଲୋଡ୍',
    lockScanBtn: 'ସ୍କାନ୍ ଲକ୍ କରି ରିପୋର୍ଟ ଦେଖନ୍ତୁ',
    stopScanBtn: 'ବନ୍ଦ କରନ୍ତୁ',
    scanningHint: 'ପରିବାକୁ ସବୁଜ ବକ୍ସ ଭିତରେ ରଖନ୍ତୁ — ଲାଇଭ୍ ସ୍କାନ୍ ଚାଲିଛି...',
    tip: 'ଟିପ୍ସ: ଲାଇଭ୍ ସ୍କାନର୍ ବକ୍ସକୁ ସିଧାସଳଖ ପରିବା ଉପରେ ରଖନ୍ତୁ।',
    produceLabel: 'ପରିବା ପ୍ରକାର ବାଛନ୍ତୁ',
    storageLabel: 'ରଖିବାର ଅବସ୍ଥା',
    analyzing: 'ଫଟୋ ବିଶ୍ଳେଷଣ ଚାଲିଛି...',
    windowLabel: 'ବ୍ୟବହାର / ବିକ୍ରୟ ସମୟସୀମା',
    freshPigment: 'ସତେଜ ରଙ୍ଗ',
    darkBruised: 'କଳା ଦାଗ / କ୍ଷତ',
    yellowWilt: 'ହଳଦିଆ / ଶୁଖିଲା',
    moldRisk: 'ଫିମ୍ପି / ଆର୍ଦ୍ରତା',
    instructionsTitle: 'ଚାଷୀଙ୍କ ପାଇଁ ପରାମର୍ଶ',
    listen: 'ଶୁଣନ୍ତୁ',
    stop: 'ବନ୍ଦ କରନ୍ତୁ',
    basketPlaceholder: 'ଟୋକେଇ ନାମ (ଉଦା: ସକାଳ ଟମାଟୋ ଟୋକେଇ)...',
    saveLog: 'ଲଗ୍‌ରେ ସେଭ୍ କରନ୍ତୁ',
    saved: 'ସେଭ୍ ହେଲା!',
    logTitle: 'ପଚିବା ପର୍ଯ୍ୟବେକ୍ଷଣ ଇତିହାସ',
    clear: 'ସଫା କରନ୍ତୁ',
    freshStatus: 'ସତେଜ ଓ ଭଲ ଅବସ୍ଥା',
    useSoonStatus: 'ଶୀଘ୍ର ବ୍ୟବହାର / ବିକ୍ରୟ କରନ୍ତୁ',
    decayStatus: 'ପଚିବା ଆରମ୍ଭ ହୋଇଛି — ବାଛନ୍ତୁ',
    spoiledStatus: 'ନଷ୍ଟ ହେବା ଅବସ୍ଥା — ତୁରନ୍ତ ଅଲଗା କରନ୍ତୁ'
  },
  bengali: {
    title: 'সবজির ঝুড়ি স্ক্যানার (সতেজতা ও পচন পরীক্ষা)',
    subtitle: 'অফলাইন ক্যামেরা পরীক্ষা • কৃষকদের জন্য ব্যবহার ও বিক্রির সময় নির্দেশিকা',
    weatherLabel: 'স্থানীয় আবহাওয়ার প্রভাব:',
    scanBtn: 'ক্যামেরায় ছবি তুলুন',
    uploadBtn: 'গ্যালারি থেকে আপলোড',
    tip: 'টিপস: দিনের আলোতে ঝুড়ির উপরের সবজি একটু ছড়িয়ে ছবি তুলুন যাতে দাগ বা পচন স্পষ্ট দেখা যায়।',
    produceLabel: 'সবজির ধরন বাছুন',
    storageLabel: 'সংরক্ষণের অবস্থা',
    analyzing: 'ছবি বিশ্লেষণ করা হচ্ছে...',
    windowLabel: 'ব্যবহার / বিক্রির সময়সীমা',
    freshPigment: 'সতেজ রঙ',
    darkBruised: 'কালো দাগ / ক্ষত',
    yellowWilt: 'হলুদ ভাব / শুকনো',
    moldRisk: 'ছত্রাক / আর্দ্রতা',
    instructionsTitle: 'কৃষকদের জন্য নির্দেশিকা',
    listen: 'শুনুন',
    stop: 'থামুন',
    basketPlaceholder: 'ঝুড়ির নাম (যেমন: সকালের টমেটো ঝুড়ি)...',
    saveLog: 'লগে সেভ করুন',
    saved: 'সেভ হয়েছে!',
    logTitle: 'পচন পর্যবেক্ষণ লগ',
    clear: 'মুছুন',
    freshStatus: 'সতেজ ও ভালো অবস্থা',
    useSoonStatus: 'শীঘ্রই ব্যবহার বা বিক্রি করুন',
    decayStatus: 'পচন শুরু হয়েছে — বাছাই করুন',
    spoiledStatus: 'বেশি পচন — অবিলম্বে আলাদা করুন'
  },
  telugu: {
    title: 'కూరగాయల బుట్ట స్కానర్ (తాజాదనం & కుళ్ళు తనిఖీ)',
    subtitle: 'ఆఫ్‌లైన్ కెమెరా తనిఖీ • రైతుల కోసం వాడకం & మార్కెట్ సలహా',
    weatherLabel: 'స్థానిక వాతావరణ ప్రభావం:',
    scanBtn: 'కెమెరాతో ఫోటో తీయండి',
    uploadBtn: 'గ్యాలరీ నుండి ఎంచుకోండి',
    tip: 'సూచన: పగటి వెలుతురులో బుట్ట పైభాగాన్ని కొద్దిగా విస్తరించి ఫోటో తీయండి.',
    produceLabel: 'కూరగాయల రకం',
    storageLabel: 'నిల్వ స్థితి',
    analyzing: 'ఫోటోను విశ్లేషిస్తోంది...',
    windowLabel: 'వాడకం / అమ్మకం గడువు',
    freshPigment: 'తాజా రంగు',
    darkBruised: 'నల్ల మచ్చలు / దెబ్బలు',
    yellowWilt: 'పసుపు / వాడిపోవడం',
    moldRisk: 'బూజు / తేమ ప్రమాదం',
    instructionsTitle: 'రైతులకు సూచనలు',
    listen: 'వినండి',
    stop: 'ఆపండి',
    basketPlaceholder: 'బుట్ట పేరు (ఉదా: ఉదయం టమోటా బుట్ట)...',
    saveLog: 'లాగ్‌లో సేవ్ చేయండి',
    saved: 'సేవ్ అయింది!',
    logTitle: 'కుళ్ళు పరిశీలన లాగ్',
    clear: 'క్లియర్',
    freshStatus: 'తాజాగా & ఆరోగ్యంగా ఉంది',
    useSoonStatus: 'త్వరలో వాడండి / అమ్మండి',
    decayStatus: 'కుళ్ళు ప్రారంభం — వేరు చేయండి',
    spoiledStatus: 'ఎక్కువ కుళ్ళు — వెంటనే వేరు చేయండి'
  },
  tamil: {
    title: 'காய்கறி கூடை ஸ்கேனர் (புத்துணர்ச்சி & அழுகல் சோதனை)',
    subtitle: 'ஆஃப்லைன் கேமரா சோதனை • விவசாயிகளுக்கான பயன்பாடு & விற்பனை வழிகாட்டி',
    weatherLabel: 'உள்ளூர் வானிலை தாக்கம்:',
    scanBtn: 'கேமராவில் படம் எடுக்கவும்',
    uploadBtn: 'கேலரியில் இருந்து பதிவேற்றவும்',
    tip: 'குறிப்பு: பகல் வெளிச்சத்தில் கூடையின் மேல் அடுக்கைச் சற்று விரித்துப் படம் எடுக்கவும்.',
    produceLabel: 'காய்கறி வகை',
    storageLabel: 'சேமிப்பு நிலை',
    analyzing: 'படத்தை ஆய்வு செய்கிறது...',
    windowLabel: 'பயன்படுத்த / விற்க கால அளவு',
    freshPigment: 'புதிய நிறம்',
    darkBruised: 'கருப்பு / நசுங்கியது',
    yellowWilt: 'மஞ்சள் / வாடல்',
    moldRisk: 'பூஞ்சை / ஈரப்பதம்',
    instructionsTitle: 'விவசாயிகளுக்கான அறிவுரைகள்',
    listen: 'கேட்கவும்',
    stop: 'நிறுத்து',
    basketPlaceholder: 'கூடை பெயர் (எ.கா: காலை தக்காளி கூடை)...',
    saveLog: 'பதிவில் சேமி',
    saved: 'சேமிக்கப்பட்டது!',
    logTitle: 'அழுகல் கண்காணிப்பு பதிவு',
    clear: 'அழி',
    freshStatus: 'புதிய & நல்ல நிலை',
    useSoonStatus: 'விரைவில் பயன்படுத்தவும் / விற்கவும்',
    decayStatus: 'ஆரம்ப அழுகல் — பிரிக்கவும்',
    spoiledStatus: 'அதிக அழுகல் — உடனே பிரிக்கவும்'
  },
  marathi: {
    title: 'भाजी टोपली स्कॅनर (ताजेपणा व सडणे तपासणी)',
    subtitle: 'ऑफलाइन कॅमेरा तपासणी • शेतकऱ्यांसाठी वापर व विक्री कालावधी मार्गदर्शन',
    weatherLabel: 'स्थानिक हवामान प्रभाव:',
    scanBtn: 'कॅमेऱ्याने फोटो घ्या',
    uploadBtn: 'गॅलरीतून निवडा',
    tip: 'टीप: दिवसाच्या प्रकाशात टोपलीतील वरच्या भाज्या थोड्या पसरवून फोटो घ्या.',
    produceLabel: 'भाजीचा प्रकार निवडा',
    storageLabel: 'साठवणुकीची स्थिती',
    analyzing: 'फोटोची तपासणी सुरू आहे...',
    windowLabel: 'वापर / विक्री कालावधी',
    freshPigment: 'ताजा रंग',
    darkBruised: 'काळे डाग / मार',
    yellowWilt: 'पिवळेपणा / कोमेजणे',
    moldRisk: 'बुरशी / ओलावा',
    instructionsTitle: 'शेतकऱ्यांसाठी सूचना',
    listen: 'ऐका',
    stop: 'थांबा',
    basketPlaceholder: 'टोपलीचे नाव (उदा: सकाळची टोमॅटो टोपली)...',
    saveLog: 'लॉगमध्ये सेव्ह करा',
    saved: 'सेव्ह झाले!',
    logTitle: 'सडणे निरीक्षण लॉग',
    clear: 'साफ करा',
    freshStatus: 'ताजी आणि चांगली स्थिती',
    useSoonStatus: 'लवकर वापरा किंवा विका',
    decayStatus: 'सडण्याची सुरुवात — निवड करा',
    spoiledStatus: 'जास्त खराब — तात्काळ वेगळे करा'
  },
  gujarati: {
    title: 'શાકભાજી ટોપલી સ્કેનર (તાજગી અને સડો તપાસ)',
    subtitle: 'ઓફલાઇન કેમેરા તપાસ • ખેડૂતો માટે વપરાશ અને વેચાણ સમય માર્ગદર્શન',
    weatherLabel: 'સ્થાનિક હવામાન અસર:',
    scanBtn: 'કેમેરાથી ફોટો લો',
    uploadBtn: 'ગેલેરીમાંથી પસંદ કરો',
    tip: 'ટિપ: દિવસના અજવાળામાં ટોપલીના ઉપરના શાકભાજી થોડા ફેલાવીને ફોટો લો.',
    produceLabel: 'શાકભાજીનો પ્રકાર',
    storageLabel: 'સંગ્રહની સ્થિતિ',
    analyzing: 'ફોટોની તપાસ થઈ રહી છે...',
    windowLabel: 'ઉપયોગ / વેચાણ સમયમર્યાદા',
    freshPigment: 'તાજો રંગ',
    darkBruised: 'કાળા ડાઘ / ઈજા',
    yellowWilt: 'પીળાશ / કરમાવું',
    moldRisk: 'ફૂગ / ભેજ',
    instructionsTitle: 'ખેડૂતો માટે સૂચનાઓ',
    listen: 'સાંભળો',
    stop: 'રોકો',
    basketPlaceholder: 'ટોપલીનું નામ (દા.ત. સવારની ટામેટા ટોપલી)...',
    saveLog: 'લોગમાં સેવ કરો',
    saved: 'સેવ થયું!',
    logTitle: 'સડો નિરીક્ષણ લોગ',
    clear: 'સાફ કરો',
    freshStatus: 'તાજું અને સારી સ્થિતિ',
    useSoonStatus: 'જલ્દી વાપરો અથવા વેચો',
    decayStatus: 'શરૂઆતનો સડો — અલગ કરો',
    spoiledStatus: 'વધુ સડો — તરત જ અલગ કરો'
  },
  kannada: {
    title: 'ತರಕಾರಿ ಬುಟ್ಟಿ ಸ್ಕ್ಯಾನರ್ (ತಾಜಾತನ ಮತ್ತು ಕೊಳೆತ ಪರೀಕ್ಷೆ)',
    subtitle: 'ಆಫ್‌ಲೈನ್ ಕ್ಯಾಮೆರಾ ಪರೀಕ್ಷೆ • ರೈತರಿಗೆ ಬಳಕೆ ಮತ್ತು ಮಾರಾಟ ಅವಧಿ ಮಾರ್ಗದರ್ಶನ',
    weatherLabel: 'ಸ್ಥಳೀಯ ಹವಾಮಾನ ಪ್ರಭಾವ:',
    scanBtn: 'ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆಯಿರಿ',
    uploadBtn: 'ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ',
    tip: 'ಸಲಹೆ: ಹಗಲಿನ ಬೆಳಕಿನಲ್ಲಿ ಬುಟ್ಟಿಯ ಮೇಲ್ಭಾಗವನ್ನು ಸ್ವಲ್ಪ ಹರಡಿ ಫೋಟೋ ತೆಗೆಯಿರಿ.',
    produceLabel: 'ತರಕಾರಿ ವಿಧ',
    storageLabel: 'ಸಂಗ್ರಹಣೆ ಸ್ಥಿತಿ',
    analyzing: 'ಫೋಟೋವನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...',
    windowLabel: 'ಬಳಕೆ / ಮಾರಾಟ ಅವಧಿ',
    freshPigment: 'ತಾಜಾ ಬಣ್ಣ',
    darkBruised: 'ಕಪ್ಪು ಕಲೆ / ಗಾಯ',
    yellowWilt: 'ಹಳದಿ / ಬಾಡುವಿಕೆ',
    moldRisk: 'ಬೂಷ್ಟು / ತೇವಾಂಶ',
    instructionsTitle: 'ರೈತರಿಗೆ ಸೂಚನೆಗಳು',
    listen: 'ಕೇಳಿ',
    stop: 'ನಿಲ್ಲಿಸಿ',
    basketPlaceholder: 'ಬುಟ್ಟಿ ಹೆಸರು (ಉದಾ: ಬೆಳಗಿನ ಟೊಮೆಟೊ ಬುಟ್ಟಿ)...',
    saveLog: 'ಲಾಗ್‌ನಲ್ಲಿ ಉಳಿಸಿ',
    saved: 'ಉಳಿಸಲಾಗಿದೆ!',
    logTitle: 'ಕೊಳೆತ ವೀಕ್ಷಣೆ ಲಾಗ್',
    clear: 'ಅಳಿಸಿ',
    freshStatus: 'ತಾಜಾ ಮತ್ತು ಉತ್ತಮ ಸ್ಥಿತಿ',
    useSoonStatus: 'ಬೇಗ ಬಳಸಿ ಅಥವಾ ಮಾರಾಟ ಮಾಡಿ',
    decayStatus: 'ಆರಂಭಿಕ ಕೊಳೆತ — ಬೇರ್ಪಡಿಸಿ',
    spoiledStatus: 'ಹೆಚ್ಚು ಕೊಳೆತ — ತಕ್ಷಣ ಬೇರ್ಪಡಿಸಿ'
  },
  malayalam: {
    title: 'പച്ചക്കറി കൊട്ട സ്കാനർ (പുതുമയും ചീയലും പരിശോധന)',
    subtitle: 'ഓഫ്‌ലൈൻ ക്യാമറ പരിശോധന • കർഷകർക്കുള്ള ഉപയോഗ & വിൽപ്പന സമയ നിർദ്ദേശം',
    weatherLabel: 'പ്രാദേശിക കാലാവസ്ഥാ സ്വാധീനം:',
    scanBtn: 'ക്യാമറയിൽ ഫോട്ടോ എടുക്കുക',
    uploadBtn: 'ഗാലറിയിൽ നിന്ന് അപ്‌ലോഡ് ചെയ്യുക',
    tip: 'സൂചന: പകൽ വെളിച്ചത്തിൽ കൊട്ടയുടെ മുകൾഭാഗം അല്പം വിരിച്ച് ഫോട്ടോ എടുക്കുക.',
    produceLabel: 'പച്ചക്കറി ഇനം',
    storageLabel: 'സംഭരണ രീതി',
    analyzing: 'ഫോട്ടോ പരിശോധിക്കുന്നു...',
    windowLabel: 'ഉപയോഗ / വിൽപ്പന സമയം',
    freshPigment: 'പുതിയ നിറം',
    darkBruised: 'കറുത്ത പാടുകൾ / ചതവ്',
    yellowWilt: 'മഞ്ഞനിറം / വാട്ടം',
    moldRisk: 'പൂപ്പൽ / ഈർപ്പം',
    instructionsTitle: 'കർഷകർക്കുള്ള നിർദ്ദേശങ്ങൾ',
    listen: 'കേൾക്കുക',
    stop: 'നിർത്തുക',
    basketPlaceholder: 'കൊട്ടയുടെ പേര് (ഉദാ: രാവിലത്തെ തക്കാളി കൊട്ട)...',
    saveLog: 'ലോഗിൽ സേവ് ചെയ്യുക',
    saved: 'സേവ് ചെയ്തു!',
    logTitle: 'ചീയൽ നിരീക്ഷണ ലോഗ്',
    clear: 'മായ്ക്കുക',
    freshStatus: 'ഫ്രഷും നല്ല നിലയിലും',
    useSoonStatus: 'വേഗം ഉപയോഗിക്കുക / വിൽക്കുക',
    decayStatus: 'ചീയൽ തുടങ്ങുന്നു — തരംതിരിക്കുക',
    spoiledStatus: 'കൂടുതൽ കേടുപാട് — ഉടൻ മാറ്റുക'
  }
};

export default function ProduceScannerModal({
  isOpen,
  onClose,
  selectedLang = 'english',
  weatherData = null,
  districtName = ''
}) {
  const [scannerLang, setScannerLang] = useState(selectedLang);
  const [imageUrl, setImageUrl] = useState('');
  const [metrics, setMetrics] = useState(null);
  const [categoryId, setCategoryId] = useState('mixed');
  const [storageId, setStorageId] = useState('open_basket');
  const [basketLabel, setBasketLabel] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [scanError, setScanError] = useState('');
  const [decayLog, setDecayLog] = useState(() => loadDecayLog());
  const [showHistory, setShowHistory] = useState(false);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLiveScanning, setIsLiveScanning] = useState(false);
  const [facingMode, setFacingMode] = useState('environment');

  const galleryInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const scanIntervalRef = useRef(null);

  useEffect(() => {
    setScannerLang(selectedLang);
  }, [selectedLang]);

  const stopLiveScanner = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsLiveScanning(false);
  };

  const startLiveScanner = async (requestedFacing = facingMode) => {
    setScanError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      galleryInputRef.current?.click();
      return;
    }
    stopLiveScanner();
    setImageUrl('');
    setMetrics(null);
    setSavedToast(false);
    setIsLiveScanning(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: requestedFacing },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      scanIntervalRef.current = setInterval(() => {
        if (videoRef.current && videoRef.current.readyState >= 2) {
          try {
            const liveMetrics = analyzeImagePixels(videoRef.current, { centerCrop: true });
            setMetrics(liveMetrics);
          } catch {
            // ignore transient frame read errors
          }
        }
      }, 600);
    } catch {
      stopLiveScanner();
      setScanError(
        'Camera permission denied or unavailable. You can still upload or capture a photo using "Upload / Photo".'
      );
    }
  };

  const saveScanToHistory = (analyzedMetrics, thumbUrl, customLabel) => {
    const evalResult = evaluateProduceStatus({
      metrics: analyzedMetrics,
      categoryId,
      storageId,
      tempC,
      humidityPct,
      lang: scannerLang
    });
    const label =
      (customLabel || basketLabel).trim() ||
      (evalResult.category.label[scannerLang] || evalResult.category.label.english);
    const entry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      label,
      categoryId,
      storageId,
      imageDataUrl: thumbUrl,
      metrics: analyzedMetrics,
      score: evalResult.score,
      status: evalResult.status,
      windowText: evalResult.windowText,
      tempC: evalResult.tempC,
      humidityPct: evalResult.humidityPct
    };
    setDecayLog(saveDecayLogEntry(entry));
  };

  const handleLockLiveScan = () => {
    if (!videoRef.current || videoRef.current.readyState < 2) return;
    try {
      const liveMetrics = analyzeImagePixels(videoRef.current, { centerCrop: true });
      const snapshot = captureVideoFrameDataUrl(videoRef.current);
      const thumbUrl = createThumbnailDataUrl(videoRef.current, 320);
      setMetrics(liveMetrics);
      setImageUrl(snapshot);
      saveScanToHistory(liveMetrics, thumbUrl);
    } catch {
      // ignore
    }
    stopLiveScanner();
  };

  const handleFlipCamera = () => {
    const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextFacing);
    if (isLiveScanning) {
      startLiveScanner(nextFacing);
    }
  };

  const tempC = weatherData?.current?.temperature_2m ?? 29;
  const humidityPct = weatherData?.current?.relative_humidity_2m ?? 72;
  const ui = UI_COPY[scannerLang] || UI_COPY.english;

  useEffect(() => {
    if (!isOpen) {
      stopLiveScanner();
      speechService.stop();
      setIsSpeaking(false);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      stopLiveScanner();
      speechService.stop();
    };
  }, []);

  const evaluation = useMemo(() => {
    if (!metrics) return null;
    return evaluateProduceStatus({
      metrics,
      categoryId,
      storageId,
      tempC,
      humidityPct,
      lang: scannerLang
    });
  }, [metrics, categoryId, storageId, tempC, humidityPct, scannerLang]);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanError('');
    setIsAnalyzing(true);
    setSavedToast(false);

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        try {
          const analyzed = analyzeImagePixels(img);
          const thumbUrl = createThumbnailDataUrl(img, 320);
          setImageUrl(dataUrl);
          setMetrics(analyzed);
          saveScanToHistory(analyzed, thumbUrl);
        } catch {
          setScanError('Could not analyze this image. Please try another clear photo.');
        } finally {
          setIsAnalyzing(false);
        }
      };
      img.onerror = () => {
        setIsAnalyzing(false);
        setScanError('Unable to load the selected image.');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const getStatusMeta = (status) => {
    switch (status) {
      case 'FRESH':
        return {
          title: ui.freshStatus,
          badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
          panelClass: 'from-emerald-950/60 to-slate-900 border-emerald-700/60',
          barClass: 'bg-emerald-500',
          Icon: CheckCircle2
        };
      case 'USE_SOON':
        return {
          title: ui.useSoonStatus,
          badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
          panelClass: 'from-amber-950/60 to-slate-900 border-amber-700/60',
          barClass: 'bg-amber-400',
          Icon: Clock
        };
      case 'DECAY_RISK':
        return {
          title: ui.decayStatus,
          badgeClass: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
          panelClass: 'from-orange-950/60 to-slate-900 border-orange-700/60',
          barClass: 'bg-orange-500',
          Icon: AlertTriangle
        };
      default:
        return {
          title: ui.spoiledStatus,
          badgeClass: 'bg-red-500/20 text-red-300 border-red-500/40',
          panelClass: 'from-red-950/60 to-slate-900 border-red-700/60',
          barClass: 'bg-red-500',
          Icon: AlertTriangle
        };
    }
  };

  const handleSaveLog = () => {
    if (!evaluation || !metrics) return;
    saveScanToHistory(metrics, imageUrl, basketLabel);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleToggleSpeak = () => {
    if (!evaluation) return;
    if (isSpeaking) {
      speechService.stop();
      setIsSpeaking(false);
      return;
    }
    const statusLabel = getStatusMeta(evaluation.status).title;
    const script = `${statusLabel}. ${evaluation.windowText}. ${evaluation.instructions.join(' ')}`;
    const started = speechService.speakFullMessage(
      { speech: script },
      scannerLang,
      null,
      () => setIsSpeaking(false)
    );
    if (started) {
      setIsSpeaking(true);
    }
  };

  const statusMeta = evaluation ? getStatusMeta(evaluation.status) : null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3.5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex-shrink-0">
              <Sprout className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-extrabold text-white truncate">
                {ui.title}
              </h2>
              <p className="text-[11px] text-slate-400 truncate">
                {ui.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              title={ui.logTitle}
              className={`relative inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                showHistory
                  ? 'bg-sky-600/30 border-sky-500 text-sky-200'
                  : 'bg-slate-900 border-slate-700 text-slate-200 hover:border-slate-500'
              }`}
            >
              <History className="w-4 h-4 text-sky-400" />
              {decayLog.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full bg-sky-500 text-slate-950 text-[10px] font-black">
                  {decayLog.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close scanner"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 space-y-4">
          {/* Weather + Deepr-style Language Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/60 border border-slate-800 rounded-xl px-3 py-2 text-xs">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-slate-300 font-medium">
                {districtName ? `${districtName} • ` : ''}
                {ui.weatherLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                <Thermometer className="w-3.5 h-3.5" />
                {Math.round(tempC)}°C
              </span>
              <span className="inline-flex items-center gap-1 text-sky-300 font-semibold">
                <Droplets className="w-3.5 h-3.5" />
                {Math.round(humidityPct)}% RH
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowLangPicker(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold text-[11px] transition-colors cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-sky-400" />
              <span>{SCANNER_LANGUAGES.find((l) => l.id === scannerLang)?.label || 'English'}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          {/* Camera / Upload Controls */}
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => (isLiveScanning ? stopLiveScanner() : startLiveScanner())}
              className={`flex items-center justify-center gap-2 py-3 px-3 rounded-xl font-bold text-xs sm:text-sm shadow-lg active:scale-[0.99] transition-all cursor-pointer ${
                isLiveScanning
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-900/30'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-900/30'
              }`}
            >
              <ScanLine className="w-4 h-4" />
              <span>{isLiveScanning ? (ui.stopScanBtn || 'Stop Scan') : ui.scanBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                stopLiveScanner();
                galleryInputRef.current?.click();
              }}
              className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-bold text-xs sm:text-sm active:scale-[0.99] transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4 text-sky-400" />
              <span>{ui.uploadBtn}</span>
            </button>
          </div>

          {/* Live Scanner Viewfinder */}
          {isLiveScanning && (
            <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/70 bg-black shadow-2xl">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-64 sm:h-72 object-cover"
              />

              {/* Target Frame Overlay + Sweeping Laser Line */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="relative w-[68%] h-[68%] border border-emerald-400/40 rounded-xl shadow-[0_0_0_9999px_rgba(2,6,23,0.48)]">
                  {/* Corner Brackets */}
                  <span className="absolute -top-0.5 -left-0.5 w-5 h-5 border-t-4 border-l-4 border-emerald-400 rounded-tl-md" />
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 border-t-4 border-r-4 border-emerald-400 rounded-tr-md" />
                  <span className="absolute -bottom-0.5 -left-0.5 w-5 h-5 border-b-4 border-l-4 border-emerald-400 rounded-bl-md" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 border-b-4 border-r-4 border-emerald-400 rounded-br-md" />
                  {/* Sweeping Laser */}
                  <div className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_10px_#34d399] animate-scan-sweep" />
                </div>
              </div>

              {/* Top Controls */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                <span className="px-2.5 py-1 rounded-full bg-slate-950/80 border border-emerald-500/40 text-[10px] font-bold text-emerald-300 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  {ui.scanningHint || 'Scanning live...'}
                </span>
                <button
                  type="button"
                  onClick={handleFlipCamera}
                  className="p-2 rounded-xl bg-slate-950/80 border border-slate-700 text-slate-200 hover:text-white cursor-pointer"
                  title="Flip Camera"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {/* Live Score HUD + Lock Button */}
              <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 bg-slate-950/85 backdrop-blur-md border border-slate-700/80 rounded-xl px-3 py-2">
                {evaluation && statusMeta ? (
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-extrabold ${statusMeta.badgeClass}`}>
                      <statusMeta.Icon className="w-3 h-3" />
                      {statusMeta.title}
                    </span>
                    <span className="text-sm font-black text-white">{evaluation.score}/100</span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-300 font-semibold">Initializing scanner...</span>
                )}
                <button
                  type="button"
                  onClick={handleLockLiveScan}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex-shrink-0 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{ui.lockScanBtn || 'Lock & Save Report'}</span>
                </button>
              </div>
            </div>
          )}

          <p className="text-[11px] text-slate-400 leading-relaxed">{ui.tip}</p>

          {/* Produce & Storage Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1.5">
                {ui.produceLabel}
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                {PRODUCE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.icon} {cat.label[scannerLang] || cat.label.english}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1.5">
                {ui.storageLabel}
              </label>
              <select
                value={storageId}
                onChange={(e) => setStorageId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
              >
                {STORAGE_CONDITIONS.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.label[scannerLang] || st.label.english}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {isAnalyzing && (
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-center text-xs text-emerald-300 font-semibold animate-pulse">
              {ui.analyzing}
            </div>
          )}

          {scanError && (
            <div className="p-3 rounded-xl bg-red-950/50 border border-red-700/60 text-xs text-red-200">
              {scanError}
            </div>
          )}

          {/* Scan Result Panel */}
          {evaluation && statusMeta && (
            <div className={`bg-gradient-to-br ${statusMeta.panelClass} border rounded-2xl p-4 space-y-3.5`}>
              <div className="flex flex-col sm:flex-row gap-3.5">
                {imageUrl && (
                  <div className="relative w-full sm:w-36 h-36 rounded-xl overflow-hidden border border-slate-700/80 flex-shrink-0 bg-slate-950">
                    <img src={imageUrl} alt="Scanned vegetable basket" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => {
                        setImageUrl('');
                        setMetrics(null);
                      }}
                      className="absolute top-1.5 right-1.5 p-1 rounded-lg bg-slate-950/80 text-slate-200 hover:text-white cursor-pointer"
                      title="Clear photo"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-extrabold ${statusMeta.badgeClass}`}>
                      <statusMeta.Icon className="w-3.5 h-3.5" />
                      {statusMeta.title}
                    </span>
                    <span className="text-lg font-black text-white">
                      {evaluation.score}
                      <span className="text-xs font-semibold text-slate-400">/100</span>
                    </span>
                  </div>

                  {/* Score Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-950/80 overflow-hidden">
                    <div
                      className={`h-full ${statusMeta.barClass} transition-all duration-300`}
                      style={{ width: `${evaluation.score}%` }}
                    />
                  </div>

                  {/* Safe Window */}
                  <div className="flex items-start gap-2 bg-slate-950/50 border border-slate-800/80 rounded-xl px-3 py-2">
                    <Clock className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                        {ui.windowLabel}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-white">{evaluation.windowText}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Visual Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2">
                  <div className="text-slate-400">{ui.freshPigment}</div>
                  <div className="text-sm font-bold text-emerald-300">{metrics.healthyPct}%</div>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2">
                  <div className="text-slate-400">{ui.darkBruised}</div>
                  <div className="text-sm font-bold text-orange-300">{metrics.darkRotPct}%</div>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2">
                  <div className="text-slate-400">{ui.yellowWilt}</div>
                  <div className="text-sm font-bold text-amber-300">{metrics.yellowWiltPct}%</div>
                </div>
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2">
                  <div className="text-slate-400">{ui.moldRisk}</div>
                  <div className="text-sm font-bold text-rose-300">{metrics.moldPct}%</div>
                </div>
              </div>

              {/* Farmer Action Instructions */}
              <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xs font-extrabold text-white uppercase tracking-wide">
                    {ui.instructionsTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={handleToggleSpeak}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 hover:bg-sky-500/25 text-[11px] font-bold cursor-pointer"
                  >
                    {isSpeaking ? <Square className="w-3 h-3" /> : <Volume2 className="w-3.5 h-3.5" />}
                    <span>{isSpeaking ? ui.stop : ui.listen}</span>
                  </button>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-200 list-disc pl-4">
                  {evaluation.instructions.map((tip, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Save to Decay Observation Log */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
                <input
                  type="text"
                  value={basketLabel}
                  onChange={(e) => setBasketLabel(e.target.value)}
                  placeholder={ui.basketPlaceholder}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="button"
                  onClick={handleSaveLog}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs cursor-pointer"
                >
                  <BookmarkPlus className="w-4 h-4" />
                  <span>{savedToast ? ui.saved : ui.saveLog}</span>
                </button>
              </div>
            </div>
          )}

          {/* Saved Photos / Recent Scans History (Deepr-style with per-item delete) */}
          {(showHistory || decayLog.length > 0) && (
            <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-extrabold text-slate-200 flex items-center gap-1.5">
                  <History className="w-4 h-4 text-sky-400" />
                  <span>{ui.logTitle} ({decayLog.length})</span>
                </h3>
                {decayLog.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setDecayLog(clearDecayLog())}
                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{ui.clear}</span>
                  </button>
                )}
              </div>
              {decayLog.length === 0 ? (
                <p className="text-xs text-slate-400">No scanned or uploaded photos saved yet.</p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {decayLog.map((item) => {
                    const meta = getStatusMeta(item.status);
                    const dateStr = new Date(item.timestamp).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    });
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          if (item.imageDataUrl) setImageUrl(item.imageDataUrl);
                          if (item.metrics) setMetrics(item.metrics);
                          if (item.categoryId) setCategoryId(item.categoryId);
                          if (item.storageId) setStorageId(item.storageId);
                          stopLiveScanner();
                          setShowHistory(false);
                        }}
                        className="flex items-center justify-between gap-2.5 bg-slate-900/90 hover:bg-slate-800/90 border border-slate-800 hover:border-slate-700 rounded-xl px-2.5 py-2 text-xs transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {item.imageDataUrl && (
                            <img
                              src={item.imageDataUrl}
                              alt={item.label}
                              className="w-11 h-11 rounded-lg object-cover border border-slate-700 flex-shrink-0 bg-slate-950"
                            />
                          )}
                          <div className="min-w-0">
                            <div className="font-bold text-white truncate">{item.label}</div>
                            <div className="text-[11px] text-slate-400 truncate">
                              {dateStr} • {item.tempC}°C / {item.humidityPct}% RH
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-bold ${meta.badgeClass}`}>
                            {item.score}/100
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDecayLog(deleteDecayLogEntry(item.id));
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-950/40 transition-colors cursor-pointer"
                            title="Delete saved scan"
                            aria-label="Delete saved scan"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Deepr-style Custom Language Picker Modal */}
      {showLangPicker && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowLangPicker(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950/60">
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-sky-400" />
                <strong className="text-sm text-white">Choose Language</strong>
              </div>
              <button
                type="button"
                onClick={() => setShowLangPicker(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-2.5 space-y-1.5 max-h-[65vh] overflow-y-auto">
              {SCANNER_LANGUAGES.map((langOpt) => {
                const isSelected = langOpt.id === scannerLang;
                return (
                  <button
                    key={langOpt.id}
                    type="button"
                    onClick={() => {
                      setScannerLang(langOpt.id);
                      setShowLangPicker(false);
                      if (isSpeaking) {
                        speechService.stop();
                        setIsSpeaking(false);
                      }
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-sky-500/15 border-sky-500 text-sky-200'
                        : 'bg-slate-950/50 border-slate-800 text-slate-200 hover:bg-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <span>{langOpt.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-sky-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
