/* Dev-info toggle for the Academy preview.
   Default OFF: block tooltips + borders are hidden. Click the corner button
   (or press "i") to reveal the repo→Figma mapping on hover, with a dotted border. */
(function () {
  // Override the always-on [data-fig] rules: gate them behind body.fig-on, dotted border.
  var style = document.createElement('style');
  style.textContent =
    'body:not(.fig-on) [data-fig]:hover{outline:none!important;}' +
    'body:not(.fig-on) [data-fig]:hover::after{content:none!important;}' +
    'body.fig-on [data-fig]:hover{outline:2px dotted rgba(37,49,80,.75)!important;outline-offset:-2px;}';
  document.head.appendChild(style);

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  ready(function () {
    var btn = document.createElement('button');
    btn.type = 'button';
    var setLabel = function (on) {
      btn.textContent = on ? 'ⓘ Block info: on' : 'ⓘ Block info: off';
      btn.style.background = on ? '#bc432e' : '#253150';
      btn.style.opacity = on ? '1' : '.5';
    };
    btn.style.cssText =
      'position:fixed;left:14px;bottom:14px;z-index:99999;' +
      "font:600 12px/1 Barlow,system-ui,sans-serif;letter-spacing:.02em;" +
      'color:#fff;border:0;border-radius:999px;padding:9px 13px;cursor:pointer;' +
      'box-shadow:0 6px 20px rgba(0,0,0,.25);transition:opacity .15s;';
    setLabel(false);
    btn.addEventListener('mouseenter', function () { btn.style.opacity = '1'; });
    btn.addEventListener('mouseleave', function () { setLabel(document.body.classList.contains('fig-on')); });
    btn.addEventListener('click', function () {
      setLabel(document.body.classList.toggle('fig-on'));
    });
    // keyboard shortcut: "i"
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'i' || e.key === 'I') && !/input|textarea/i.test(e.target.tagName)) {
        setLabel(document.body.classList.toggle('fig-on'));
      }
    });
    document.body.appendChild(btn);
  });
})();
