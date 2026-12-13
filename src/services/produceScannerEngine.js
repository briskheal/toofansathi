// On-device Produce & Vegetable Basket Freshness & Decay Analyzer
// Works 100% offline in the browser for farmers using ToofanSathi PWA.

export const SCANNER_LANGUAGES = [
  { id: 'english', code: 'en', label: 'English' },
  { id: 'hindi', code: 'hi', label: 'हिन्दी (Hindi)' },
  { id: 'odia', code: 'or', label: 'ଓଡ଼ିଆ (Odia)' },
  { id: 'bengali', code: 'bn', label: 'বাংলা (Bengali)' },
  { id: 'telugu', code: 'te', label: 'తెలుగు (Telugu)' },
  { id: 'tamil', code: 'ta', label: 'தமிழ் (Tamil)' },
  { id: 'marathi', code: 'mr', label: 'मराठी (Marathi)' },
  { id: 'gujarati', code: 'gu', label: 'ગુજરાતી (Gujarati)' },
  { id: 'kannada', code: 'kn', label: 'ಕನ್ನಡ (Kannada)' },
  { id: 'malayalam', code: 'ml', label: 'മലയാളം (Malayalam)' }
];

export const PRODUCE_CATEGORIES = [
  {
    id: 'mixed',
    label: {
      english: 'Mixed Vegetable Basket',
      hindi: 'मिक्स सब्जी टोकरी',
      odia: 'ମିଶ୍ରିତ ପନିପରିବା ଟୋକେଇ',
      bengali: 'মিশ্র সবজির ঝুড়ি',
      telugu: 'మిక్స్‌డ్ కూరగాయల బుట్ట',
      tamil: 'கலப்பு காய்கறி கூடை',
      marathi: 'मिक्स भाजी टोपली',
      gujarati: 'મિક્સ શાકભાજીની ટોપલી',
      kannada: 'ಮಿಶ್ರ ತರಕಾರಿ ಬುಟ್ಟಿ',
      malayalam: 'മിക്സഡ് പച്ചക്കറി കൊട്ട'
    },
    baseDays: 2.5,
    humiditySensitivity: 1.25,
    heatSensitivity: 1.2,
    icon: '🧺'
  },
  {
    id: 'tomato',
    label: {
      english: 'Tomato',
      hindi: 'टमाटर',
      odia: 'ଟମାଟୋ',
      bengali: 'টমেটো',
      telugu: 'టమోటా',
      tamil: 'தக்காளி',
      marathi: 'टोमॅटो',
      gujarati: 'ટામેટાં',
      kannada: 'ಟೊಮೆಟೊ',
      malayalam: 'തക്കാളി'
    },
    baseDays: 4.0,
    humiditySensitivity: 1.15,
    heatSensitivity: 1.25,
    icon: '🍅'
  },
  {
    id: 'leafy',
    label: {
      english: 'Leafy Greens / Saag',
      hindi: 'हरी पत्तेदार सब्ज़ी / साग',
      odia: 'ଶାଗ ଓ ପତ୍ରଜାତୀୟ',
      bengali: 'শাক ও পাতাজাতীয় সবজি',
      telugu: 'ఆకుకూరలు',
      tamil: 'கீரை வகைகள்',
      marathi: 'पालेभाज्या',
      gujarati: 'લીલા પાંદડાવાળા શાકભાજી',
      kannada: 'ಸೊಪ್ಪು / ಹಸಿರು ತರಕಾರಿ',
      malayalam: 'ഇലക്കറികൾ'
    },
    baseDays: 1.5,
    humiditySensitivity: 1.35,
    heatSensitivity: 1.4,
    icon: '🥬'
  },
  {
    id: 'brinjal',
    label: {
      english: 'Brinjal / Eggplant',
      hindi: 'बैंगन',
      odia: 'ବାଇଗଣ',
      bengali: 'বেগুন',
      telugu: 'వంకాయ',
      tamil: 'கத்திரிக்காய்',
      marathi: 'वांगी',
      gujarati: 'રીંગણ',
      kannada: 'ಬದನೆಕಾಯಿ',
      malayalam: 'വഴുതനങ്ങ'
    },
    baseDays: 4.5,
    humiditySensitivity: 1.1,
    heatSensitivity: 1.15,
    icon: '🍆'
  },
  {
    id: 'okra',
    label: {
      english: 'Okra / Bhindi',
      hindi: 'भिंडी',
      odia: 'ଭେଣ୍ଡି',
      bengali: 'ঢেঁড়স',
      telugu: 'బెండకాయ',
      tamil: 'வெண்டைக்காய்',
      marathi: 'भेंडी',
      gujarati: 'ભીંડા',
      kannada: 'ಬೆಂಡೆಕಾಯಿ',
      malayalam: 'വെണ്ടയ്ക്ക'
    },
    baseDays: 2.5,
    humiditySensitivity: 1.25,
    heatSensitivity: 1.3,
    icon: '🫛'
  },
  {
    id: 'chilli',
    label: {
      english: 'Green Chilli',
      hindi: 'हरी मिर्च',
      odia: 'କଞ୍ଚା ଲଙ୍କା',
      bengali: 'কাঁচা লঙ্কা',
      telugu: 'పచ్చిమిర్చి',
      tamil: 'பச்சை மிளகாய்',
      marathi: 'हिरवी मिरची',
      gujarati: 'લીલા મરચાં',
      kannada: 'ಹಸಿರು ಮೆಣಸಿನಕಾಯಿ',
      malayalam: 'പച്ചമുളക്'
    },
    baseDays: 5.0,
    humiditySensitivity: 1.2,
    heatSensitivity: 1.1,
    icon: '🌶️'
  },
  {
    id: 'root',
    label: {
      english: 'Potato / Onion',
      hindi: 'आलू / प्याज़',
      odia: 'ଆଳୁ / ପିଆଜ',
      bengali: 'আলু / পেঁয়াজ',
      telugu: 'బంగాళాదుంప / ఉల్లిపాయ',
      tamil: 'உருளைக்கிழங்கு / வெங்காயம்',
      marathi: 'बटाटा / कांदा',
      gujarati: 'બટાકા / ડુંગળી',
      kannada: 'ಆಲೂಗಡ್ಡೆ / ಈರುಳ್ಳಿ',
      malayalam: 'ഉരുളക്കിഴങ്ങ് / ഉള്ളി'
    },
    baseDays: 14.0,
    humiditySensitivity: 1.3,
    heatSensitivity: 1.05,
    icon: '🧅'
  },
  {
    id: 'crucifer',
    label: {
      english: 'Cauliflower / Cabbage',
      hindi: 'फूलगोभी / पत्तागोभी',
      odia: 'ଫୁଲକୋବି / ବନ୍ଧାକୋବି',
      bengali: 'ফুলকপি / বাঁধাকপি',
      telugu: 'కాలీఫ్లవర్ / క్యాబేజీ',
      tamil: 'காலிஃப்ளவர் / முட்டைக்கோஸ்',
      marathi: 'फ्लॉवर / कोबी',
      gujarati: 'ફ્લાવર / કોબીજ',
      kannada: 'ಹೂಕೋಸು / ಎಲೆಕೋಸು',
      malayalam: 'കോളിഫ്ലവർ / കാബേജ്'
    },
    baseDays: 4.0,
    humiditySensitivity: 1.25,
    heatSensitivity: 1.2,
    icon: '🥦'
  }
];

export const STORAGE_CONDITIONS = [
  {
    id: 'open_basket',
    label: {
      english: 'Open Bamboo / Crate Basket',
      hindi: 'खुली टोकरी / क्रेट',
      odia: 'ଖୋଲା ବାଉଁଶ / କ୍ରେଟ୍ ଟୋକେଇ',
      bengali: 'খোলা বাঁশের ঝুড়ি / ক্রেট',
      telugu: 'తెరిచిన వెదురు / క్రేట్ బుట్ట',
      tamil: 'திறந்த மூங்கில் / கிரேட் கூடை',
      marathi: 'उघडी बांबूची टोपली / क्रेट',
      gujarati: 'ખુલ્લી વાંસની ટોપલી / ક્રેટ',
      kannada: 'ತೆರೆದ ಬಿದಿರಿನ / ಕ್ರೇಟ್ ಬುಟ್ಟಿ',
      malayalam: 'തുറന്ന മുള / ക്രേറ്റ് കൊട്ട'
    },
    multiplier: 1.0
  },
  {
    id: 'shaded_floor',
    label: {
      english: 'Shaded Floor / Gunny Sack',
      hindi: 'छायादार फर्श / बोरी',
      odia: 'ଛାଇ ଚଟାଣ / ଅଖା ବସ୍ତା',
      bengali: 'ছায়াযুক্ত মেঝে / চটের বস্তা',
      telugu: 'నీడ నేల / గోనె సంచి',
      tamil: 'நிழல் தரை / சாக்குப் பை',
      marathi: 'सावलीतील जमीन / गोणपाट',
      gujarati: 'છાંયડાવાળી જમીન / કોથળો',
      kannada: 'ನೆರಳಿನ ನೆಲ / ಗೋಣಿ ಚೀಲ',
      malayalam: 'തണലുള്ള തറ / ചാക്ക്'
    },
    multiplier: 0.9
  },
  {
    id: 'post_rain',
    label: {
      english: 'Wet / Post-Rain Dampness',
      hindi: 'भीगी / बारिश के बाद नमी',
      odia: 'ଭିଜା / ବର୍ଷା ପରର ଆର୍ଦ୍ରତା',
      bengali: 'ভেজা / বৃষ্টির পরের আর্দ্রতা',
      telugu: 'తడి / వర్షం తర్వాతి తేమ',
      tamil: 'ஈரமான / மழைக்குப் பிந்தைய ஈரப்பதம்',
      marathi: 'ओले / पावसानंतरची आर्द्रता',
      gujarati: 'ભીનું / વરસાદ પછીનો ભેજ',
      kannada: 'ಒದ್ದೆ / ಮಳೆ ನಂತರದ ತೇವಾಂಶ',
      malayalam: 'നനഞ്ഞത് / മഴയ്ക്ക് ശേഷമുള്ള ഈർപ്പം'
    },
    multiplier: 0.55
  },
  {
    id: 'cold_storage',
    label: {
      english: 'Cold Storage / Fridge',
      hindi: 'कोल्ड स्टोरेज / फ्रिज',
      odia: 'ଶୀତଳ ଭଣ୍ଡାର / ଫ୍ରିଜ୍',
      bengali: 'কোল্ড স্টোরেজ / ফ্রিজ',
      telugu: 'కోల్డ్ స్టోరేజ్ / ఫ్రిజ్',
      tamil: 'குளிர்பதன கிடங்கு / ஃபிரிட்ஜ்',
      marathi: 'कोल्ड स्टोरेज / फ्रीज',
      gujarati: 'કોલ્ડ સ્ટોરેજ / ફ્રિજ',
      kannada: 'ಕೋಲ್ಡ್ ಸ್ಟೋರೇಜ್ / ಫ್ರಿಡ್ಜ್',
      malayalam: 'കോൾഡ് സ്റ്റോറേജ് / ഫ്രിഡ്ജ്'
    },
    multiplier: 2.1
  }
];

const DECAY_LOG_KEY = 'toofansathi_produce_decay_log_v1';

export function analyzeImagePixels(source, options = {}) {
  const { centerCrop = true } = options;
  const srcWidth = source.videoWidth || source.naturalWidth || source.width || 0;
  const srcHeight = source.videoHeight || source.naturalHeight || source.height || 0;
  if (!srcWidth || !srcHeight) {
    throw new Error('Invalid image or video frame');
  }

  // Crop to the center 65% target zone when scanning to ignore desk/floor background
  const cropRatio = centerCrop ? 0.65 : 1;
  const sx = Math.round(((1 - cropRatio) / 2) * srcWidth);
  const sy = Math.round(((1 - cropRatio) / 2) * srcHeight);
  const sw = Math.max(32, Math.round(srcWidth * cropRatio));
  const sh = Math.max(32, Math.round(srcHeight * cropRatio));

  const MAX_DIM = 140;
  const ratio = Math.min(MAX_DIM / sw, MAX_DIM / sh, 1);
  const width = Math.max(32, Math.round(sw * ratio));
  const height = Math.max(32, Math.round(sh * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, sx, sy, sw, sh, 0, 0, width, height);

  const { data } = ctx.getImageData(0, 0, width, height);
  const totalPixels = width * height;

  let vibrantHealthyCount = 0;
  let darkRotCount = 0;
  let yellowWiltCount = 0;
  let moldPatchCount = 0;
  let saturationSum = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    const brightness = (r + g + b) / 3;
    const sat = max === 0 ? 0 : delta / max;
    saturationSum += sat;

    // Healthy purple/violet skin (e.g. brinjal/eggplant, purple cabbage)
    const isHealthyPurple = r > g + 12 && b > g + 8 && sat > 0.18 && brightness >= 32;
    // Healthy green produce (leafy greens, okra, chillies, stems)
    const isHealthyGreen = g >= r && g > b + 8 && sat > 0.16 && brightness >= 35;
    // Healthy red/orange produce (tomato, carrot, red chilli)
    const isHealthyRedOrange = r > g + 25 && r > b + 25 && sat > 0.32 && brightness >= 45;

    if (isHealthyPurple || isHealthyGreen || isHealthyRedOrange) {
      vibrantHealthyCount++;
    }
    // White-gray fuzzy mold or slimy pale patches (high brightness, very low saturation)
    else if (brightness > 185 && sat < 0.13) {
      moldPatchCount++;
    }
    // Dull brown/black necrotic rot or heavy bruising (low brightness AND low-to-muddy saturation, or brownish r>g>b)
    else if (
      (brightness < 44 && sat < 0.25) ||
      (brightness < 75 && r > g && g >= b && sat >= 0.15 && sat < 0.45 && r - g < 35)
    ) {
      darkRotCount++;
    }
    // Yellowing / chlorosis / overripe wilt
    else if (r > 135 && g > 110 && b < 95 && r >= g * 0.88 && sat >= 0.22) {
      yellowWiltCount++;
    } else if (sat > 0.22 && brightness >= 55) {
      vibrantHealthyCount++;
    }
  }

  return {
    healthyPct: Math.round((vibrantHealthyCount / totalPixels) * 100),
    darkRotPct: Math.round((darkRotCount / totalPixels) * 100),
    yellowWiltPct: Math.round((yellowWiltCount / totalPixels) * 100),
    moldPct: Math.round((moldPatchCount / totalPixels) * 100),
    avgSaturation: Math.round((saturationSum / totalPixels) * 100)
  };
}

export function captureVideoFrameDataUrl(videoElement) {
  const srcWidth = videoElement.videoWidth || 640;
  const srcHeight = videoElement.videoHeight || 480;
  const cropRatio = 0.72;
  const sx = Math.round(((1 - cropRatio) / 2) * srcWidth);
  const sy = Math.round(((1 - cropRatio) / 2) * srcHeight);
  const sw = Math.max(64, Math.round(srcWidth * cropRatio));
  const sh = Math.max(64, Math.round(srcHeight * cropRatio));

  const canvas = document.createElement('canvas');
  canvas.width = sw;
  canvas.height = sh;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(videoElement, sx, sy, sw, sh, 0, 0, sw, sh);
  return canvas.toDataURL('image/jpeg', 0.85);
}

export function createThumbnailDataUrl(source, maxDim = 320) {
  const srcWidth = source.videoWidth || source.naturalWidth || source.width || 320;
  const srcHeight = source.videoHeight || source.naturalHeight || source.height || 240;
  const ratio = Math.min(maxDim / srcWidth, maxDim / srcHeight, 1);
  const w = Math.max(48, Math.round(srcWidth * ratio));
  const h = Math.max(48, Math.round(srcHeight * ratio));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(source, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', 0.72);
}

export function evaluateProduceStatus({
  metrics,
  categoryId = 'mixed',
  storageId = 'open_basket',
  tempC = 29,
  humidityPct = 72,
  lang = 'english'
}) {
  const category = PRODUCE_CATEGORIES.find((c) => c.id === categoryId) || PRODUCE_CATEGORIES[0];
  const storage = STORAGE_CONDITIONS.find((s) => s.id === storageId) || STORAGE_CONDITIONS[0];

  const rotPenalty = Math.max(0, metrics.darkRotPct - 8) * 1.45;
  const moldPenalty = Math.max(0, metrics.moldPct - 6) * 1.65;
  const wiltPenalty = Math.max(0, metrics.yellowWiltPct - 12) * 0.75;
  const vibrancyBonus = Math.min(20, Math.round(metrics.healthyPct * 0.35));

  const tempStress = tempC > 26 ? 1 + ((tempC - 26) * 0.03 * category.heatSensitivity) : 0.92;
  const humidityStress = humidityPct > 75 ? 1 + ((humidityPct - 75) * 0.02 * category.humiditySensitivity) : 0.95;

  let rawScore = 82 + vibrancyBonus - rotPenalty - moldPenalty - wiltPenalty;
  if (storageId === 'post_rain') rawScore -= 12;
  if (storageId === 'cold_storage') rawScore += 6;

  const score = Math.max(8, Math.min(98, Math.round(rawScore)));

  const visualFactor = score >= 80 ? 1.0 : score >= 60 ? 0.65 : score >= 40 ? 0.35 : 0.15;
  const rawHours =
    (category.baseDays * 24 * storage.multiplier * visualFactor) /
    (tempStress * humidityStress);
  const estimatedHours = Math.max(6, Math.round(rawHours));

  let status = 'FRESH';
  if (score < 40) status = 'SPOILED';
  else if (score < 62) status = 'DECAY_RISK';
  else if (score < 78) status = 'USE_SOON';

  const windowText = formatSafeWindow(estimatedHours, status, lang);
  const instructions = buildFarmerInstructions({
    status,
    category,
    storageId,
    tempC,
    humidityPct,
    metrics,
    lang
  });

  return {
    score,
    status,
    estimatedHours,
    windowText,
    instructions,
    category,
    storage,
    tempC: Math.round(tempC),
    humidityPct: Math.round(humidityPct)
  };
}

function formatSafeWindow(hours, status, lang) {
  if (status === 'SPOILED') {
    const map = {
      hindi: 'तुरंत छंटाई करें — अच्छे हिस्से 6–12 घंटे में उपयोग करें',
      odia: 'ତୁରନ୍ତ ବାଛନ୍ତୁ — ଭଲ ଅଂଶ ୬–୧୨ ଘଣ୍ଟା ମଧ୍ୟରେ ବ୍ୟବହାର କରନ୍ତୁ',
      bengali: 'অবিলম্বে বাছাই করুন — ভালো অংশ ৬–১২ ঘণ্টার মধ্যে ব্যবহার করুন',
      telugu: 'వెంటనే వేరు చేయండి — మంచి వాటిని 6–12 గంటల్లో వాడండి',
      tamil: 'உடனே பிரிக்கவும் — நல்லவற்றை 6–12 மணி நேரத்தில் பயன்படுத்தவும்',
      marathi: 'तात्काळ निवड करा — चांगला भाग 6–12 तासांत वापरा',
      gujarati: 'તરત જ અલગ કરો — સારો ભાગ 6–12 કલાકમાં વાપરો',
      kannada: 'ತಕ್ಷಣ ವಿಂಗಡಿಸಿ — ಉತ್ತಮ ಭಾಗವನ್ನು 6–12 ಗಂಟೆಗಳಲ್ಲಿ ಬಳಸಿ',
      malayalam: 'ഉടൻ തരംതിരിക്കുക — നല്ല ഭാഗം 6–12 മണിക്കൂറിനുള്ളിൽ ഉപയോഗിക്കുക'
    };
    return map[lang] || 'Sort immediately — salvage firm pieces within 6–12 hours';
  }

  if (hours < 24) {
    const map = {
      hindi: `लगभग ${hours} घंटे के भीतर उपयोग करें या मंडी में बेचें`,
      odia: `ପ୍ରାୟ ${hours} ଘଣ୍ଟା ମଧ୍ୟରେ ବ୍ୟବହାର କିମ୍ବା ବିକ୍ରୟ କରନ୍ତୁ`,
      bengali: `প্রায় ${hours} ঘণ্টার মধ্যে ব্যবহার করুন বা বাজারে বিক্রি করুন`,
      telugu: `సుమారు ${hours} గంటల్లోపు వాడండి లేదా మార్కెట్లో అమ్మండి`,
      tamil: `சுமார் ${hours} மணி நேரத்திற்குள் பயன்படுத்தவும் அல்லது விற்கவும்`,
      marathi: `सुमारे ${hours} तासांत वापरा किंवा बाजारात विका`,
      gujarati: `આશરે ${hours} કલાકમાં વાપરો અથવા બજારમાં વેચો`,
      kannada: `ಸುಮಾರು ${hours} ಗಂಟೆಗಳಲ್ಲಿ ಬಳಸಿ ಅಥವಾ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಮಾರಿ`,
      malayalam: `ഏകദേശം ${hours} മണിക്കൂറിനുള്ളിൽ ഉപയോഗിക്കുക അല്ലെങ്കിൽ വിൽക്കുക`
    };
    return map[lang] || `Use or sell within ~${hours} hours`;
  }

  const days = Math.max(1, Math.round(hours / 24));
  const maxDays = days + 1;
  const map = {
    hindi: `${days}–${maxDays} दिनों के भीतर उपयोग / बिक्री के लिए सुरक्षित`,
    odia: `${days}–${maxDays} ଦିନ ମଧ୍ୟରେ ବ୍ୟବହାର / ବିକ୍ରୟ ପାଇଁ ସୁରକ୍ଷିତ`,
    bengali: `${days}–${maxDays} দিনের মধ্যে ব্যবহার বা বিক্রির জন্য নিরাপদ`,
    telugu: `${days}–${maxDays} రోజులలోపు వాడటానికి / అమ్మటానికి సురక్షితం`,
    tamil: `${days}–${maxDays} நாட்களுக்குள் பயன்படுத்த / விற்க பாதுகாப்பானது`,
    marathi: `${days}–${maxDays} दिवसांत वापरण्यासाठी / विक्रीसाठी सुरक्षित`,
    gujarati: `${days}–${maxDays} દિવસમાં વાપરવા / વેચવા માટે સુરક્ષિત`,
    kannada: `${days}–${maxDays} ದಿನಗಳಲ್ಲಿ ಬಳಸಲು / ಮಾರಲು ಸುರಕ್ಷಿತ`,
    malayalam: `${days}–${maxDays} ദിവസത്തിനുള്ളിൽ ഉപയോഗിക്കാൻ / വിൽക്കാൻ സുരക്ഷിതം`
  };
  return map[lang] || `Safe to use or sell within ${days}–${maxDays} days`;
}

function buildFarmerInstructions({
  status,
  category,
  storageId,
  tempC,
  humidityPct,
  metrics,
  lang
}) {
  const t = Math.round(tempC);
  const rh = Math.round(humidityPct);

  const TEMPLATES = {
    hindi: {
      spoiled1: 'सबसे पहले नरम, काले धब्बे या फफूंद वाली सब्ज़ियों को टोकरी से तुरंत अलग करें ताकि सड़न बाकी फसल में न फैले।',
      spoiled2: 'आज ही नजदीकी मंडी या स्थानीय बाजार में अच्छी सब्ज़ियाँ बेच दें; देरी करने पर नुकसान बढ़ सकता है।',
      useSoon: 'ऊपरी परत ठीक है लेकिन नमी या पकने के संकेत हैं — अगले 24–48 घंटों में बिक्री या उपयोग को प्राथमिकता दें।',
      fresh: 'फसल अभी ताज़ा और अच्छी स्थिति में है। नियमित रूप से दिन में एक बार निचली परत की जांच करते रहें।',
      humid: `वर्तमान नमी (${rh}%) अधिक है — सब्ज़ियों को छाया में हवादार जाली या अखबार पर फैलाकर सुखाएं, बंद बोरी में न रखें।`,
      hot: `तापमान ${t}°C है — टोकरी को सीधी धूप से दूर ठंडी छाया में रखें या गीले जूट के कपड़े से ढकें।`,
      mixed: 'पके टमाटर को हरी पत्तेदार सब्ज़ियों (साग) और भिंडी से अलग रखें, क्योंकि टमाटर की गैस से अन्य सब्ज़ियाँ जल्दी खराब होती हैं।',
      bruised: 'गहरे धब्बे/चोट अधिक दिख रहे हैं — टोकरी के नीचे दबी हुई सब्ज़ियों को पलटकर जरूर जांचें।'
    },
    odia: {
      spoiled1: 'ପ୍ରଥମେ ନରମ, କଳା ଦାଗ କିମ୍ବା ଫିମ୍ପି ଲାଗିଥିବା ପରିବାକୁ ଟୋକେଇରୁ ତୁରନ୍ତ ଅଲଗା କରନ୍ତୁ, ନଚେତ୍ ଅନ୍ୟ ପରିବା ଶୀଘ୍ର ନଷ୍ଟ ହେବ।',
      spoiled2: 'ଭଲ ଥିବା ପରିବାକୁ ଆଜି ହିଁ ନିକଟସ୍ଥ ମଣ୍ଡି ବା ହାଟରେ ବିକ୍ରୟ କରିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ।',
      useSoon: 'ପରିବା ବର୍ତ୍ତମାନ ବ୍ୟବହାରଯୋଗ୍ୟ, କିନ୍ତୁ ଶୀଘ୍ର ପାଚିବା ବା ନରମ ହେବା ଆରମ୍ଭ ହୋଇଛି — ୨୪–୪୮ ଘଣ୍ଟା ମଧ୍ୟରେ ବିକ୍ରୟ କିମ୍ବା ବ୍ୟବହାର କରନ୍ତୁ।',
      fresh: 'ପରିବା ବର୍ତ୍ତମାନ ସତେଜ ଓ ଭଲ ଅବସ୍ଥାରେ ଅଛି। ଦିନକୁ ଥରେ ଟୋକେଇର ତଳ ଅଂଶ ଯାଞ୍ଚ କରନ୍ତୁ।',
      humid: `ବର୍ତ୍ତମାନ ଆର୍ଦ୍ରତା (${rh}%) ଅଧିକ ଅଛି — ପରିବାକୁ ବନ୍ଦ ବସ୍ତାରେ ନ ରଖି ଛାଇ ଓ ପବନ ଚଳାଚଳ ଥିବା ଜାଗାରେ ଖୋଲି ଶୁଖାନ୍ତୁ।`,
      hot: `ତାପମାତ୍ରା ${t}°C ଅଛି — ଟୋକେଇକୁ ଖରାରୁ ଦୂରେଇ ଥଣ୍ଡା ଛାଇରେ ରଖନ୍ତୁ।`,
      mixed: 'ପାଚିଲା ଟମାଟୋକୁ ଶାଗ ଓ ଭେଣ୍ଡି ଠାରୁ ଅଲଗା ରଖନ୍ତୁ, କାରଣ ଟମାଟୋରୁ ବାହାରୁଥିବା ଗ୍ୟାସ୍ ଅନ୍ୟ ପରିବାକୁ ଶୀଘ୍ର ପଚାଇ ଦିଏ।',
      bruised: 'ଅଧିକ କଳା ଦାଗ ବା କ୍ଷତ ଦେଖାଯାଉଛି — ଟୋକେଇ ତଳେ ଚାପି ହୋଇଥିବା ପରିବାକୁ ଓଲଟାଇ ନିଶ୍ଚୟ ଦେଖନ୍ତୁ।'
    },
    bengali: {
      spoiled1: 'নরম, কালো দাগ বা ছত্রাক ধরা সবজিগুলো ঝুড়ি থেকে দ্রুত আলাদা করুন যাতে পচন অন্য সবজিতে না ছড়ায়।',
      spoiled2: 'ভালো সবজিগুলো আজই নিকটস্থ বাজারে বা মান্ডিতে বিক্রি করার চেষ্টা করুন।',
      useSoon: 'সবজি এখনো ব্যবহারযোগ্য, তবে পাকার বা নরম হওয়ার লক্ষণ দেখা যাচ্ছে — ২৪–৪৮ ঘণ্টার মধ্যে বিক্রি বা ব্যবহার করুন।',
      fresh: 'সবজি এখনো সতেজ ও ভালো অবস্থায় আছে। দিনে একবার ঝুড়ির নিচের স্তর পরীক্ষা করুন।',
      humid: `বাতাসে আর্দ্রতা (${rh}%) বেশি — বন্ধ বস্তায় না রেখে ছায়াযুক্ত ও বাতাস চলাচল করে এমন জায়গায় ছড়িয়ে শুকিয়ে নিন।`,
      hot: `তাপমাত্রা ${t}°C — ঝুড়ি সরাসরি রোদ থেকে দূরে ঠান্ডা ছায়ায় রাখুন।`,
      mixed: 'পাকা টমেটো শাক ও ঢেঁড়স থেকে আলাদা রাখুন; টমেটোর গ্যাসে অন্যান্য সবজি দ্রুত নষ্ট হয়।',
      bruised: 'গাঢ় দাগ বা থেঁতলানো অংশ বেশি দেখা যাচ্ছে — ঝুড়ির নিচে চাপা পড়া সবজি উল্টে পরীক্ষা করুন।'
    },
    telugu: {
      spoiled1: 'మెత్తబడిన, నల్ల మచ్చలు లేదా బూజు ఉన్న కూరగాయలను బుట్ట నుండి వెంటనే వేరు చేయండి, లేకుంటే మిగతావి కూడా త్వరగా పాడవుతాయి.',
      spoiled2: 'బాగున్న కూరగాయలను ఈరోజే దగ్గరలోని మార్కెట్లో అమ్మడానికి ప్రయత్నించండి.',
      useSoon: 'కూరగాయలు ఇంకా బాగానే ఉన్నాయి కానీ త్వరగా పండే సూచనలు ఉన్నాయి — 24–48 గంటల్లో అమ్మండి లేదా వాడండి.',
      fresh: 'కూరగాయలు తాజాగా మరియు దృఢంగా ఉన్నాయి. రోజుకు ఒకసారి బుట్ట అడుగు భాగాన్ని తనిఖీ చేయండి.',
      humid: `తేమ (${rh}%) ఎక్కువగా ఉంది — మూసిన సంచుల్లో కాకుండా నీడలో గాలి తగిలే చోట ఆరబెట్టండి.`,
      hot: `ఉష్ణోగ్రత ${t}°C ఉంది — బుట్టను ఎండ తగలకుండా చల్లని నీడలో ఉంచండి.`,
      mixed: 'పండిన టమోటాలను ఆకుకూరలు, బెండకాయల నుండి వేరుగా ఉంచండి — టమోటా వాయువు వల్ల అవి త్వరగా వాడిపోతాయి.',
      bruised: 'నల్ల మచ్చలు ఎక్కువగా కనిపిస్తున్నాయి — బుట్ట అడుగున ఉన్న కూరగాయలను తిప్పి చూడండి.'
    },
    tamil: {
      spoiled1: 'மென்மையான, கருப்பு புள்ளிகள் அல்லது பூஞ்சை உள்ள காய்கறிகளைக் கூடையிலிருந்து உடனே அகற்றவும்; இல்லையெனில் மற்ற காய்களும் கெட்டுவிடும்.',
      spoiled2: 'நல்ல காய்கறிகளை இன்றே அருகிலுள்ள சந்தையில் விற்க முயற்சி செய்யுங்கள்.',
      useSoon: 'காய்கறிகள் இன்னும் பயன்படுத்தக்கூடிய நிலையில் உள்ளன, ஆனால் விரைவில் பழுக்கும் அறிகுறி தெரிகிறது — 24–48 மணி நேரத்தில் விற்கவும் அல்லது பயன்படுத்தவும்.',
      fresh: 'காய்கறிகள் இப்போது புதியதாகவும் உறுதியாகவும் உள்ளன. தினமும் ஒருமுறை கூடையின் அடிப்பகுதியைச் சரிபார்க்கவும்.',
      humid: `ஈரப்பதம் (${rh}%) அதிகமாக உள்ளது — மூடிய சாக்குகளில் வைக்காமல் நிழலான காற்றோட்டமான இடத்தில் உலர்த்தவும்.`,
      hot: `வெப்பநிலை ${t}°C ஆக உள்ளது — கூடையை நேரடி வெயிலில் இருந்து தள்ளி குளிர்ந்த நிழலில் வைக்கவும்.`,
      mixed: 'பழுத்த தக்காளியை கீரை மற்றும் வெண்டைக்காயிலிருந்து தனியாக வைக்கவும்; தக்காளி வாயு மற்ற காய்களை விரைவில் கெடுக்கும்.',
      bruised: 'கருப்பு புள்ளிகள் அதிகம் தெரிகின்றன — கூடையின் அடியில் அழுந்திய காய்கறிகளைப் புரட்டிப் பார்க்கவும்.'
    },
    marathi: {
      spoiled1: 'मऊ पडलेल्या, काळे डाग किंवा बुरशी आलेल्या भाज्या टोपलीतून तात्काळ वेगळ्या करा, जेणेकरून इतर भाज्या खराब होणार नाहीत.',
      spoiled2: 'चांगल्या भाज्या आजच जवळच्या बाजारपेठेत किंवा मंडईत विकण्याचा प्रयत्न करा.',
      useSoon: 'भाज्या सध्या वापरण्यायोग्य आहेत, पण लवकर पिकण्याची चिन्हे दिसत आहेत — 24–48 तासांत विक्री किंवा वापर करा.',
      fresh: 'भाज्या सध्या ताज्या आणि चांगल्या स्थितीत आहेत. दिवसातून एकदा टोपलीच्या तळाची तपासणी करा.',
      humid: `सध्याची आर्द्रता (${rh}%) जास्त आहे — बंद पोत्यात न ठेवता सावलीत हवेशीर जागी पसरवून सुकवा.`,
      hot: `तापमान ${t}°C आहे — टोपली थेट उन्हापासून दूर थंड सावलीत ठेवा.`,
      mixed: 'पिकलेले टोमॅटो पालेभाज्या आणि भेंडीपासून वेगळे ठेवा; टोमॅटोच्या वायूमुळे इतर भाज्या लवकर खराब होतात.',
      bruised: 'जास्त काळे डाग किंवा मार लागलेला भाग दिसतो आहे — टोपलीखाली दबलेल्या भाज्या उलटून तपासा.'
    },
    gujarati: {
      spoiled1: 'નરમ પડેલા, કાળા ડાઘ કે ફૂગવાળા શાકભાજી ટોપલીમાંથી તરત જ અલગ કરો જેથી બાકીનો માલ બગડે નહીં.',
      spoiled2: 'સારા શાકભાજી આજે જ નજીકના માર્કેટ કે મંડીમાં વેચવાનો પ્રયાસ કરો.',
      useSoon: 'શાકભાજી હાલ વપરાશયોગ્ય છે, પરંતુ ઝડપથી પાકવાના સંકેત છે — 24–48 કલાકમાં વેચાણ કે ઉપયોગ કરો.',
      fresh: 'શાકભાજી હાલ તાજા અને સારી સ્થિતિમાં છે. દિવસમાં એકવાર ટોપલીના નીચેના ભાગની તપાસ કરો.',
      humid: `ભેજ (${rh}%) વધારે છે — બંધ કોથળામાં ન રાખતા છાંયડામાં હવા ઉજાસવાળી જગ્યાએ સૂકવો.`,
      hot: `તાપમાન ${t}°C છે — ટોપલીને સીધા તડકાથી દૂર ઠંડા છાંયડામાં રાખો.`,
      mixed: 'પાકા ટામેટાંને લીલા શાકભાજી અને ભીંડાથી અલગ રાખો; ટામેટાંની ગેસથી અન્ય શાકભાજી જલ્દી બગડે છે.',
      bruised: 'કાળા ડાઘ કે ઈજાના નિશાન વધુ દેખાય છે — ટોપલીની નીચે દબાયેલા શાકભાજી ફેરવીને તપાસો.'
    },
    kannada: {
      spoiled1: 'ಮೆತ್ತಗಾದ, ಕಪ್ಪು ಚುಕ್ಕೆ ಅಥವಾ ಬೂಷ್ಟು ಇರುವ ತರಕಾರಿಗಳನ್ನು ಬುಟ್ಟಿಯಿಂದ ತಕ್ಷಣ ಬೇರ್ಪಡಿಸಿ, ಇಲ್ಲದಿದ್ದರೆ ಉಳಿದ ತರಕಾರಿಗಳೂ ಬೇಗ ಹಾಳಾಗುತ್ತವೆ.',
      spoiled2: 'ಉತ್ತಮವಾಗಿರುವ ತರಕಾರಿಗಳನ್ನು ಇಂದೇ ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆಯಲ್ಲಿ ಮಾರಾಟ ಮಾಡಲು ಪ್ರಯತ್ನಿಸಿ.',
      useSoon: 'ತರಕಾರಿಗಳು ಇನ್ನೂ ಬಳಸಲು ಯೋಗ್ಯವಾಗಿವೆ, ಆದರೆ ಬೇಗನೆ ಹಣ್ಣಾಗುವ ಲಕ್ಷಣ ಕಾಣುತ್ತಿದೆ — 24–48 ಗಂಟೆಗಳಲ್ಲಿ ಮಾರಾಟ ಅಥವಾ ಬಳಕೆ ಮಾಡಿ.',
      fresh: 'ತರಕಾರಿಗಳು ತಾಜಾ ಮತ್ತು ಉತ್ತಮ ಸ್ಥಿತಿಯಲ್ಲಿವೆ. ದಿನಕ್ಕೊಮ್ಮೆ ಬುಟ್ಟಿಯ ಕೆಳಭಾಗವನ್ನು ಪರಿಶೀಲಿಸಿ.',
      humid: `ತೇವಾಂಶ (${rh}%) ಹೆಚ್ಚಾಗಿದೆ — ಮುಚ್ಚಿದ ಚೀಲದಲ್ಲಿ ಇಡದೆ ನೆರಳಿನಲ್ಲಿ ಗಾಳಿಯಾಡುವ ಜಾಗದಲ್ಲಿ ಹರಡಿ ಒಣಗಿಸಿ.`,
      hot: `ತಾಪಮಾನ ${t}°C ಇದೆ — ಬುಟ್ಟಿಯನ್ನು ನೇರ ಬಿಸಿಲಿನಿಂದ ದೂರ ತಂಪಾದ ನೆರಳಿನಲ್ಲಿ ಇಡಿ.`,
      mixed: 'ಹಣ್ಣಾದ ಟೊಮೆಟೊವನ್ನು ಸೊಪ್ಪು ಮತ್ತು ಬೆಂಡೆಕಾಯಿಯಿಂದ ಬೇರೆ ಇಡಿ; ಟೊಮೆಟೊ ಅನಿಲದಿಂದ ಅವು ಬೇಗ ಹಾಳಾಗುತ್ತವೆ.',
      bruised: 'ಕಪ್ಪು ಕಲೆಗಳು ಹೆಚ್ಚು ಕಾಣುತ್ತಿವೆ — ಬುಟ್ಟಿಯ ಕೆಳಗೆ ಒತ್ತಿದ ತರಕಾರಿಗಳನ್ನು ತಿರುಗಿಸಿ ಪರೀಕ್ಷಿಸಿ.'
    },
    malayalam: {
      spoiled1: 'മൃദുവായതോ കറുത്ത പാടുകളോ പൂപ്പലോ ഉള്ള പച്ചക്കറികൾ കൊട്ടയിൽ നിന്ന് ഉടൻ മാറ്റുക, അല്ലാത്തപക്ഷം ബാക്കിയുള്ളവയും വേഗം ചീഞ്ഞുപോകും.',
      spoiled2: 'നല്ല പച്ചക്കറികൾ ഇന്നുതന്നെ അടുത്തുള്ള ചന്തയിൽ വിൽക്കാൻ ശ്രമിക്കുക.',
      useSoon: 'പച്ചക്കറികൾ ഇപ്പോൾ ഉപയോഗയോഗ്യമാണ്, പക്ഷേ വേഗം പഴുക്കുന്നതിന്റെ ലക്ഷണമുണ്ട് — 24–48 മണിക്കൂറിനുള്ളിൽ വിൽക്കുകയോ ഉപയോഗിക്കുകയോ ചെയ്യുക.',
      fresh: 'പച്ചക്കറികൾ ഇപ്പോൾ ഫ്രഷും നല്ല നിലയിലുമാണ്. ദിവസത്തിൽ ഒരിക്കൽ കൊട്ടയുടെ അടിഭാഗം പരിശോധിക്കുക.',
      humid: `ഈർപ്പം (${rh}%) കൂടുതലാണ് — അടച്ച ചാക്കിൽ വയ്ക്കാതെ തണലിൽ കാറ്റുള്ള സ്ഥലത്ത് നിരത്തി ഉണക്കുക.`,
      hot: `താപനില ${t}°C ആണ് — കൊട്ട നേരിട്ടുള്ള വെയിലിൽ നിന്ന് മാറ്റി തണുത്ത തണലിൽ സൂക്ഷിക്കുക.`,
      mixed: 'പഴുത്ത തക്കാളി ഇലക്കറികളിൽ നിന്നും വെണ്ടയ്ക്കയിൽ നിന്നും മാറ്റി വയ്ക്കുക; തക്കാളിയിലെ വാതകം അവയെ വേഗം കേടാക്കും.',
      bruised: 'കറുത്ത പാടുകൾ കൂടുതലായി കാണുന്നു — കൊട്ടയുടെ അടിയിൽ ഞെരുങ്ങിയ പച്ചക്കറികൾ മറിച്ചിട്ട് പരിശോധിക്കുക.'
    },
    english: {
      spoiled1: 'Immediately separate soft, bruised, or moldy vegetables from the basket so rot does not spread to healthy stock.',
      spoiled2: 'Prioritize selling firm, salvageable produce at the local mandi today before quality drops further.',
      useSoon: 'Produce is still usable, but early ripening/moisture stress is visible — prioritize sale or kitchen use within 24–48 hours.',
      fresh: 'Basket looks fresh and firm. Check the bottom layer once a day to catch any hidden bruising early.',
      humid: `Local humidity is high (${rh}%) — spread damp produce in a shaded, ventilated spot to dry; avoid sealed sacks.`,
      hot: `Temperature is ${t}°C — keep the basket away from direct sun in a cool, airy shade or cover lightly with a damp gunny cloth.`,
      mixed: 'Keep ripe tomatoes separate from leafy greens and okra—ethylene gas from tomatoes speeds up yellowing and decay.',
      bruised: 'Noticeable dark/bruised areas detected — turn over the bottom layer of the basket to inspect hidden items.'
    }
  };

  const L = TEMPLATES[lang] || TEMPLATES.english;
  const tips = [];

  if (status === 'SPOILED' || status === 'DECAY_RISK') {
    tips.push(L.spoiled1);
    tips.push(L.spoiled2);
  } else if (status === 'USE_SOON') {
    tips.push(L.useSoon);
  } else {
    tips.push(L.fresh);
  }

  if (storageId === 'post_rain' || humidityPct >= 78) {
    tips.push(L.humid);
  }
  if (tempC >= 30 && storageId !== 'cold_storage') {
    tips.push(L.hot);
  }
  if (category.id === 'mixed') {
    tips.push(L.mixed);
  }
  if (metrics.darkRotPct > 22) {
    tips.push(L.bruised);
  }

  return tips;
}

export function loadDecayLog() {
  try {
    const raw = localStorage.getItem(DECAY_LOG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDecayLogEntry(entry) {
  const existing = loadDecayLog();
  const updated = [entry, ...existing.filter((item) => item.id !== entry.id)].slice(0, 15);
  try {
    localStorage.setItem(DECAY_LOG_KEY, JSON.stringify(updated));
  } catch {
    // If quota exceeded (e.g. too many thumbnails), drop oldest entries and retry
    try {
      const trimmed = updated.slice(0, 6);
      localStorage.setItem(DECAY_LOG_KEY, JSON.stringify(trimmed));
      return trimmed;
    } catch {
      // ignore
    }
  }
  return updated;
}

export function deleteDecayLogEntry(id) {
  const existing = loadDecayLog();
  const updated = existing.filter((item) => item.id !== id);
  try {
    localStorage.setItem(DECAY_LOG_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function clearDecayLog() {
  try {
    localStorage.removeItem(DECAY_LOG_KEY);
  } catch {
    // ignore
  }
  return [];
}
