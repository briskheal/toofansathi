// Cloudflare Pages Function: /api/translate
// Translates an array of text strings into the requested target language
// so Deepr users can read extracted fine print & trap warnings in any language.

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

async function translateSingle(text, targetLang) {
  if (!text || !text.trim()) return '';
  const trimmed = text.slice(0, 4500);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(
    targetLang
  )}&dt=t&q=${encodeURIComponent(trimmed)}`;

  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0'
    }
  });
  if (!res.ok) {
    throw new Error(`Translation service returned ${res.status}`);
  }
  const data = await res.json();
  if (!Array.isArray(data) || !Array.isArray(data[0])) {
    return trimmed;
  }
  return data[0].map((chunk) => (Array.isArray(chunk) ? chunk[0] : '')).join('');
}

export async function onRequest(context) {
  const method = context.request.method.toUpperCase();
  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }
  if (method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Use POST with { targetLang, texts }' }), {
      status: 405,
      headers: CORS_HEADERS
    });
  }

  try {
    const body = await context.request.json();
    const targetLang = String(body?.targetLang || 'hi').trim();
    const texts = Array.isArray(body?.texts) ? body.texts : [];

    if (!targetLang || texts.length === 0) {
      return new Response(JSON.stringify({ error: 'Missing targetLang or texts[]' }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    const capped = texts.slice(0, 40).map((t) => String(t ?? ''));
    const translations = await Promise.all(
      capped.map((item) => translateSingle(item, targetLang))
    );

    return new Response(JSON.stringify({ targetLang, translations }), {
      status: 200,
      headers: CORS_HEADERS
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : 'Translation failed' }),
      { status: 500, headers: CORS_HEADERS }
    );
  }
}
