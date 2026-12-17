/* 꼬리잡냥 backup deletion page.
   Sends the backup code in the Authorization header to the backup server (never in the URL).
   If the server address changes, update API here and connect-src in delete.html. */
(function () {
  var API = "https://tailtag-api.ilrh16.workers.dev";
  var MSG = {
    ko: {
      bad: "20자 코드를 확인해 주세요.",
      none: "그 코드의 백업이 없어요. 이미 지워졌거나 코드가 바뀌었을 수 있어요.",
      slow: "너무 여러 번 시도했어요. 1분 뒤에 다시 해 주세요.",
      fail: "지우지 못했어요. 연결을 확인하고 다시 해 주세요.",
      wait: "지우는 중…",
      ok: "지웠어요. 서버에서 이 백업이 사라졌어요."
    },
    en: {
      bad: "Check the 20-character code.",
      none: "No backup with that code. It may already be deleted, or the code was changed.",
      slow: "Too many tries. Try again in a minute.",
      fail: "Couldn’t delete. Check your connection and try again.",
      wait: "Deleting…",
      ok: "Deleted. This backup is gone from the server."
    }
  };
  var code = null;

  function $(id) { return document.getElementById(id); }
  function lang() { return document.documentElement.getAttribute("data-lang") === "ko" ? "ko" : "en"; }
  function say(key, tone) {
    var out = $("out");
    out.textContent = MSG[lang()][key];
    out.className = "del-out" + (tone ? " " + tone : "");
  }
  // Accept codes as people copy them: lower case, dashes and spaces, O for 0, I or L for 1.
  function norm(s) {
    s = String(s || "").toUpperCase().replace(/[^0-9A-Z]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
    return /^[0-9A-HJKMNP-TV-Z]{20}$/.test(s) ? s : null;
  }
  function closeAsk() {
    $("ask").hidden = true;
    $("go").disabled = false;
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("del").addEventListener("submit", function (e) {
      e.preventDefault();
      code = norm($("code").value);
      if (!code) { say("bad", "bad"); return; }
      $("out").textContent = "";
      $("ask").hidden = false;
      $("go").disabled = true;
      $("no").focus();
    });
    $("no").addEventListener("click", function () {
      closeAsk();
      code = null;
      $("code").focus();
    });
    $("yes").addEventListener("click", function () {
      var c = code;
      closeAsk();
      if (!c) return;
      say("wait");
      fetch(API + "/v1/me", {
        method: "DELETE",
        headers: { authorization: "Bearer " + c },
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer"
      }).then(function (r) {
        if (r.status === 200) { say("ok", "good"); $("code").value = ""; }
        else if (r.status === 401) say("none", "bad");
        else if (r.status === 429) say("slow", "bad");
        else say("fail", "bad");
      }).catch(function () {
        say("fail", "bad");
      });
      code = null;
    });
  });
})();
