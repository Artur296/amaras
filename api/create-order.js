/**
 * Amaras Tour — Serverless Order & 100% Online Payment API Handler
 * Compatible with Vercel / Netlify / Node.js HTTP hosting.
 *
 * Environment variables for live hosting:
 * - TELEGRAM_BOT_TOKEN   : Bot token to alert operators immediately
 * - TELEGRAM_CHAT_ID     : Operator/group Telegram chat ID
 * - OPERATOR_WEBHOOK_URL : Optional external CRM / webhook endpoint
 * - IDBANK_API_URL       : IDBank / ArCa EPG REST base URL (ArCa, Visa, Mastercard, Apple Pay, Google Pay)
 * - IDBANK_USERNAME      : Merchant API login (userName) issued by IDBank
 * - IDBANK_PASSWORD      : Merchant API password issued by IDBank
 * - VTB_API_URL          : VTB Bank Armenia vPOS REST base URL (https://payment.vtb.am/payment/rest or https://vtbam.rbsuat.com/payment/rest)
 * - VTB_USERNAME         : Merchant API login (userName) issued by VTB Bank
 * - VTB_PASSWORD         : Merchant API password issued by VTB Bank
 * - VTB_TOKEN            : Optional VTB open token (alternative to VTB_USERNAME/VTB_PASSWORD)
 */

const VALID_METHODS = ['apple_pay', 'google_pay', 'card', 'mir'];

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

function formatTelegramText(order) {
  const methodLabel = order.paymentMethod === 'apple_pay'
    ? 'Apple Pay (IDBank)'
    : (order.paymentMethod === 'google_pay'
      ? 'Google Pay (IDBank)'
      : (order.paymentMethod === 'mir' ? 'МИР (ВТБ Банк)' : 'Card (ArCa/Visa/MC • IDBank)'));
  const itemsLines = (order.items || []).map((item, idx) => {
    const qty = item.quantity || 1;
    const price = Math.round(item.subtotalAmd || item.price || 0).toLocaleString('en-US');
    const meta = item.metaNote ? ` (${item.metaNote})` : '';
    return `${idx + 1}. ${item.title}${meta} x${qty} — ${price} AMD`;
  }).join('\n');

  return [
    `🔔 NEW AMARAS ORDER: ${order.orderId}`,
    `Prepayment: 100% | Method: ${methodLabel}`,
    `Total: ${Math.round(order.totalAmd).toLocaleString('en-US')} AMD (${order.currency || 'AMD'})`,
    `Client: ${order.customer.name} | ${order.customer.phone}`,
    order.customer.email ? `Email: ${order.customer.email}` : '',
    order.travelDate ? `Date: ${order.travelDate}` : '',
    order.comment ? `Notes: ${order.comment}` : '',
    '',
    'Services:',
    itemsLines
  ].filter(Boolean).join('\n');
}

function getAllowedOrigin(req) {
  const origin = (req && req.headers && req.headers.origin) || '';
  if (/^https:\/\/(www\.)?amarastour\.com$/i.test(origin)) return origin;
  if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) return origin;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return origin;
  return 'https://amarastour.com';
}

function setCorsHeaders(req, res, methods) {
  if (typeof res.setHeader === 'function') {
    res.setHeader('Access-Control-Allow-Origin', getAllowedOrigin(req));
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', methods);
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    setCorsHeaders(req, res, 'POST, OPTIONS');
    return sendJson(res, 200, { ok: true });
  }
  setCorsHeaders(req, res, 'POST, OPTIONS');

  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  let body;
  try {
    body = await parseJsonBody(req);
  } catch (err) {
    return sendJson(res, 400, { ok: false, error: 'Invalid JSON payload' });
  }

  const customer = body && body.customer ? body.customer : {};
  const items = Array.isArray(body && body.items) ? body.items : [];
  const totalAmd = Number(body && body.totalAmd);
  const paymentMethod = String((body && body.paymentMethod) || 'card');
  const prepaymentPercent = Number(body && body.prepaymentPercent);

  const customerName = String(customer.name || '').trim();
  const customerPhone = String(customer.phone || '').trim();
  const customerEmail = String(customer.email || '').trim().toLowerCase();
  const phoneDigits = customerPhone.replace(/\D/g, '');
  const blockedDomains = ['example.com', 'example.org', 'test.com', 'test.ru', 'domain.com', 'mailinator.com', 'tempmail.com', '10minutemail.com', 'guerrillamail.com', 'yopmail.com', 'trashmail.com', 'fakeinbox.com', 'asd.com', 'qwe.com', 'aaa.ru'];

  if (!customerName || customerName.replace(/[^a-zA-Zа-яА-ЯёЁ\u0531-\u058F]/g, '').length < 2) {
    return sendJson(res, 400, { ok: false, error: 'Valid customer name is required' });
  }
  if (!phoneDigits || phoneDigits.length < 8 || phoneDigits.length > 15 || /^(\d)\1+$/.test(phoneDigits)) {
    return sendJson(res, 400, { ok: false, error: 'Valid customer phone is required' });
  }
  if (customerEmail) {
    const emailDomain = customerEmail.split('@')[1] || '';
    if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(customerEmail) || blockedDomains.includes(emailDomain)) {
      return sendJson(res, 400, { ok: false, error: 'Valid customer email is required' });
    }
  }
  if (items.length === 0) {
    return sendJson(res, 400, { ok: false, error: 'Order items cannot be empty' });
  }
  if (!Number.isFinite(totalAmd) || totalAmd <= 0 || totalAmd > 50000000) {
    return sendJson(res, 400, { ok: false, error: 'Valid positive totalAmd is required' });
  }
  let computedSum = 0;
  for (let i = 0; i < items.length; i++) {
    const it = items[i] || {};
    const qty = Number(it.quantity || 1);
    const sub = Number(it.subtotalAmd !== undefined ? it.subtotalAmd : (Number(it.price || 0) * qty));
    if (!it.title || !Number.isFinite(qty) || qty < 1 || !Number.isFinite(sub) || sub <= 0) {
      return sendJson(res, 400, { ok: false, error: 'Invalid item pricing or quantity' });
    }
    computedSum += sub;
  }
  if (Math.abs(computedSum - totalAmd) > Math.max(100, computedSum * 0.25)) {
    return sendJson(res, 400, { ok: false, error: 'Order total mismatch' });
  }
  if (!VALID_METHODS.includes(paymentMethod)) {
    return sendJson(res, 400, { ok: false, error: 'Unsupported paymentMethod' });
  }
  if (prepaymentPercent !== 100) {
    return sendJson(res, 400, { ok: false, error: 'prepaymentPercent must be 100' });
  }

  const orderId = (body.orderId && String(body.orderId).trim()) || ('AMR-' + Date.now().toString().slice(-6));
  const normalizedOrder = {
    orderId,
    prepaymentPercent: 100,
    paymentMethod,
    currency: String(body.currency || 'AMD'),
    totalAmd: Math.round(totalAmd),
    travelDate: String(body.travelDate || ''),
    comment: String(body.comment || ''),
    customer: {
      name: String(customer.name).trim(),
      phone: String(customer.phone).trim(),
      email: String(customer.email || '').trim()
    },
    items,
    paymentTokenPresent: Boolean(body.paymentToken),
    createdAt: new Date().toISOString()
  };

  let operatorNotified = false;
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (botToken && chatId && typeof fetch === 'function') {
    try {
      const tgResp = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: formatTelegramText(normalizedOrder)
        })
      });
      if (tgResp && tgResp.ok) operatorNotified = true;
    } catch (e) { }
  }

  const webhookUrl = process.env.OPERATOR_WEBHOOK_URL;
  if (webhookUrl && typeof fetch === 'function') {
    try {
      const whResp = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(normalizedOrder)
      });
      if (whResp && whResp.ok) operatorNotified = true;
    } catch (e) { }
  }

  // Payment Gateway Routing:
  // - 'mir' -> VTB Bank Armenia vPOS
  // - 'apple_pay' | 'google_pay' | 'card' (ArCa/Visa/Mastercard) -> IDBank vPOS
  const provider = paymentMethod === 'mir' ? 'vtb' : 'idbank';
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
  let paymentUrl = '';
  let gatewayOrderId = '';
  let mode = 'telegram_only';

  if (hasGatewayCreds && typeof fetch === 'function') {
    const epgBase = epgRawUrl.replace(/\/+$/, '').replace(/\/register\.do$/i, '');
    const orderNumber = orderId.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 32) || ('AMR' + Date.now());
    const langMap = { RU: 'ru', ENG: 'en', EN: 'en', HY: 'hy', AM: 'hy', FR: 'fr', DE: 'de', IT: 'it', ES: 'es' };
    const epgLang = langMap[String(body.language || 'RU').toUpperCase()] || 'ru';
    const rawOrigin = String(body.originUrl || (req.headers && (req.headers.origin || (req.headers.host ? 'https://' + req.headers.host : ''))) || 'https://amarastour.com');
    const safeOrigin = /^https?:\/\/[^/]+/i.test(rawOrigin) ? rawOrigin.match(/^https?:\/\/[^/]+/i)[0] : 'https://amarastour.com';
    const returnUrl = `${safeOrigin}/cart.html?payment_return=1&provider=${provider}&orderNumber=${encodeURIComponent(orderNumber)}`;
    const failUrl = `${safeOrigin}/cart.html?payment_return=1&payment_status=fail&provider=${provider}&orderNumber=${encodeURIComponent(orderNumber)}`;
    const firstTitle = (items[0] && items[0].title) ? String(items[0].title) : 'Amaras Tour';
    const description = `Amaras Tour #${orderNumber} - ${firstTitle}`.slice(0, 250);

    const paramObj = {
      orderNumber,
      amount: String(Math.round(normalizedOrder.totalAmd) * 100), // Minor units (luma)
      currency: '051', // ISO 4217 AMD
      returnUrl,
      failUrl,
      description,
      language: epgLang,
      phone: normalizedOrder.customer.phone,
      jsonParams: JSON.stringify({
        failURL: failUrl,
        customerPhone: normalizedOrder.customer.phone,
        customerEmail: normalizedOrder.customer.email
      })
    };
    if (normalizedOrder.customer.email) {
      paramObj.email = normalizedOrder.customer.email;
    }
    if (vtbToken) {
      paramObj.token = vtbToken;
    } else {
      paramObj.userName = epgUser;
      paramObj.password = epgPassword;
    }
    if (provider === 'idbank') {
      paramObj.paymentWay = paymentMethod === 'apple_pay'
        ? 'APPLE_PAY'
        : (paymentMethod === 'google_pay' ? 'GOOGLE_PAY' : 'CARD');
    }

    const formParams = new URLSearchParams(paramObj);

    try {
      const gwResp = await fetch(`${epgBase}/register.do`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
          'Accept': 'application/json, text/javascript, */*;'
        },
        body: formParams.toString()
      });
      const gwJson = await gwResp.json();
      const isOk = gwJson && gwJson.formUrl && (gwJson.success === true || !gwJson.errorCode || String(gwJson.errorCode) === '0');
      if (isOk) {
        paymentUrl = gwJson.formUrl;
        gatewayOrderId = gwJson.orderId || '';
        mode = provider === 'vtb' ? 'vtb_vpos' : 'idbank_epg';
      } else {
        return sendJson(res, 502, {
          ok: false,
          provider,
          error: (gwJson && gwJson.errorMessage) || 'vPOS registration failed',
          errorCode: gwJson && gwJson.errorCode,
          orderId,
          operatorNotified
        });
      }
    } catch (e) {
      return sendJson(res, 502, {
        ok: false,
        error: 'Payment gateway connection error',
        orderId,
        operatorNotified
      });
    }
  }

  return sendJson(res, 200, {
    ok: true,
    mode,
    provider,
    orderId,
    gatewayOrderId,
    prepaymentPercent: 100,
    paymentMethod,
    totalAmd: normalizedOrder.totalAmd,
    paymentUrl,
    operatorNotified
  });
};
