/**
 * Amaras Tour — Stage 4 Checkout Module
 * - 100% immediate prepayment across Tours, Transfers, Hourly Rental, Hotels & Apartments
 * - Apple Pay, Google Pay, Card (ArCa / Visa / Mastercard / MIR) selector + PaymentRequest hooks
 * - Hosting endpoint delivery (/api/create-order) + instant local admin order logging & WhatsApp/Telegram operator handoff
 */
(function (global) {
  'use strict';

  var CHECKOUT_I18N = {
    RU: {
      applePayBtn: 'Оплатить 100% через Apple Pay',
      googlePayBtn: 'Оплатить 100% через Google Pay',
      cardPayBtn: 'Оплатить 100% картой онлайн',
      applePayLabel: 'Apple Pay (100%)',
      googlePayLabel: 'Google Pay (100%)',
      cardPayLabel: 'Карта (ArCa / Visa / MC / МИР)',
      errRequired: 'Пожалуйста, укажите имя, телефон и Email для получения ваучера.',
      processing: 'Оформление заказа...',
      copied: 'Детали заказа скопированы!',
      guestsUnit: 'чел.',
      prepayWord: 'Предоплата 100%',
      methodWord: 'Способ оплаты',
      orderGreeting: 'Здравствуйте! Оформлен заказ на сайте Amaras Tour (100% оплата):',
      clientWord: 'Клиент',
      dateWord: 'Дата',
      totalWord: 'К оплате (100%)',
      servicesWord: 'Услуги',
      commentWord: 'Комментарий',
      defaultDate: 'Уточняется'
    },
    ENG: {
      applePayBtn: 'Pay 100% with Apple Pay',
      googlePayBtn: 'Pay 100% with Google Pay',
      cardPayBtn: 'Pay 100% by Card Online',
      applePayLabel: 'Apple Pay (100%)',
      googlePayLabel: 'Google Pay (100%)',
      cardPayLabel: 'Card (ArCa / Visa / MC / MIR)',
      errRequired: 'Please enter your name, phone, and email to receive your booking voucher.',
      processing: 'Processing order...',
      copied: 'Order details copied!',
      guestsUnit: 'pax',
      prepayWord: '100% Prepayment',
      methodWord: 'Payment method',
      orderGreeting: 'Hello! New order placed on Amaras Tour (100% payment):',
      clientWord: 'Client',
      dateWord: 'Date',
      totalWord: 'Total (100%)',
      servicesWord: 'Services',
      commentWord: 'Notes',
      defaultDate: 'Flexible'
    },
    HY: {
      applePayBtn: 'Վճարել 100% Apple Pay-ով',
      googlePayBtn: 'Վճարել 100% Google Pay-ով',
      cardPayBtn: 'Վճարել 100% քարտով առցանց',
      applePayLabel: 'Apple Pay (100%)',
      googlePayLabel: 'Google Pay (100%)',
      cardPayLabel: 'Քարտ (ArCa / Visa / MC / МИР)',
      errRequired: 'Խնդրում ենք լրացնել անունը, հեռախոսահամարը և Email-ը՝ վաուչերը ստանալու համար:',
      processing: 'Պատվերի ձևակերպում...',
      copied: 'Պատվերի տվյալները պատճենվեցին:',
      guestsUnit: 'անձ',
      prepayWord: 'Կանխավճար 100%',
      methodWord: 'Վճարման եղանակ',
      orderGreeting: 'Բարև Ձեզ: Նոր պատվեր Amaras Tour կայքից (100% վճարում)՝',
      clientWord: 'Հաճախորդ',
      dateWord: 'Ամսաթիվ',
      totalWord: 'Ընդամենը (100%)',
      servicesWord: 'Ծառայություններ',
      commentWord: 'Մեկնաբանություն',
      defaultDate: 'Ճշտվում է'
    }
  };

  var state = {
    paymentMethod: 'card', // 'apple_pay' | 'google_pay' | 'card'
    lastOrder: null,
    isSubmitting: false
  };

  function getLang() {
    var l = global.currentLang;
    if (!l && typeof localStorage !== 'undefined') {
      try { l = localStorage.getItem('amaras_preferred_lang'); } catch (e) { }
    }
    return (l === 'ENG' || l === 'HY') ? l : 'RU';
  }

  function getCurrency() {
    if (typeof localStorage !== 'undefined') {
      try { return localStorage.getItem('amaras_currency') || 'AMD'; } catch (e) { }
    }
    return 'AMD';
  }

  function formatMoney(amountAmd) {
    if (typeof global.formatCurrencyPrice === 'function') {
      return global.formatCurrencyPrice(amountAmd);
    }
    return Math.round(amountAmd || 0).toLocaleString('ru-RU') + ' ֏';
  }

  function itemSubtotal(item) {
    if (typeof global.calcCartItemSubtotal === 'function') {
      return global.calcCartItemSubtotal(item);
    }
    if (typeof item.adults === 'number') {
      return ((item.adults || 0) + (item.children || 0) * 0.5) * (item.price || 0);
    }
    return (item.price || 0) * (item.quantity || 1);
  }

  function itemGuests(item) {
    if (typeof global.calcCartItemGuests === 'function') {
      return global.calcCartItemGuests(item);
    }
    if (typeof item.adults === 'number') {
      return (item.adults || 0) + (item.children || 0) + (item.infants || 0);
    }
    return item.quantity || 1;
  }

  function computeCheckoutTotals(cartItems) {
    var list = Array.isArray(cartItems) ? cartItems : [];
    var totalGuests = 0;
    var totalAmd = 0;
    for (var i = 0; i < list.length; i++) {
      totalGuests += itemGuests(list[i]);
      totalAmd += itemSubtotal(list[i]);
    }
    totalAmd = Math.round(totalAmd);
    return {
      itemCount: list.length,
      totalGuests: totalGuests,
      totalAmd: totalAmd,
      prepaymentPercent: 100,
      payableNowAmd: totalAmd
    };
  }

  function buildOrderPayload(opts) {
    var o = opts || {};
    var items = (Array.isArray(o.items) ? o.items : []).map(function (it) {
      return {
        id: it.id || '',
        tourId: it.tourId || it.id || '',
        title: it.title || '',
        route: it.route || '',
        date: it.date || '',
        guideLang: it.guideLang || '',
        metaNote: it.metaNote || '',
        quantity: itemGuests(it),
        priceAmd: Math.round(it.price || 0),
        subtotalAmd: Math.round(itemSubtotal(it))
      };
    });
    return {
      orderId: o.orderId || ('AMR-' + Date.now().toString().slice(-6)),
      prepaymentPercent: 100,
      paymentMethod: o.paymentMethod || 'card',
      currency: o.currency || getCurrency(),
      totalAmd: Math.round(o.totalAmd || 0),
      travelDate: o.travelDate || '',
      comment: o.comment || '',
      customer: {
        name: (o.customer && o.customer.name) ? String(o.customer.name).trim() : '',
        phone: (o.customer && o.customer.phone) ? String(o.customer.phone).trim() : '',
        email: (o.customer && o.customer.email) ? String(o.customer.email).trim() : ''
      },
      items: items,
      paymentToken: o.paymentToken || null
    };
  }

  function getMethodLabel(method, lang) {
    var t = CHECKOUT_I18N[lang || getLang()] || CHECKOUT_I18N.RU;
    if (method === 'apple_pay') return t.applePayLabel;
    if (method === 'google_pay') return t.googlePayLabel;
    return t.cardPayLabel;
  }

  function formatOperatorMessage(order, lang) {
    var l = lang || getLang();
    var t = CHECKOUT_I18N[l] || CHECKOUT_I18N.RU;
    var itemsStr = (order.items || []).map(function (it, idx) {
      var meta = it.metaNote ? (' (' + it.metaNote + ')') : '';
      return (idx + 1) + '. ' + it.title + meta + ' — ' + (it.quantity || 1) + ' ' + t.guestsUnit + ' = ' + formatMoney(it.subtotalAmd || it.priceAmd || 0);
    }).join('\n');

    var lines = [
      t.orderGreeting,
      'ID: ' + order.orderId,
      t.prepayWord + ' | ' + t.methodWord + ': ' + getMethodLabel(order.paymentMethod, l),
      t.totalWord + ': ' + formatMoney(order.totalAmd),
      t.clientWord + ': ' + order.customer.name + ' | ' + order.customer.phone + (order.customer.email ? (' | ' + order.customer.email) : ''),
      t.dateWord + ': ' + (order.travelDate || t.defaultDate)
    ];
    if (order.comment) lines.push(t.commentWord + ': ' + order.comment);
    lines.push('');
    lines.push(t.servicesWord + ':');
    lines.push(itemsStr);
    return lines.join('\n');
  }

  function getConfig() {
    if (typeof global.getAmarasPaymentConfig === 'function') {
      return global.getAmarasPaymentConfig();
    }
    return global.AMARAS_PAYMENT_CONFIG || {
      prepaymentPercent: 100,
      endpointUrl: '',
      paymentProvider: 'arca',
      methods: { apple_pay: true, google_pay: true, card: true },
      operator: { whatsappPhone: '37499250525', telegramUsername: 'amarastour', email: 'info@amaras.am' }
    };
  }

  function getCartItemsSafe() {
    if (typeof global.getCart === 'function') return global.getCart();
    if (typeof localStorage !== 'undefined') {
      try { return JSON.parse(localStorage.getItem('amaras_cart_items') || '[]'); } catch (e) { }
    }
    return [];
  }

  function selectPaymentMethod(method) {
    if (method !== 'apple_pay' && method !== 'google_pay' && method !== 'card') {
      method = 'card';
    }
    state.paymentMethod = method;
    updateCheckoutUI();
  }

  function updateCheckoutUI() {
    if (typeof document === 'undefined') return;
    var lang = getLang();
    var t = CHECKOUT_I18N[lang] || CHECKOUT_I18N.RU;
    var cfg = getConfig();
    var cart = getCartItemsSafe();
    var totals = computeCheckoutTotals(cart);

    // Toggle method options visibility per admin config
    var methodsWrap = document.getElementById('cartPaymentMethods');
    if (methodsWrap) {
      methodsWrap.querySelectorAll('[data-pay-method]').forEach(function (card) {
        var m = card.getAttribute('data-pay-method');
        var enabled = cfg.methods ? (cfg.methods[m] !== false) : true;
        card.style.display = enabled ? '' : 'none';
        card.classList.toggle('is-selected', m === state.paymentMethod);
        var radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = (m === state.paymentMethod);
      });
    }

    var totalStr = formatMoney(totals.payableNowAmd);
    var prepayAmtEl = document.getElementById('cartPrepayAmount');
    if (prepayAmtEl) prepayAmtEl.textContent = totalStr;

    var payBtn = document.getElementById('btnCartPayOnline');
    if (payBtn) {
      payBtn.classList.remove('is-apple', 'is-google', 'is-card');
      if (state.paymentMethod === 'apple_pay') {
        payBtn.classList.add('is-apple');
        payBtn.innerHTML =
          '<img src="assets/pay_method_logo/apple-pay.svg" alt="Apple Pay" class="amaras-pay-btn-logo is-invert" />' +
          '<span>' + t.applePayBtn + ' — ' + totalStr + '</span>';
      } else if (state.paymentMethod === 'google_pay') {
        payBtn.classList.add('is-google');
        payBtn.innerHTML =
          '<img src="assets/pay_method_logo/google-pay.svg" alt="Google Pay" class="amaras-pay-btn-logo" />' +
          '<span>' + t.googlePayBtn + ' — ' + totalStr + '</span>';
      } else {
        payBtn.classList.add('is-card');
        payBtn.innerHTML =
          '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>' +
          '<span>' + t.cardPayBtn + ' — ' + totalStr + '</span>';
      }
    }

    syncSecondaryLinks(cart, totals, lang, cfg);
  }

  function syncSecondaryLinks(cart, totals, lang, cfg) {
    if (typeof document === 'undefined') return;
    var tgBtn = document.getElementById('btnCartTelegram');
    if (!tgBtn) return;

    var nameEl = document.getElementById('cartInputName');
    var phoneEl = document.getElementById('cartInputPhone');
    var emailEl = document.getElementById('cartInputEmail');
    var dateEl = document.getElementById('cartInputDate');
    var commentEl = document.getElementById('cartInputComment');

    var previewOrder = buildOrderPayload({
      orderId: 'AMR-DRAFT',
      customer: {
        name: (nameEl && nameEl.value.trim()) || (lang === 'ENG' ? 'Guest' : (lang === 'HY' ? 'Հյուր' : 'Гость')),
        phone: (phoneEl && phoneEl.value.trim()) || '',
        email: (emailEl && emailEl.value.trim()) || ''
      },
      items: cart,
      totalAmd: totals.totalAmd,
      currency: getCurrency(),
      paymentMethod: state.paymentMethod,
      travelDate: dateEl ? dateEl.value : '',
      comment: commentEl ? commentEl.value.trim() : ''
    });
    var msg = formatOperatorMessage(previewOrder, lang);
    var tgUser = (cfg.operator && cfg.operator.telegramUsername) || 'amarastour';
    tgBtn.href = 'https://t.me/' + tgUser + '?text=' + encodeURIComponent(msg);
  }

  function saveOrderLocally(payload, isPaidOnline) {
    if (typeof localStorage === 'undefined') return;
    try {
      var orders = JSON.parse(localStorage.getItem('amaras_admin_orders') || '[]');
      var entry = {
        id: payload.orderId,
        clientName: payload.customer.name,
        clientPhone: payload.customer.phone,
        clientEmail: payload.customer.email || '',
        serviceName: payload.items.map(function (i) { return i.title; }).join(', '),
        category: 'Онлайн-заказ (100%)',
        date: payload.travelDate || new Date().toISOString().split('T')[0],
        createdAt: new Date().toISOString().split('T')[0],
        guests: payload.items.reduce(function (s, i) { return s + (i.quantity || 1); }, 0),
        totalAmd: payload.totalAmd,
        prepaymentPercent: 100,
        paymentMethod: payload.paymentMethod,
        status: isPaidOnline ? 'confirmed' : 'new',
        notes: payload.comment || '',
        source: isPaidOnline ? ('Online (' + payload.paymentMethod + ')') : 'Website Cart (100%)'
      };
      orders.unshift(entry);
      localStorage.setItem('amaras_admin_orders', JSON.stringify(orders));
    } catch (e) { }
  }

  async function tryBrowserWalletToken(payload, cfg) {
    // Only engage PaymentRequest on live HTTPS hosting when an endpoint is configured
    if (!cfg.endpointUrl || typeof global.location === 'undefined' || global.location.protocol !== 'https:') {
      return null;
    }
    if (state.paymentMethod === 'apple_pay' && typeof global.ApplePaySession === 'function') {
      try {
        if (!global.ApplePaySession.canMakePayments()) return null;
      } catch (e) { return null; }
    }
    if (typeof global.PaymentRequest !== 'function') return null;

    try {
      var methodData = [];
      if (state.paymentMethod === 'google_pay') {
        methodData.push({
          supportedMethods: 'https://google.com/pay',
          data: {
            environment: cfg.googlePayEnvironment || 'PRODUCTION',
            apiVersion: 2,
            apiVersionMinor: 0,
            merchantInfo: {
              merchantId: cfg.googlePayMerchantId || cfg.merchantId || '',
              merchantName: 'Amaras Tour'
            },
            allowedPaymentMethods: [{
              type: 'CARD',
              parameters: {
                allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
                allowedCardNetworks: ['VISA', 'MASTERCARD']
              }
            }],
            transactionInfo: {
              totalPriceStatus: 'FINAL',
              totalPrice: String(payload.totalAmd),
              currencyCode: 'AMD'
            }
          }
        });
      } else {
        methodData.push({ supportedMethods: 'basic-card' });
      }
      var req = new global.PaymentRequest(methodData, {
        total: {
          label: 'Amaras Tour (100%)',
          amount: { currency: 'AMD', value: String(payload.totalAmd) }
        }
      });
      var canPay = await req.canMakePayment();
      if (!canPay) return null;
      var resp = await req.show();
      await resp.complete('success');
      return { methodName: resp.methodName, details: resp.details };
    } catch (e) {
      return null;
    }
  }

  function showSuccessModal(order, operatorNotified) {
    state.lastOrder = order;
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('cartOrderSuccessModal');
    if (!modal) return;
    var lang = getLang();
    var cfg = getConfig();

    var idEl = document.getElementById('orderSuccessId');
    var totalEl = document.getElementById('orderSuccessTotal');
    var methodEl = document.getElementById('orderSuccessMethod');
    var waBtn = document.getElementById('orderSuccessWaBtn');
    var tgBtn = document.getElementById('orderSuccessTgBtn');

    if (idEl) idEl.textContent = order.orderId;
    if (totalEl) totalEl.textContent = formatMoney(order.totalAmd) + ' (100%)';
    if (methodEl) methodEl.textContent = getMethodLabel(order.paymentMethod, lang);

    var msg = formatOperatorMessage(order, lang);
    var waPhone = (cfg.operator && cfg.operator.whatsappPhone) || '37499250525';
    var tgUser = (cfg.operator && cfg.operator.telegramUsername) || 'amarastour';
    if (waBtn) waBtn.href = 'https://wa.me/' + waPhone + '?text=' + encodeURIComponent(msg);
    if (tgBtn) tgBtn.href = 'https://t.me/' + tgUser + '?text=' + encodeURIComponent(msg);

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeOrderSuccessModal() {
    if (typeof document === 'undefined') return;
    var modal = document.getElementById('cartOrderSuccessModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  function copyOrderDetails() {
    if (!state.lastOrder) return;
    var msg = formatOperatorMessage(state.lastOrder, getLang());
    var t = CHECKOUT_I18N[getLang()] || CHECKOUT_I18N.RU;
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(msg).then(function () {
        if (global.AmarasToast && global.AmarasToast.show) {
          global.AmarasToast.show(t.copied, 'success');
        }
      }).catch(function () { });
    }
  }

  async function processOnlineCheckout() {
    if (state.isSubmitting) return;
    var lang = getLang();
    var t = CHECKOUT_I18N[lang] || CHECKOUT_I18N.RU;
    var cart = getCartItemsSafe();
    if (!cart.length) return;

    var nameEl = document.getElementById('cartInputName');
    var phoneEl = document.getElementById('cartInputPhone');
    var emailEl = document.getElementById('cartInputEmail');
    var dateEl = document.getElementById('cartInputDate');
    var commentEl = document.getElementById('cartInputComment');

    [nameEl, phoneEl, emailEl].forEach(function (el) {
      if (el) el.classList.remove('is-invalid');
    });

    var name = nameEl ? nameEl.value.trim() : '';
    var phone = phoneEl ? phoneEl.value.trim() : '';
    var email = emailEl ? emailEl.value.trim() : '';
    var valid = true;

    if (!name) { valid = false; if (nameEl) nameEl.classList.add('is-invalid'); }
    if (!phone) { valid = false; if (phoneEl) phoneEl.classList.add('is-invalid'); }
    if (!email || email.indexOf('@') === -1) { valid = false; if (emailEl) emailEl.classList.add('is-invalid'); }

    if (!valid) {
      if (global.AmarasToast && global.AmarasToast.show) {
        global.AmarasToast.show(t.errRequired, 'error');
      } else if (typeof global.alert === 'function') {
        global.alert(t.errRequired);
      }
      return;
    }

    var totals = computeCheckoutTotals(cart);
    var cfg = getConfig();
    var orderId = 'AMR-' + Math.floor(100000 + Math.random() * 900000);

    var payload = buildOrderPayload({
      orderId: orderId,
      customer: { name: name, phone: phone, email: email },
      items: cart,
      totalAmd: totals.totalAmd,
      currency: getCurrency(),
      paymentMethod: state.paymentMethod,
      travelDate: dateEl ? dateEl.value : '',
      comment: commentEl ? commentEl.value.trim() : ''
    });

    state.isSubmitting = true;
    var payBtn = document.getElementById('btnCartPayOnline');
    if (payBtn) payBtn.disabled = true;

    try {
      var walletToken = await tryBrowserWalletToken(payload, cfg);
      if (walletToken) payload.paymentToken = walletToken;

      var deliveredRemote = false;
      if (cfg.endpointUrl && typeof global.fetch === 'function') {
        var resp = await global.fetch(cfg.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (resp && resp.ok) {
          var resData = await resp.json();
          deliveredRemote = Boolean(resData.ok);
          saveOrderLocally(payload, Boolean(walletToken || resData.paymentUrl));
          if (resData.paymentUrl) {
            if (typeof global.saveCart === 'function') global.saveCart([]);
            global.location.href = resData.paymentUrl;
            return;
          }
          if (typeof global.saveCart === 'function') global.saveCart([]);
          if (typeof global.renderCartPage === 'function') global.renderCartPage();
          showSuccessModal(payload, Boolean(resData.operatorNotified));
          return;
        }
      }

      // GitHub Pages / Offline fallback: save locally for Admin + show operator confirmation modal
      saveOrderLocally(payload, Boolean(walletToken));
      if (typeof global.saveCart === 'function') global.saveCart([]);
      if (typeof global.renderCartPage === 'function') global.renderCartPage();
      showSuccessModal(payload, deliveredRemote);
    } finally {
      state.isSubmitting = false;
      if (payBtn) payBtn.disabled = false;
    }
  }

  function bindInputs() {
    if (typeof document === 'undefined') return;
    ['cartInputName', 'cartInputPhone', 'cartInputEmail', 'cartInputDate', 'cartInputComment'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', function () {
          el.classList.remove('is-invalid');
          syncSecondaryLinks(getCartItemsSafe(), computeCheckoutTotals(getCartItemsSafe()), getLang(), getConfig());
        });
      }
    });

    global.addEventListener('amarasCurrencyChanged', updateCheckoutUI);
  }

  function onLangChange() {
    updateCheckoutUI();
    if (state.lastOrder) {
      var modal = document.getElementById('cartOrderSuccessModal');
      if (modal && modal.style.display === 'flex') {
        showSuccessModal(state.lastOrder, false);
      }
    }
  }

  function init() {
    if (typeof document === 'undefined') return;
    if (!document.getElementById('cartPageContainer')) return;
    bindInputs();
    updateCheckoutUI();
  }

  global.AmarasCheckoutStage4 = {
    computeCheckoutTotals: computeCheckoutTotals,
    buildOrderPayload: buildOrderPayload,
    formatOperatorMessage: formatOperatorMessage,
    selectPaymentMethod: selectPaymentMethod,
    processOnlineCheckout: processOnlineCheckout,
    updateCheckoutUI: updateCheckoutUI,
    closeOrderSuccessModal: closeOrderSuccessModal,
    copyOrderDetails: copyOrderDetails,
    onLangChange: onLangChange,
    state: state
  };

  global.selectCartPaymentMethod = selectPaymentMethod;
  global.processAmarasOnlineCheckout = processOnlineCheckout;
  global.closeCartOrderSuccessModal = closeOrderSuccessModal;
  global.copyAmarasOrderDetails = copyOrderDetails;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
