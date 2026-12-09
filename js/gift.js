/* Gift Cards clicks -> GTM dataLayer event "gift_card_click" (a GA4 event tag in GTM must listen for it). */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-gift]') : null;
    if (!a) return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'gift_card_click', gift_location: a.getAttribute('data-gift') });
  });
})();
