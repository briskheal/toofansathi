// Cloudflare Pages Function: /api/fetch-terms
// Fetches a public webpage (Terms, Privacy, or Checkout URL) and extracts clean readable text
// plus pre-checked checkbox signals for the Deepr Fine-Print & Dark-Pattern Scanner.

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

function isBlockedHost(hostname) {
  const lower = hostname.toLowerCase();
  if (
    lower === 'localhost' ||
    lower === '127.0.0.1' ||
    lower === '0.0.0.0' ||
    lower === '::1' ||
    lower.endsWith('.local') ||
    lower.endsWith('.internal')
  ) {
    return true;
  }
  // Block private IPv4 ranges
  const ipv4 = lower.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (ipv4) {
    const [a, b] = [Number(ipv4[1]), Number(ipv4[2])];
    if (
      a === 10 ||
      a === 127 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 169 && b === 254)
    ) {
      return true;
    }
  }
  return false;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet(context) {
  const reqUrl = new URL(context.request.url);
  const targetParam = reqUrl.searchParams.get('url')?.trim();

  if (!targetParam) {
    return new Response(JSON.stringify({ error: 'Missing ?url= parameter' }), {
      status: 400,
      headers: CORS_HEADERS
    });
  }

  let parsedTarget;
  try {
    parsedTarget = new URL(
      targetParam.startsWith('http://') || targetParam.startsWith('https://')
        ? targetParam
        : `https://${targetParam}`
    );
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid URL format' }), {
      status: 400,
      headers: CORS_HEADERS
    });
  }

  if (
    (parsedTarget.protocol !== 'http:' && parsedTarget.protocol !== 'https:') ||
    isBlockedHost(parsedTarget.hostname)
  ) {
    return new Response(JSON.stringify({ error: 'URL host is not allowed' }), {
      status: 403,
      headers: CORS_HEADERS
    });
  }

  try {
    const upstream = await fetch(parsedTarget.toString(), {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9'
      },
      redirect: 'follow'
    });

    if (!upstream.ok) {
      return new Response(
        JSON.stringify({ error: `Target site returned HTTP ${upstream.status}` }),
        { status: 502, headers: CORS_HEADERS }
      );
    }

    const html = await upstream.text();
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const pageTitle = titleMatch
      ? decodeHtmlEntities(titleMatch[1].replace(/\s+/g, ' ').trim())
      : parsedTarget.hostname;

    // Detect pre-checked checkboxes in checkout / consent forms
    const precheckedMatches = html.match(
      /<input\b[^>]*type=["']?checkbox["']?[^>]*\bchecked\b[^>]*>/gi
    );
    const precheckedCount = precheckedMatches ? precheckedMatches.length : 0;

    // Strip scripts, styles, SVGs, and HTML tags to extract readable text
    const cleaned = decodeHtmlEntities(
      html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
        .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
        .replace(/<\/(p|div|li|h[1-6]|tr|section|article|br)>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[ \t]+/g, ' ')
        .replace(/\n\s*\n+/g, '\n')
        .trim()
    ).slice(0, 45000);

    const prefix =
      precheckedCount > 0
        ? `[x] Pre-selected: Detected ${precheckedCount} pre-checked checkbox(es) on this page.\n\n`
        : '';

    return new Response(
      JSON.stringify({
        title: pageTitle,
        url: parsedTarget.toString(),
        precheckedCount,
        text: `${prefix}${cleaned}`
      }),
      { status: 200, headers: CORS_HEADERS }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        error: err instanceof Error ? err.message : 'Failed to fetch target URL'
      }),
      { status: 502, headers: CORS_HEADERS }
    );
  }
}
