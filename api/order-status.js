/**
 * Amaras Tour — IDBank SmartVista / ArCa EPG Order Status Verification API
 * Calls getOrderStatusExtended.do to verify payment after returnUrl redirect.
 *
 * orderStatus codes (per EPG Merchant Manual):
 *  0 = Order registered, not paid
 *  1 = Pre-authorized (two-phase)
 *  2 = Amount was deposited successfully (PAID)
 *  3 = Authorization reversed
 *  4 = Refunded
 *  5 = Authorization initiated via ACS
 *  6 = Authorization declined
 */

function sendJson(res, status, data) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(status).json(data);
  }
  res.statusCode = status;
  if (typeof res.setHeader === 'function') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
  }
  res.end(JSON.stringify(data));
}

function parseJsonBody(req) {
  if (req && req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (req && typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body));
    } catch (e) {
      return Promise.reject(new Error('Invalid JSON body'));
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function getAllowedOrigin(req) {
  const origin = (req && req.headers && req.headers.origin) || '';
  if (/^https:\/\/(www\.)?amarastour\.com$/i.test(origin)) return origin;
  if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return origin;
  return 'https://amarastour.com';
}

module.exports = async function handler(req, res) {
  if (typeof res.setHeader === 'function') {
    res.setHeader('Access-Control-Allow-Origin', getAllowedOrigin(req));
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  if (req.method === 'OPTIONS') {
    return sendJson(res, 200, { ok: true });
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  let body = {};
  if (req.method === 'POST') {
    try {
      body = await parseJsonBody(req);
    } catch (e) {
      return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
    }
  }

  const query = (req && req.query) || {};
  const orderId = String(body.orderId || query.orderId || '').trim();
  const orderNumber = String(body.orderNumber || query.orderNumber || '').trim();
  const rawLang = String(body.language || query.language || 'RU').toUpperCase();
  const langMap = { RU: 'ru', ENG: 'en', EN: 'en', HY: 'hy', AM: 'hy', FR: 'fr', DE: 'de', IT: 'it', ES: 'es' };
  const epgLang = langMap[rawLang] || 'ru';

  if (!orderId && !orderNumber) {
    return sendJson(res, 400, { ok: false, error: 'orderId or orderNumber is required' });
  }

  const provider = String(body.provider || query.provider || 'idbank').toLowerCase() === 'vtb' ? 'vtb' : 'idbank';
  const epgRawUrl = provider === 'vtb'
    ? (process.env.VTB_API_URL || '')
    : (process.env.IDBANK_API_URL || process.env.PAYMENT_GATEWAY_URL || '');
  const epgUser = provider === 'vtb'
    ? (process.env.VTB_USERNAME || '')
    : (process.env.IDBANK_USERNAME || process.env.MERCHANT_ID || '');
  const epgPassword = provider === 'vtb'
    ? (process.env.VTB_PASSWORD || '')
    : (process.env.IDBANK_PASSWORD || process.env.MERCHANT_SECRET || '');

  const vtbToken = provider === 'vtb' ? (process.env.VTB_TOKEN || '') : '';
  const hasGatewayCreds = Boolean(epgRawUrl && ((epgUser && epgPassword) || vtbToken));

  if (!hasGatewayCreds || typeof fetch !== 'function') {
    return sendJson(res, 200, {
      ok: true,
      configured: false,
      paid: false,
      provider,
      orderId,
      orderNumber
    });
  }

  const epgBase = epgRawUrl.replace(/\/+$/, '').replace(/\/(register|getOrderStatusExtended)\.do$/i, '');
  const statusParamsObj = { language: epgLang };
  if (vtbToken) {
    statusParamsObj.token = vtbToken;
  } else {
    statusParamsObj.userName = epgUser;
    statusParamsObj.password = epgPassword;
  }
  const formParams = new URLSearchParams(statusParamsObj);
  if (orderId) formParams.set('orderId', orderId);
  else formParams.set('orderNumber', orderNumber);

  try {
    const gwResp = await fetch(`${epgBase}/getOrderStatusExtended.do`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8' },
      body: formParams.toString()
    });
    const gwJson = await gwResp.json();
    const orderStatus = Number(gwJson && gwJson.orderStatus);
    const paid = orderStatus === 2;
    const amountAmd = Number.isFinite(Number(gwJson && gwJson.amount))
      ? Math.round(Number(gwJson.amount) / 100)
      : 0;

    if (paid && process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) {
      const cardInfo = (gwJson && gwJson.cardAuthInfo) || {};
      const mask = cardInfo.pan ? ` (${cardInfo.pan})` : '';
      const providerLabel = provider === 'vtb' ? 'VTB vPOS' : 'IDBank EPG';
      const text = [
        `✅ PAYMENT CONFIRMED (${providerLabel})`,
        `Order: ${gwJson.orderNumber || orderNumber || orderId}`,
        `Amount: ${amountAmd.toLocaleString('en-US')} AMD${mask}`,
        gwJson.approvalCode ? `Approval: ${gwJson.approvalCode}` : ''
      ].filter(Boolean).join('\n');
      try {
        await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: process.env.TELEGRAM_CHAT_ID, text })
        });
      } catch (e) { }
    }

    return sendJson(res, 200, {
      ok: true,
      configured: true,
      paid,
      orderStatus,
      orderNumber: (gwJson && gwJson.orderNumber) || orderNumber,
      orderId: orderId || (gwJson && gwJson.orderId) || '',
      amountAmd,
      actionCode: gwJson && gwJson.actionCode,
      actionCodeDescription: (gwJson && gwJson.actionCodeDescription) || '',
      errorCode: gwJson && gwJson.errorCode,
      errorMessage: (gwJson && gwJson.errorMessage) || ''
    });
  } catch (err) {
    return sendJson(res, 502, {
      ok: false,
      error: 'Failed to verify payment status with IDBank'
    });
  }
};
