/**
 * COFFEE LEBAS — checkout coupon gate.
 *
 * Coupons are only valid for the cash gateway (default: پرداخت در محل / cod).
 * The server re-checks this on submit (inc/checkout.php); here we simply hide
 * the coupon area as soon as an installment gateway is selected, so the shopper
 * never types a code that cannot be used.
 */
(function () {
  'use strict';

  var form = document.querySelector('form.checkout');
  if (!form || !window.CL || !Array.isArray(CL.couponGateways)) return;

  var NOTE_ID = 'cl-coupon-gateway-note';

  function note(show) {
    var existing = document.getElementById(NOTE_ID);

    if (!show) {
      if (existing) existing.remove();
      return;
    }

    if (existing) return;

    var target = form.querySelector('.woocommerce-form-coupon-toggle') || form.querySelector('#payment');
    if (!target) return;

    var el = document.createElement('p');
    el.id = NOTE_ID;
    el.className = 'cl-coupon-gateway-note';
    el.textContent = 'کد تخفیف فقط برای پرداخت نقدی فعال است.';
    target.parentNode.insertBefore(el, target);
  }

  function apply() {
    var checked = form.querySelector('input[name="payment_method"]:checked');
    var allowed = !checked || CL.couponGateways.indexOf(checked.value) !== -1;

    ['.woocommerce-form-coupon-toggle', '.woocommerce-form-coupon'].forEach(function (selector) {
      var el = form.querySelector(selector);
      if (!el) return;
      el.style.display = allowed ? '' : 'none';
    });

    note(!allowed);
  }

  document.addEventListener('change', function (event) {
    if (event.target && event.target.name === 'payment_method') apply();
  });

  if (window.jQuery) {
    window.jQuery(document.body).on('updated_checkout', apply);
  }

  apply();
})();
