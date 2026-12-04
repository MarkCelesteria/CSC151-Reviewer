(function () {
  var base = './docs/';
  var css = "assets/index-DG7J2pC2.css";
  var js = "assets/index-DLK56a3e.js";
  if (css) {
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = base + css;
    document.head.appendChild(link);
  }
  var mod = document.createElement('script');
  mod.type = 'module';
  mod.src = base + js;
  document.body.appendChild(mod);
})();
