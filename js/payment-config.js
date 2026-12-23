/**
 * Amaras Tour — Payment & Operator Delivery Configuration
 * Supports 100% online prepayment (Apple Pay, Google Pay, ArCa/Visa/Mastercard/MIR)
 * and hosting endpoint configuration (/api/create-order) with admin localStorage overrides.
 */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'amaras_payment_config';

  function detectDefaultEndpoint(path) {
    try {
      if (typeof window !== 'undefined' && window.location && window.location.hostname) {
        var host = window.location.hostname.toLowerCase();
        if (host === 'amarastour.com' || host === 'www.amarastour.com' || host.endsWith('.vercel.app')) {
          return path;
        }
      }
    } catch (e) {}
    return '';
  }

  var DEFAULT_CONFIG = {
    prepaymentPercent: 100,
    endpointUrl: detectDefaultEndpoint('/api/create-order'), // Auto-enables '/api/create-order' on amarastour.com & Vercel; empty on GitHub Pages
    orderStatusEndpointUrl: detectDefaultEndpoint('/api/order-status'),
    paymentProvider: 'idbank', // 'idbank' (ArCa/Visa/MC/ApplePay/GooglePay)
    mirProvider: 'vtb', // 'vtb' (MIR cards via VTB Bank Armenia)
    merchantId: '',
    applePayMerchantId: '',
    googlePayMerchantId: '',
    googlePayEnvironment: 'PRODUCTION',
    methods: {
      apple_pay: true,
      google_pay: true,
      card: true,
      mir: true
    },
    operator: {
      whatsappPhone: '37499250525',
      telegramUsername: 'amarastour',
      email: 'info@amarastour.com'
    }
  };

  function deepMergeConfig(base, override) {
    var out = {
      prepaymentPercent: 100, // Always 100% upfront per policy
      endpointUrl: (override && typeof override.endpointUrl === 'string') ? override.endpointUrl.trim() : base.endpointUrl,
      paymentProvider: (override && override.paymentProvider) ? String(override.paymentProvider) : base.paymentProvider,
      merchantId: (override && typeof override.merchantId === 'string') ? override.merchantId.trim() : base.merchantId,
      applePayMerchantId: (override && typeof override.applePayMerchantId === 'string') ? override.applePayMerchantId.trim() : base.applePayMerchantId,
      googlePayMerchantId: (override && typeof override.googlePayMerchantId === 'string') ? override.googlePayMerchantId.trim() : base.googlePayMerchantId,
      googlePayEnvironment: (override && override.googlePayEnvironment) ? String(override.googlePayEnvironment) : base.googlePayEnvironment,
      methods: Object.assign({}, base.methods, (override && override.methods) || {}),
      operator: Object.assign({}, base.operator, (override && override.operator) || {})
    };
    return out;
  }

  function getAmarasPaymentConfig() {
    var stored = null;
    if (typeof localStorage !== 'undefined') {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) stored = JSON.parse(raw);
      } catch (e) {
        stored = null;
      }
    }
    var merged = deepMergeConfig(DEFAULT_CONFIG, stored);
    global.AMARAS_PAYMENT_CONFIG = merged;
    return merged;
  }

  function saveAmarasPaymentConfig(partial) {
    var current = getAmarasPaymentConfig();
    var next = deepMergeConfig(current, partial);
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (e) { }
    }
    global.AMARAS_PAYMENT_CONFIG = next;
    return next;
  }

  global.AMARAS_PAYMENT_CONFIG = getAmarasPaymentConfig();
  global.getAmarasPaymentConfig = getAmarasPaymentConfig;
  global.saveAmarasPaymentConfig = saveAmarasPaymentConfig;
})(typeof window !== 'undefined' ? window : globalThis);
