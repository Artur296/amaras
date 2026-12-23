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
      cardPayBtn: 'Оплатить 100% картой (IDBank)',
      mirPayBtn: 'Оплатить 100% картой МИР (ВТБ)',
      applePayLabel: 'Apple Pay (100% • IDBank)',
      googlePayLabel: 'Google Pay (100% • IDBank)',
      cardPayLabel: 'Карта (ArCa / Visa / MC • IDBank)',
      mirPayLabel: 'Карта МИР (ВТБ Банк)',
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
      cardPayBtn: 'Pay 100% by Card (IDBank)',
      mirPayBtn: 'Pay 100% with MIR (VTB Bank)',
      applePayLabel: 'Apple Pay (100% • IDBank)',
      googlePayLabel: 'Google Pay (100% • IDBank)',
      cardPayLabel: 'Card (ArCa / Visa / MC • IDBank)',
      mirPayLabel: 'MIR Card (VTB Bank)',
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
      cardPayBtn: 'Վճարել 100% քարտով (IDBank)',
      mirPayBtn: 'Վճարել 100% МИР քարտով (ՎՏԲ)',
      applePayLabel: 'Apple Pay (100% • IDBank)',
      googlePayLabel: 'Google Pay (100% • IDBank)',
      cardPayLabel: 'Քարտ (ArCa / Visa / MC • IDBank)',
      mirPayLabel: 'МИР քարտ (ՎՏԲ Բանկ)',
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
    },
    FR: {
      applePayBtn: 'Payer 100 % avec Apple Pay',
      googlePayBtn: 'Payer 100 % avec Google Pay',
      cardPayBtn: 'Payer 100 % par carte (IDBank)',
      mirPayBtn: 'Payer 100 % par carte MIR (VTB)',
      applePayLabel: 'Apple Pay (100 % • IDBank)',
      googlePayLabel: 'Google Pay (100 % • IDBank)',
      cardPayLabel: 'Carte (ArCa / Visa / MC • IDBank)',
      mirPayLabel: 'Carte MIR (VTB Bank)',
      errRequired: 'Veuillez indiquer votre nom, téléphone et e-mail pour recevoir le bon.',
      errConsent: 'Veuillez accepter les Conditions de réservation et la Politique de confidentialité.',
      processing: 'Traitement de la commande...',
      copied: 'Détails copiés !',
      guestsUnit: 'pers.',
      prepayWord: 'Prépaiement 100 %',
      methodWord: 'Paiement',
      orderGreeting: 'Bonjour ! Nouvelle commande Amaras Tour (paiement 100 %) :',
      clientWord: 'Client',
      dateWord: 'Date',
      totalWord: 'Total (100 %)',
      servicesWord: 'Services',
      commentWord: 'Commentaire',
      defaultDate: 'À préciser'
    },
    DE: {
      applePayBtn: '100 % mit Apple Pay zahlen',
      googlePayBtn: '100 % mit Google Pay zahlen',
      cardPayBtn: '100 % per Karte zahlen (IDBank)',
      mirPayBtn: '100 % mit MIR-Karte zahlen (VTB)',
      applePayLabel: 'Apple Pay (100 % • IDBank)',
      googlePayLabel: 'Google Pay (100 % • IDBank)',
      cardPayLabel: 'Karte (ArCa / Visa / MC • IDBank)',
      mirPayLabel: 'MIR-Karte (VTB Bank)',
      errRequired: 'Bitte geben Sie Name, Telefon und E-Mail für den Voucher an.',
      errConsent: 'Bitte akzeptieren Sie die Buchungsbedingungen und Datenschutzerklärung.',
      processing: 'Bestellung wird verarbeitet...',
      copied: 'Bestelldetails kopiert!',
      guestsUnit: 'Pers.',
      prepayWord: '100 % Vorauszahlung',
      methodWord: 'Zahlungsart',
      orderGreeting: 'Hallo! Neue Bestellung bei Amaras Tour (100 % Zahlung):',
      clientWord: 'Kunde',
      dateWord: 'Datum',
      totalWord: 'Gesamt (100 %)',
      servicesWord: 'Leistungen',
      commentWord: 'Hinweis',
      defaultDate: 'Flexibel'
    },
    IT: {
      applePayBtn: 'Paga 100% con Apple Pay',
      googlePayBtn: 'Paga 100% con Google Pay',
      cardPayBtn: 'Paga 100% con carta (IDBank)',
      mirPayBtn: 'Paga 100% con carta MIR (VTB)',
      applePayLabel: 'Apple Pay (100% • IDBank)',
      googlePayLabel: 'Google Pay (100% • IDBank)',
      cardPayLabel: 'Carta (ArCa / Visa / MC • IDBank)',
      mirPayLabel: 'Carta MIR (VTB Bank)',
      errRequired: 'Inserisci nome, telefono ed email per ricevere il voucher.',
      errConsent: 'Accetta le Condizioni di prenotazione e la Privacy Policy.',
      processing: 'Elaborazione ordine...',
      copied: 'Dettagli copiati!',
      guestsUnit: 'pers.',
      prepayWord: 'Pagamento 100%',
      methodWord: 'Metodo di pagamento',
      orderGreeting: 'Ciao! Nuovo ordine su Amaras Tour (pagamento 100%):',
      clientWord: 'Cliente',
      dateWord: 'Data',
      totalWord: 'Totale (100%)',
      servicesWord: 'Servizi',
      commentWord: 'Note',
      defaultDate: 'Flessibile'
    },
    ES: {
      applePayBtn: 'Pagar 100 % con Apple Pay',
      googlePayBtn: 'Pagar 100 % con Google Pay',
      cardPayBtn: 'Pagar 100 % con tarjeta (IDBank)',
      mirPayBtn: 'Pagar 100 % con tarjeta MIR (VTB)',
      applePayLabel: 'Apple Pay (100 % • IDBank)',
      googlePayLabel: 'Google Pay (100 % • IDBank)',
      cardPayLabel: 'Tarjeta (ArCa / Visa / MC • IDBank)',
      mirPayLabel: 'Tarjeta MIR (VTB Bank)',
      errRequired: 'Indica nombre, teléfono y correo para recibir el comprobante.',
      errConsent: 'Acepta las Condiciones de reserva y la Política de privacidad.',
      processing: 'Procesando pedido...',
      copied: '¡Detalles copiados!',
      guestsUnit: 'pers.',
      prepayWord: 'Prepago 100 %',
      methodWord: 'Método de pago',
      orderGreeting: '¡Hola! Nuevo pedido en Amaras Tour (pago 100 %):',
      clientWord: 'Cliente',
      dateWord: 'Fecha',
      totalWord: 'Total (100 %)',
      servicesWord: 'Servicios',
      commentWord: 'Notas',
      defaultDate: 'Flexible'
    }
  };

  var state = {
    paymentMethod: 'card', // 'apple_pay' | 'google_pay' | 'card' | 'mir'
    lastOrder: null,
    isSubmitting: false
  };

  function getLang() {
    var l = global.currentLang;
    if (!l && typeof localStorage !== 'undefined') {
      try { l = localStorage.getItem('amaras_preferred_lang'); } catch (e) { }
    }
    return (l === 'ENG' || l === 'HY' || l === 'FR' || l === 'DE' || l === 'IT' || l === 'ES') ? l : 'RU';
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
      subtotalAmd: totalAmd,
      discountAmd: 0,
      promoCode: '',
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
      provider: (o.paymentMethod === 'mir') ? 'vtb' : 'idbank',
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
    if (method === 'mir') return t.mirPayLabel;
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
      operator: { whatsappPhone: '37499250525', telegramUsername: 'amarastour', email: 'info@amarastour.com' }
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
    if (method !== 'apple_pay' && method !== 'google_pay' && method !== 'card' && method !== 'mir') {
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
    var sumTotalEl = document.getElementById('cartSumTotalPrice');
    if (sumTotalEl) sumTotalEl.textContent = totalStr;

    var discRow = document.getElementById('cartDiscountRow');
    var discVal = document.getElementById('cartDiscountAmount');
    if (discRow && discVal) {
      if (totals.discountAmd > 0) {
        discRow.style.display = 'flex';
        discVal.textContent = '−' + formatMoney(totals.discountAmd) + ' (' + state.promoCode + ')';
      } else {
        discRow.style.display = 'none';
      }
    }

    // Show Airport Transfer upsell only if cart doesn't already contain a transfer
    var upsell = document.getElementById('cartAirportUpsell');
    if (upsell) {
      var hasTransfer = cart.some(function (it) {
        var id = String(it.id || it.tourId || '').toLowerCase();
        var ttl = String(it.title || '').toLowerCase();
        return id.indexOf('transfer') !== -1 || ttl.indexOf('звартноц') !== -1 || ttl.indexOf('airport') !== -1;
      });
      upsell.style.display = (cart.length > 0 && !hasTransfer) ? 'flex' : 'none';
    }

    var payBtn = document.getElementById('btnCartPayOnline');
    if (payBtn) {
      payBtn.classList.remove('is-apple', 'is-google', 'is-card', 'is-mir');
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
      } else if (state.paymentMethod === 'mir') {
        payBtn.classList.add('is-card', 'is-mir');
        payBtn.innerHTML =
          '<img src="assets/pay_method_logo/mir.svg" alt="МИР" class="amaras-pay-btn-logo" />' +
          '<span>' + (t.mirPayBtn || t.cardPayBtn) + ' — ' + totalStr + '</span>';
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

  var BLOCKED_EMAIL_DOMAINS = [
    'example.com', 'example.org', 'example.net', 'test.com', 'test.ru', 'domain.com',
    'mailinator.com', 'tempmail.com', '10minutemail.com', 'guerrillamail.com',
    'yopmail.com', 'trashmail.com', 'fakeinbox.com', 'nomail.com', 'sharklasers.com',
    'asd.com', 'qwe.com', 'aaa.ru', 'zzz.com', 'fake.com'
  ];

  function isRepeatedOrSequentialDigits(digits) {
    if (!digits || digits.length < 6) return true;
    if (/^(\d)\1+$/.test(digits)) return true;
    var asc = '01234567890123456789';
    var desc = '98765432109876543210';
    if (asc.indexOf(digits) !== -1 || desc.indexOf(digits) !== -1) return true;
    if (/^(\d{2})\1{2,}$/.test(digits)) return true;
    return false;
  }

  function validateCustomerPhone(rawPhone, countrySelect) {
    var digits = String(rawPhone || '').replace(/\D/g, '');
    var code = countrySelect ? countrySelect.value : '+374';
    var opt = (countrySelect && countrySelect.selectedIndex >= 0) ? countrySelect.options[countrySelect.selectedIndex] : null;
    var minLen = opt ? (parseInt(opt.getAttribute('data-min'), 10) || 7) : 7;
    var maxLen = opt ? (parseInt(opt.getAttribute('data-max'), 10) || 15) : 15;

    if (!digits || digits.length < minLen || digits.length > maxLen) {
      return { ok: false, error: 'Введите корректный номер телефона (' + (minLen === maxLen ? minLen : (minLen + '–' + maxLen)) + ' цифр).' };
    }
    if (isRepeatedOrSequentialDigits(digits)) {
      return { ok: false, error: 'Пожалуйста, укажите реальный номер телефона.' };
    }
    if (code === '+374' && /^0/.test(digits)) {
      return { ok: false, error: 'Для Армении (+374) вводите номер без начального 0 (например, 77 123456).' };
    }
    var full = code === 'other' ? ('+' + digits) : (code + ' ' + String(rawPhone || '').trim());
    return { ok: true, formatted: full };
  }

  function validateCustomerEmail(rawEmail) {
    var email = String(rawEmail || '').trim().toLowerCase();
    var re = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/;
    if (!re.test(email) || email.indexOf('..') !== -1) {
      return { ok: false, error: 'Введите корректный Email (например, name@gmail.com).' };
    }
    var parts = email.split('@');
    var local = parts[0] || '';
    var domain = parts[1] || '';
    var tld = domain.split('.').pop() || '';
    if (local.length < 2 || tld.length < 2 || /^\d+$/.test(tld)) {
      return { ok: false, error: 'Проверьте домен Email адреса.' };
    }
    if (BLOCKED_EMAIL_DOMAINS.indexOf(domain) !== -1 || (/^(test|fake|asdf|qwer|1234)+$/.test(local) && domain.indexOf('mail') === -1)) {
      return { ok: false, error: 'Укажите ваш реальный Email для получения ваучера.' };
    }
    return { ok: true, email: email };
  }

  function initPhoneFieldBehavior() {
    var countryEl = document.getElementById('cartPhoneCountry');
    var phoneEl = document.getElementById('cartInputPhone');
    if (!countryEl || !phoneEl || phoneEl.getAttribute('data-phone-init')) return;
    phoneEl.setAttribute('data-phone-init', '1');

    function syncPlaceholder() {
      var opt = countryEl.options[countryEl.selectedIndex];
      var ph = opt ? opt.getAttribute('data-ph') : '77 123456';
      if (ph) phoneEl.placeholder = ph;
    }
    syncPlaceholder();

    countryEl.addEventListener('change', function () {
      syncPlaceholder();
      var errEl = document.getElementById('cartPhoneError');
      var wrap = document.getElementById('cartPhoneField');
      if (errEl) errEl.style.display = 'none';
      if (wrap) wrap.classList.remove('is-invalid');
    });

    phoneEl.addEventListener('input', function () {
      var val = phoneEl.value;
      if (val.charAt(0) === '+') {
        var digits = val.replace(/\D/g, '');
        var matched = false;
        for (var i = 0; i < countryEl.options.length; i++) {
          var c = countryEl.options[i].value;
          if (c !== 'other') {
            var cDigits = c.replace('+', '');
            if (digits.indexOf(cDigits) === 0 && digits.length > cDigits.length) {
              countryEl.value = c;
              syncPlaceholder();
              phoneEl.value = digits.slice(cDigits.length);
              matched = true;
              break;
            }
          }
        }
        if (!matched) phoneEl.value = val.replace(/[^\d\s()-]/g, '');
      } else {
        phoneEl.value = val.replace(/[^\d\s()-]/g, '');
      }
      var errEl = document.getElementById('cartPhoneError');
      var wrap = document.getElementById('cartPhoneField');
      if (errEl) errEl.style.display = 'none';
      if (wrap) wrap.classList.remove('is-invalid');
    });

    var emailEl = document.getElementById('cartInputEmail');
    if (emailEl) {
      emailEl.addEventListener('input', function () {
        var errEl = document.getElementById('cartEmailError');
        if (errEl) errEl.style.display = 'none';
        emailEl.classList.remove('is-invalid');
      });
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
    var countryEl = document.getElementById('cartPhoneCountry');
    var phoneWrap = document.getElementById('cartPhoneField');
    var phoneErrEl = document.getElementById('cartPhoneError');
    var emailEl = document.getElementById('cartInputEmail');
    var emailErrEl = document.getElementById('cartEmailError');
    var dateEl = document.getElementById('cartInputDate');
    var commentEl = document.getElementById('cartInputComment');

    [nameEl, phoneEl, phoneWrap, emailEl].forEach(function (el) {
      if (el) el.classList.remove('is-invalid');
    });
    if (phoneErrEl) phoneErrEl.style.display = 'none';
    if (emailErrEl) emailErrEl.style.display = 'none';

    var name = nameEl ? nameEl.value.trim() : '';
    var rawPhone = phoneEl ? phoneEl.value.trim() : '';
    var rawEmail = emailEl ? emailEl.value.trim() : '';
    var valid = true;

    if (!name || name.replace(/[^a-zA-Zа-яА-ЯёЁ\u0531-\u058F]/g, '').length < 2) {
      valid = false;
      if (nameEl) nameEl.classList.add('is-invalid');
    }

    var phoneCheck = validateCustomerPhone(rawPhone, countryEl);
    if (!phoneCheck.ok) {
      valid = false;
      if (phoneWrap) phoneWrap.classList.add('is-invalid');
      else if (phoneEl) phoneEl.classList.add('is-invalid');
      if (phoneErrEl) {
        phoneErrEl.textContent = phoneCheck.error;
        phoneErrEl.style.display = 'block';
      }
    }

    var emailCheck = validateCustomerEmail(rawEmail);
    if (!emailCheck.ok) {
      valid = false;
      if (emailEl) emailEl.classList.add('is-invalid');
      if (emailErrEl) {
        emailErrEl.textContent = emailCheck.error;
        emailErrEl.style.display = 'block';
      }
    }

    if (!valid) {
      var errText = (!phoneCheck.ok ? phoneCheck.error : (!emailCheck.ok ? emailCheck.error : t.errRequired));
      if (global.AmarasToast && global.AmarasToast.show) {
        global.AmarasToast.show(errText, 'error');
      } else if (typeof global.alert === 'function') {
        global.alert(errText);
      }
      return;
    }

    var phone = phoneCheck.formatted;
    var email = emailCheck.email;

    var consentCb = document.getElementById('cartConsentCheckbox');
    if (consentCb && !consentCb.checked) {
      var consentWrap = consentCb.closest('.amaras-cart-consent');
      if (consentWrap) consentWrap.classList.add('is-invalid');
      var errConsent = t.errConsent || 'Пожалуйста, подтвердите согласие с Условиями бронирования и Политикой конфиденциальности.';
      if (global.AmarasToast && global.AmarasToast.show) {
        global.AmarasToast.show(errConsent, 'error');
      } else if (typeof global.alert === 'function') {
        global.alert(errConsent);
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
      language: lang,
      originUrl: (typeof global.location !== 'undefined' && global.location.origin) ? global.location.origin : 'https://amarastour.com',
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
        var resData = null;
        try { resData = await resp.json(); } catch (e) { resData = null; }
        if (resp && resp.ok && resData) {
          deliveredRemote = Boolean(resData.ok);
          if (resData.paymentUrl) {
            saveOrderLocally(payload, false);
            try {
              if (typeof localStorage !== 'undefined') {
                localStorage.setItem('amaras_pending_order', JSON.stringify(payload));
              }
            } catch (e) { }
            global.location.href = resData.paymentUrl;
            return;
          }
          saveOrderLocally(payload, Boolean(walletToken));
          if (typeof global.saveCart === 'function') global.saveCart([]);
          if (typeof global.renderCartPage === 'function') global.renderCartPage();
          showSuccessModal(payload, Boolean(resData.operatorNotified));
          return;
        }
        if (resData && resData.error) {
          if (global.AmarasToast && global.AmarasToast.show) {
            global.AmarasToast.show(resData.error, 'error');
          }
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
    global.addEventListener('amarasLangChanged', onLangChange);

    var consentCb = document.getElementById('cartConsentCheckbox');
    if (consentCb) {
      consentCb.addEventListener('change', function () {
        var wrap = consentCb.closest('.amaras-cart-consent');
        if (wrap) wrap.classList.remove('is-invalid');
      });
    }
  }

  function applyPromoCode() {
    if (typeof document === 'undefined') return;
    var inp = document.getElementById('cartPromoInput');
    var msgEl = document.getElementById('cartPromoMsg');
    if (!inp) return;
    var code = inp.value.trim().toUpperCase();
    var dict = (global.AMARAS_I18N && global.AMARAS_I18N[getLang()]) ? global.AMARAS_I18N[getLang()] : {};
    if (PROMO_CODES[code]) {
      state.promoCode = code;
      state.promoPercent = PROMO_CODES[code];
      if (msgEl) {
        msgEl.textContent = (dict.cart_promo_ok || 'Промокод применён!') + ' (−' + state.promoPercent + '%)';
        msgEl.className = 'amaras-cart-promo-msg is-ok';
      }
    } else {
      state.promoCode = '';
      state.promoPercent = 0;
      if (msgEl) {
        msgEl.textContent = dict.cart_promo_bad || 'Промокод не найден';
        msgEl.className = 'amaras-cart-promo-msg is-err';
      }
    }
    updateCheckoutUI();
  }

  function addAirportTransferUpsell() {
    var lang = getLang();
    var title = lang === 'RU'
      ? 'Трансфер: Аэропорт Звартноц → Ереван (Стандарт)'
      : (lang === 'HY' ? 'Տրանսֆեր՝ Զվարթնոց → Երևան (Ստանդարտ)' : 'Transfer: Zvartnots Airport → Yerevan (Standard)');
    var item = {
      id: 'transfer_airport_upsell',
      tourId: 'transfer_airport_upsell',
      title: title,
      price: 7000,
      image: 'assets/fleet/nissan_sentra.png',
      route: 'EVN → Yerevan',
      date: (document.getElementById('cartInputDate') && document.getElementById('cartInputDate').value) || '',
      metaNote: 'Meet & Greet (Free)',
      quantity: 1
    };
    if (typeof global.addToCart === 'function') {
      global.addToCart(item);
    } else {
      var list = getCartItemsSafe();
      list.push(item);
      if (typeof global.saveCart === 'function') global.saveCart(list);
      else if (typeof localStorage !== 'undefined') localStorage.setItem('amaras_cart_items', JSON.stringify(list));
    }
    if (typeof global.renderCartPage === 'function') global.renderCartPage();
    updateCheckoutUI();
  }

  function printVoucher() {
    var order = state.lastOrder;
    if (!order || typeof global.open !== 'function') return;
    var win = global.open('', '_blank', 'width=820,height=900');
    if (!win) return;
    var rows = (order.items || []).map(function (it, idx) {
      return '<tr><td>' + (idx + 1) + '</td><td><strong>' + String(it.title || '') + '</strong>' +
        (it.metaNote ? '<div style="color:#6b7280;font-size:12px;">' + String(it.metaNote) + '</div>' : '') +
        '</td><td>' + (it.quantity || 1) + '</td><td style="text-align:right;font-weight:700;">' + formatMoney(it.subtotalAmd || it.priceAmd || 0) + '</td></tr>';
    }).join('');
    var html =
      '<!DOCTYPE html><html><head><meta charset="utf-8"><title>Amaras Tour Voucher ' + order.orderId + '</title>' +
      '<style>body{font-family:Montserrat,Arial,sans-serif;color:#111827;padding:32px;max-width:740px;margin:0 auto;}' +
      '.hd{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #312F2F;padding-bottom:16px;margin-bottom:22px;}' +
      '.badge{background:#312F2F;color:#C7FF32;padding:6px 14px;border-radius:999px;font-weight:800;font-size:13px;}' +
      '.meta{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:22px;background:#F9FAFB;padding:16px;border-radius:12px;font-size:13.5px;}' +
      'table{width:100%;border-collapse:collapse;margin-bottom:22px;font-size:13.5px;}th,td{padding:10px;border-bottom:1px solid #E5E7EB;text-align:left;}th{background:#F3F4F6;}' +
      '.tot{text-align:right;font-size:20px;font-weight:900;margin-bottom:24px;}' +
      '.ft{border-top:1px solid #E5E7EB;padding-top:14px;font-size:12.5px;color:#4B5563;line-height:1.6;}</style></head><body>' +
      '<div class="hd"><div><h1 style="margin:0;font-size:22px;">Amaras Tour — Booking Voucher</h1><div style="color:#6B7280;font-size:13px;">Order #' + order.orderId + '</div></div>' +
      '<span class="badge">PAID 100%</span></div>' +
      '<div class="meta"><div><strong>Guest:</strong> ' + String(order.customer.name || '') + '<br><strong>Phone:</strong> ' + String(order.customer.phone || '') + '<br><strong>Email:</strong> ' + String(order.customer.email || '') + '</div>' +
      '<div><strong>Date:</strong> ' + String(order.travelDate || '—') + '<br><strong>Method:</strong> ' + getMethodLabel(order.paymentMethod, getLang()) + '</div></div>' +
      '<table><thead><tr><th>#</th><th>Service</th><th>Qty</th><th style="text-align:right;">Amount</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="tot">Total (100%): ' + formatMoney(order.totalAmd) + '</div>' +
      '<div class="ft"><strong>Amaras Travel Agency</strong><br>Office: Verin Antarayin St 144/3, Yerevan, Armenia<br>24/7 Support / WhatsApp: +374 99 250 525 • Telegram: @amarastour • Email: info@amarastour.com</div>' +
      '<script>window.onload=function(){window.print();};</script></body></html>';
    win.document.open();
    win.document.write(html);
    win.document.close();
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

  async function handlePaymentReturn() {
    if (typeof global.location === 'undefined' || !global.location.search) return;
    var params = new URLSearchParams(global.location.search);
    var isReturn = params.get('payment_return') === '1' || params.has('orderId');
    if (!isReturn) return;

    var gatewayOrderId = params.get('orderId') || '';
    var orderNumber = params.get('orderNumber') || '';
    var paymentStatus = params.get('payment_status') || '';
    var cfg = getConfig();
    var statusUrl = cfg.orderStatusEndpointUrl || (cfg.endpointUrl ? cfg.endpointUrl.replace(/\/create-order$/, '/order-status') : '');

    var pendingOrder = null;
    try {
      if (typeof localStorage !== 'undefined') {
        var raw = localStorage.getItem('amaras_pending_order');
        if (raw) pendingOrder = JSON.parse(raw);
      }
    } catch (e) { }

    if (typeof global.history !== 'undefined' && typeof global.history.replaceState === 'function') {
      global.history.replaceState({}, document.title, global.location.pathname);
    }

    if (paymentStatus === 'fail' && !gatewayOrderId) {
      if (global.AmarasToast && global.AmarasToast.show) {
        global.AmarasToast.show('Payment was cancelled or declined. You can try again.', 'error');
      }
      return;
    }

    if (!statusUrl || typeof global.fetch !== 'function' || (!gatewayOrderId && !orderNumber)) return;

    try {
      var resp = await global.fetch(statusUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: gatewayOrderId,
          orderNumber: orderNumber,
          provider: params.get('provider') || (pendingOrder && pendingOrder.provider) || 'idbank',
          language: getLang()
        })
      });
      var data = resp && resp.ok ? await resp.json() : null;
      if (data && data.paid) {
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.removeItem('amaras_pending_order');
            var orders = JSON.parse(localStorage.getItem('amaras_admin_orders') || '[]');
            var matchId = (pendingOrder && pendingOrder.orderId) || data.orderNumber || orderNumber;
            orders.forEach(function (o) {
              if (o && o.id === matchId) {
                o.status = 'confirmed';
                o.source = 'IDBank EPG (Paid 100%)';
              }
            });
            localStorage.setItem('amaras_admin_orders', JSON.stringify(orders));
          }
        } catch (e) { }
        if (typeof global.saveCart === 'function') global.saveCart([]);
        if (typeof global.renderCartPage === 'function') global.renderCartPage();
        updateCheckoutUI();
        if (pendingOrder) {
          showSuccessModal(pendingOrder, true);
        } else if (global.AmarasToast && global.AmarasToast.show) {
          global.AmarasToast.show('Payment confirmed! Order #' + (data.orderNumber || orderNumber), 'success');
        }
      } else if (data && data.configured) {
        var reason = data.actionCodeDescription || data.errorMessage || 'Payment was not completed. Please try again.';
        if (global.AmarasToast && global.AmarasToast.show) {
          global.AmarasToast.show(reason, 'error');
        }
      }
    } catch (e) { }
  }

  function init() {
    if (typeof document === 'undefined') return;
    if (!document.getElementById('cartPageContainer')) return;
    bindInputs();
    initPhoneFieldBehavior();
    updateCheckoutUI();
    handlePaymentReturn();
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
  global.addCartAirportTransfer = addAirportTransferUpsell;
  global.printAmarasVoucher = printVoucher;

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
