// Smart download link: sends iPhones to the App Store and Android phones to
// Google Play. Anything else (desktop, unknown) stays on the page, which shows
// both store buttons. Optional ?s=<source> (e.g. ?s=tiktok) is passed to Google
// Play as utm_source so Play Console can report where installs came from.
(function () {
  var body = document.body;
  var ios = body.getAttribute('data-ios');
  var android = body.getAttribute('data-android');
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/i.test(ua) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);

  var source = new URLSearchParams(location.search).get('s');
  if (!source || !/^[\w-]{1,40}$/.test(source)) source = 'get_direct';
  // App Store campaign link: pt = 1HBD Labs' provider token, ct = the source.
  // App Store Connect > Analytics > Acquisition > Campaigns shows installs per ct.
  if (/apps\.apple\.com/.test(ios)) {
    ios += (ios.indexOf('?') < 0 ? '?' : '&') + 'pt=129249848&ct=' + source + '&mt=8';
    document.querySelector('[data-store="ios"]').href = ios;
  }
  // Only Google Play takes the referrer; an Android link to a browser game doesn't.
  if (/play\.google\.com/.test(android)) {
    android += '&referrer=' + encodeURIComponent('utm_source=' + source + '&utm_medium=social');
    document.querySelector('[data-store="android"]').href = android;
  }

  if (isIOS) location.replace(ios);
  else if (isAndroid) location.replace(android);
  else document.querySelector('.eyebrow').textContent = 'Free download';
})();
