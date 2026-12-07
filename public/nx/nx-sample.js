/* Nexvora sample guard.
 *
 * Every demo is an invented business, but people searching for a real
 * lawyer, tailor or doctor found the demos and phoned the number on them,
 * which was Santanu's own. Since 2026-12-07 every demo shows a made-up
 * number (+91 12345 67890, not a valid Indian mobile, so it can never ring a
 * real person), and this script catches a tap on any call or WhatsApp
 * button and explains instead: this is a sample, the business is not real,
 * and here is how to reach Nexvora if you want a website like it.
 *
 * Links inside the sample strip, or marked data-nx-real, are left alone:
 * those are labelled as Nexvora's and go to Nexvora on purpose.
 *
 * Loaded by every demo page, Care sample and v-card sample.
 */
(function () {
  "use strict";
  var DUMMY = "1234567890";
  var REAL = "9804243159";
  var NX_WA = "919804243159";
  var NX_TEL = "+919804243159";

  var T = {
    en: {
      h: "This is a sample website",
      p: "This business is made up to show what a website can look like. The phone number is not real, so nobody will answer it.",
      q: "Want a website like this for your own business?",
      wa: "WhatsApp Nexvora",
      call: "Call Nexvora",
      close: "Close",
    },
    bn: {
      h: "এটা একটা নমুনা ওয়েবসাইট",
      p: "ওয়েবসাইট দেখতে কেমন হয় সেটা দেখানোর জন্য এই দোকান বা ব্যবসাটা বানানো। ফোন নম্বরটা আসল নয়, কেউ ধরবে না।",
      q: "আপনার নিজের ব্যবসার জন্য এমন ওয়েবসাইট চান?",
      wa: "Nexvora কে WhatsApp করুন",
      call: "Nexvora কে ফোন করুন",
      close: "বন্ধ করুন",
    },
    hi: {
      h: "यह एक नमूना वेबसाइट है",
      p: "वेबसाइट कैसी दिखती है यह दिखाने के लिए यह दुकान या बिज़नेस बनाया गया है। फ़ोन नंबर असली नहीं है, कोई नहीं उठाएगा।",
      q: "अपने बिज़नेस के लिए ऐसी वेबसाइट चाहिए?",
      wa: "Nexvora को WhatsApp करें",
      call: "Nexvora को कॉल करें",
      close: "बंद करें",
    },
  };

  function lang() {
    var l = (document.documentElement.getAttribute("lang") || "en").slice(0, 2);
    return T[l] ? l : "en";
  }

  function isSampleNumber(url) {
    var d = String(url || "").replace(/\D/g, "");
    return d.indexOf(DUMMY) !== -1 || d.indexOf(REAL) !== -1;
  }

  function isContactLink(href) {
    return /^tel:/i.test(href) || /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//i.test(href);
  }

  var box;
  function show() {
    var t = T[lang()];
    var name = (document.querySelector('meta[property="og:site_name"]') || {}).content || document.title.split(/[|·:]/)[0].trim();
    var msg = encodeURIComponent("Hello, I saw the " + name + " sample website and want one like it for my business.");
    if (!box) {
      var css = document.createElement("style");
      css.textContent =
        ".nxs-bg{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}" +
        ".nxs-card{background:#fff;color:#0f172a;max-width:380px;width:100%;border-radius:16px;padding:22px 20px 18px;font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans Bengali','Noto Sans Devanagari',sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.3)}" +
        ".nxs-card h2{font-size:19px;line-height:1.3;margin:0 0 8px;font-weight:700}" +
        ".nxs-card p{margin:0 0 10px;color:#334155}" +
        ".nxs-card .q{font-weight:600;color:#0f172a}" +
        ".nxs-btns{display:grid;gap:8px;margin-top:14px}" +
        ".nxs-btns a,.nxs-btns button{display:flex;align-items:center;justify-content:center;min-height:46px;border-radius:10px;font:600 15px/1.2 inherit;text-decoration:none;border:0;cursor:pointer}" +
        ".nxs-wa{background:#16a34a;color:#fff}.nxs-call{background:#1d4ed8;color:#fff}.nxs-x{background:#f1f5f9;color:#0f172a}";
      document.head.appendChild(css);
      box = document.createElement("div");
      box.className = "nxs-bg";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.addEventListener("click", function (e) {
        if (e.target === box || e.target.className === "nxs-x") box.remove();
      });
    }
    box.innerHTML =
      '<div class="nxs-card"><h2>' + t.h + "</h2><p>" + t.p + '</p><p class="q">' + t.q + "</p>" +
      '<div class="nxs-btns"><a class="nxs-wa" data-nx-real href="https://wa.me/' + NX_WA + "?text=" + msg + '" target="_blank" rel="noopener">' + t.wa + "</a>" +
      '<a class="nxs-call" data-nx-real href="tel:' + NX_TEL + '">' + t.call + " (+91 98042 43159)</a>" +
      '<button type="button" class="nxs-x">' + t.close + "</button></div></div>";
    document.body.appendChild(box);
    box.querySelector(".nxs-wa").focus();
  }

  // Visitors who come from Santanu's own page (/demo/nexvora) are shown one
  // price only. The main site shows other prices, so they must not land on
  // it. Links from that page add ?basic or ?nx; this tab then remembers it,
  // and any link that would leave the sample for the main site goes back to
  // /demo/nexvora instead.
  var NX_HOME = "/demo/nexvora";
  var flag = /[?&](basic|nx)(&|=|$)/.test(location.search);
  var nxOnly = flag;
  try {
    if (flag) sessionStorage.setItem("nxOnly", "1");
    nxOnly = sessionStorage.getItem("nxOnly") === "1";
  } catch (err) {}

  function leavesSample(a) {
    var u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (err) { return false; }
    if (/(^|\.)nexvoratechnologies\.co\.in$/i.test(u.hostname)) return !/^\/demo\/nexvora(\/|$)/.test(u.pathname);
    if (u.origin !== location.origin) return false;
    var p = u.pathname;
    var m = location.pathname.match(/^\/demo\/[^/]+/);
    var base = m ? m[0] : "";
    if (/^\/demo\/nexvora(\/|$)/.test(p) || p === location.pathname) return false;
    if (/\.(jpe?g|png|webp|svg|pdf)$/i.test(p)) return false;
    if (base && p.indexOf(base + "/") === 0) return false; // the sample's own pages
    if (base && p === base && !/\/(care|card)\/?$/.test(location.pathname)) return false; // home of a multi-page sample
    return true;
  }

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (a && nxOnly && !a.closest("[data-nx-real]") && leavesSample(a)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        location.href = NX_HOME;
        return;
      }
      if (!a || a.closest(".strip,[data-nx-real]")) return;
      var href = a.getAttribute("href");
      if (!isContactLink(href) || !isSampleNumber(href)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      show();
    },
    true
  );

  // The sample shops send an order to WhatsApp with window.open or by
  // changing location; catch those too.
  var open = window.open;
  window.open = function (url) {
    if (isContactLink(String(url)) && isSampleNumber(url)) {
      show();
      return null;
    }
    return open.apply(window, arguments);
  };
  window.NxSample = { show: show };
})();
