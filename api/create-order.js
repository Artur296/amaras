/**
 * Amaras Tour — Serverless Order & 100% Online Payment API Handler
 * Compatible with Vercel / Netlify / Node.js HTTP hosting.
 *
 * Environment variables for live hosting:
 * - TELEGRAM_BOT_TOKEN   : Bot token to alert operators immediately
 * - TELEGRAM_CHAT_ID     : Operator/group Telegram chat ID
 * - OPERATOR_WEBHOOK_URL : Optional external CRM / webhook endpoint
 * - PAYMENT_GATEWAY_URL  : Acquiring gateway endpoint (ArCa / Ameriabank / IDBank / Stripe)
 * - MERCHANT_ID          : Merchant identifier from your bank
 * - MERCHANT_SECRET      : API secret / password for gateway signature
 */

const VALID_METHODS = ['apple_pay', 'google_pay', 'card'];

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
    ? 'Apple Pay'
    : (order.paymentMethod === 'google_pay' ? 'Google Pay' : 'Card (ArCa/Visa/MC/MIR)');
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

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    if (typeof res.setHeader === 'function') {
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    return sendJson(res, 200, { ok: true });
  }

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

  if (!customer.name || !String(customer.name).trim()) {
    return sendJson(res, 400, { ok: false, error: 'Customer name is required' });
  }
  if (!customer.phone || !String(customer.phone).trim()) {
    return sendJson(res, 400, { ok: false, error: 'Customer phone is required' });
  }
  if (items.length === 0) {
    return sendJson(res, 400, { ok: false, error: 'Order items cannot be empty' });
  }
  if (!Number.isFinite(totalAmd) || totalAmd <= 0) {
    return sendJson(res, 400, { ok: false, error: 'Valid positive totalAmd is required' });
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

  // Acquiring handoff hook (ArCa / Ameriabank / IDBank / Stripe)
  let paymentUrl = '';
  if (process.env.PAYMENT_GATEWAY_URL && process.env.MERCHANT_ID && typeof fetch === 'function') {
    try {
      const gwResp = await fetch(process.env.PAYMENT_GATEWAY_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': process.env.MERCHANT_SECRET ? ('Bearer ' + process.env.MERCHANT_SECRET) : ''
        },
        body: JSON.stringify({
          merchantId: process.env.MERCHANT_ID,
          orderId,
          amountAmd: normalizedOrder.totalAmd,
          paymentMethod,
          prepaymentPercent: 100
        })
      });
      if (gwResp && gwResp.ok) {
        const gwJson = await gwResp.json();
        paymentUrl = gwJson.paymentUrl || gwJson.formUrl || gwJson.redirectUrl || '';
      }
    } catch (e) { }
  }

  return sendJson(res, 200, {
    ok: true,
    orderId,
    prepaymentPercent: 100,
    paymentMethod,
    totalAmd: normalizedOrder.totalAmd,
    paymentUrl,
    operatorNotified
  });
};
