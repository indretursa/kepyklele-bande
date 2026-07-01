// render.js — puts the text from content.js onto the page.
// You normally never touch this file; edit content.js instead.
(function () {
  var data = (window.SITE_TEXT && typeof window.SITE_TEXT === 'object') ? window.SITE_TEXT : {};

  // Fill every editable element. "\n" in the text becomes a line break.
  Object.keys(data).forEach(function (key) {
    var value = data[key];
    if (value == null) return;
    var html = String(value).replace(/\r?\n/g, '<br>');
    document.querySelectorAll('[data-edit="' + key + '"]').forEach(function (el) {
      el.innerHTML = html;
    });
  });

  // Phone number drives every "call" link.
  if (data.findPhone) {
    var tel = 'tel:' + String(data.findPhone).replace(/[^+\d]/g, '');
    document.querySelectorAll('[data-tel-link]').forEach(function (a) {
      a.setAttribute('href', tel);
    });
  }

  // Address drives the Google map + "open in maps" buttons.
  if (data.findAddress) {
    var q = encodeURIComponent(String(data.findAddress).replace(/\r?\n/g, ', '));
    var map = document.querySelector('[data-map]');
    if (map) map.setAttribute('src', 'https://www.google.com/maps?q=' + q + '&output=embed');
    document.querySelectorAll('[data-map-link]').forEach(function (a) {
      a.setAttribute('href', 'https://www.google.com/maps/search/?api=1&query=' + q);
    });
  }
})();
