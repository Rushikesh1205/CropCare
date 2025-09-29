// translate-loader.js
(function(){
  if (window.__googleTranslateLoaderInstalled) return;
  window.__googleTranslateLoaderInstalled = true;

  // 1) Inject CSS
  var css = "\
#google_translate_element{position:fixed;top:10px;right:15px;z-index:9999;background:white;padding:4px 6px;border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,0.2);}\
.goog-te-combo{padding:4px;font-size:13px;border-radius:5px;border:1px solid #ccc;}\
.goog-logo-link,.goog-te-gadget span{display:none!important;}\
.goog-te-gadget{color:transparent!important;}\
";
  var style = document.createElement('style');
  style.type = 'text/css';
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);

  // 2) Create container (will be appended to body)
  function makeContainer() {
    if (!document.getElementById('google_translate_element')) {
      var cont = document.createElement('div');
      cont.id = 'google_translate_element';
      document.body.appendChild(cont);
    }
  }

  // If body not yet available, wait until DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', makeContainer);
  } else {
    makeContainer();
  }

  // 3) Expose the global callback required by Google
  window.googleTranslateElementInit = function() {
    if (window.google && window.google.translate && !window.__googleTranslateInitialized) {
      window.__googleTranslateInitialized = true;
      new google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,hi,mr',
        layout: google.translate.TranslateElement.InlineLayout.SIMPLE
      }, 'google_translate_element');
    }
  };

  // 4) Load Google Translate script (it will call googleTranslateElementInit when ready)
  var s = document.createElement('script');
  s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  s.async = true;
  document.head.appendChild(s);

})();
