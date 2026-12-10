/* Language switch for crazt16.github.io
   Order of choice: ?lang=ko|en in the address, then the visitor's saved choice,
   then the browser language. Runs in <head> so the page never flashes. */
(function () {
  var root = document.documentElement;
  var KEY = "crazt-lang";

  root.className = root.className.replace(/\bno-js\b/, "js");

  function fromUrl() {
    var m = /[?&]lang=(ko|en)(?:&|$)/.exec(window.location.search);
    return m ? m[1] : null;
  }

  function saved() {
    try {
      var v = window.localStorage.getItem(KEY);
      return v === "ko" || v === "en" ? v : null;
    } catch (e) {
      return null;
    }
  }

  function save(lang) {
    try {
      window.localStorage.setItem(KEY, lang);
    } catch (e) {
      /* storage can be unavailable; the choice then lasts for this page only */
    }
  }

  function fromBrowser() {
    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().slice(0, 2);
      if (code === "ko" || code === "en") return code;
    }
    return "en";
  }

  function apply(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var title = root.getAttribute("data-title-" + lang);
    if (title) document.title = title;
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-set-lang") === lang;
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  apply(fromUrl() || saved() || fromBrowser());

  document.addEventListener("DOMContentLoaded", function () {
    apply(root.getAttribute("data-lang"));
    document.addEventListener("click", function (event) {
      var target = event.target;
      var button = target && target.closest ? target.closest("[data-set-lang]") : null;
      if (!button) return;
      var lang = button.getAttribute("data-set-lang");
      save(lang);
      apply(lang);
      if (fromUrl() && window.history && window.history.replaceState) {
        var search = window.location.search.replace(/([?&]lang=)(ko|en)/, "$1" + lang);
        window.history.replaceState(null, "", window.location.pathname + search + window.location.hash);
      }
    });
  });
})();
