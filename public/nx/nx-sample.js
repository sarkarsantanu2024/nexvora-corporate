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
 *
 * Since 2026-12-07 it also shows a notice the first time a visitor opens a
 * sample in a tab: everything here is made up, and your own website will
 * carry your name, photos, contact details and branding. Shown once per
 * sample per tab; never inside a frame (screenshots, the edit panel) and
 * never with ?noblock in the URL.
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

  // Visitors who come from Santanu's own page (/offer) are shown one
  // price only. The main site shows other prices, so they must not land on
  // it. Links from that page add ?basic or ?nx; this tab then remembers it,
  // and any link that would leave the sample for the main site goes back to
  // /offer instead.
  var NX_HOME = "/offer";
  var flag = /[?&](basic|nx)(&|=|$)/.test(location.search);
  var nxOnly = flag;
  try {
    if (flag) sessionStorage.setItem("nxOnly", "1");
    nxOnly = sessionStorage.getItem("nxOnly") === "1";
  } catch (err) {}

  function leavesSample(a) {
    var u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (err) { return false; }
    if (/(^|\.)nexvoratechnologies\.co\.in$/i.test(u.hostname)) return !/^\/(offer|demo\/nexvora)(\/|$)/.test(u.pathname);
    if (u.origin !== location.origin) return false;
    var p = u.pathname;
    var m = location.pathname.match(/^\/demo\/[^/]+/);
    var base = m ? m[0] : "";
    if (/^\/(offer|demo\/nexvora)(\/|$)/.test(p) || p === location.pathname) return false;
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
  // The notice on arrival: short, plain, a bottom sheet on phones.
  var B = {
    en: { tag: "Sample", h: "This is a sample website", p: "The business, photos and phone number here are made up. Your website will have your own.", fq: "Want one for your business? Leave your number and I will WhatsApp you.", phN: "Your name", phP: "WhatsApp number", send: "Get a website like this", skip: "Just looking", see: "See the sample", want: "WhatsApp me", thx: "Thank you. I will WhatsApp you soon.", errN: "Please write your name", errP: "Please write a 10-digit mobile number", x: "Close" },
    bn: { tag: "নমুনা", h: "এটা একটা নমুনা ওয়েবসাইট", p: "এখানের ব্যবসা, ছবি আর ফোন নম্বর বানানো। আপনার ওয়েবসাইটে থাকবে আপনার নিজের।", fq: "নিজের ব্যবসার জন্য চান? নম্বর দিন, আমি WhatsApp করব।", phN: "আপনার নাম", phP: "WhatsApp নম্বর", send: "এমন ওয়েবসাইট চাই", skip: "শুধু দেখছি", see: "নমুনাটা দেখুন", want: "WhatsApp করুন", thx: "ধন্যবাদ। আমি শিগগির WhatsApp করব।", errN: "আপনার নাম লিখুন", errP: "১০ সংখ্যার মোবাইল নম্বর লিখুন", x: "বন্ধ করুন" },
    hi: { tag: "नमूना", h: "यह एक नमूना वेबसाइट है", p: "यहाँ का बिज़नेस, फ़ोटो और फ़ोन नंबर बनाए हुए हैं। आपकी वेबसाइट पर आपके अपने होंगे।", fq: "अपने बिज़नेस के लिए चाहिए? नंबर दें, मैं WhatsApp करूँगा।", phN: "आपका नाम", phP: "WhatsApp नंबर", send: "ऐसी वेबसाइट चाहिए", skip: "बस देख रहे हैं", see: "नमूना देखें", want: "WhatsApp करें", thx: "धन्यवाद। मैं जल्द WhatsApp करूँगा।", errN: "अपना नाम लिखें", errP: "10 अंकों का मोबाइल नंबर लिखें", x: "बंद करें" },
  };
  function block() {
    var t = B[lang()];
    var name = (document.querySelector('meta[property="og:site_name"]') || {}).content || document.title.split(/[|·:]/)[0].trim();
    var msg = encodeURIComponent("Hello, I saw the " + name + " sample website and want a website like it for my business.");
    var F = "system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans Bengali','Noto Sans Devanagari',sans-serif";
    var css = document.createElement("style");
    css.textContent =
      ".nxb-bg{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px;animation:nxbf .2s ease-out}" +
      ".nxb{position:relative;background:#fff;color:#111;width:100%;max-width:380px;border-radius:24px;padding:22px 22px 18px;box-shadow:0 24px 60px rgba(0,0,0,.25);animation:nxbu .25s ease-out}" +
      ".nxb,.nxb *{box-sizing:border-box;font-family:" + F + ";letter-spacing:normal;text-transform:none;line-height:1.45}" +
      ".nxb-x{position:absolute;right:14px;top:14px;width:36px;height:36px;border-radius:50%;border:0;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.15);display:grid;place-items:center;cursor:pointer;padding:0}" +
      ".nxb-tag{display:inline-block;border:1px solid #ddd;border-radius:999px;padding:3px 12px;font-size:12.5px;font-weight:600;color:#444}" +
      ".nxb h2{margin:12px 40px 4px 0;font-size:20px;line-height:1.3;font-weight:700;color:#111}" +
      ".nxb>p{margin:0;color:#555;font-size:14.5px}" +
      ".nxb form{margin:16px 0 0;padding:14px 0 0;border-top:1px solid #eee}" +
      ".nxb form p{margin:0 0 10px;font-size:14px;font-weight:600;color:#111}" +
      ".nxb input{display:block;width:100%;height:44px;margin:0 0 8px;padding:0 14px;border:1px solid #ddd;border-radius:12px;background:#fafafa;color:#111;font-size:16px;outline:none}" +
      ".nxb input:focus{border-color:#111;background:#fff}" +
      ".nxb .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}" +
      ".nxb .er{color:#dc2626;font-size:13px;font-weight:600;margin:0 0 6px}.nxb .er:empty{display:none}" +
      ".nxb-go,.nxb-see{display:flex;align-items:center;justify-content:center;width:100%;height:46px;border:0;border-radius:999px;background:#111;color:#fff;font-size:15px;font-weight:600;cursor:pointer;text-decoration:none}" +
      ".nxb-go[disabled]{opacity:.6}" +
      ".nxb-lk{display:block;width:100%;margin:6px 0 0;padding:8px;background:none;border:0;color:#666;font-size:14px;text-align:center;cursor:pointer;text-decoration:none}" +
      ".nxb-ok{margin:16px 0 0;padding:14px 0 0;border-top:1px solid #eee;font-weight:600;color:#15803d;font-size:15px}" +
      "@media(max-width:600px){.nxb-bg{align-items:flex-end;padding:0}.nxb{max-width:none;border-radius:24px 24px 0 0;padding:22px 20px calc(16px + env(safe-area-inset-bottom));animation:nxbs .28s ease-out}}" +
      "@keyframes nxbf{from{opacity:0}}@keyframes nxbu{from{opacity:0;transform:translateY(10px)}}@keyframes nxbs{from{transform:translateY(100%)}}";
    document.head.appendChild(css);
    var gave = false;
    try { gave = localStorage.getItem("nxLead") === "1"; } catch (err) {}
    var bg = document.createElement("div");
    bg.className = "nxb-bg";
    bg.setAttribute("role", "dialog");
    bg.setAttribute("aria-modal", "true");
    bg.setAttribute("aria-labelledby", "nxb-h");
    bg.setAttribute("data-nx-real", "");
    var X = '<button type="button" class="nxb-x" aria-label="' + t.x + '"><svg width="14" height="14" viewBox="0 0 14 14" stroke="#111" stroke-width="2" stroke-linecap="round"><path d="M1 1l12 12M13 1L1 13"/></svg></button>';
    var head = X + '<span class="nxb-tag">' + t.tag + '</span><h2 id="nxb-h">' + t.h + "</h2><p>" + t.p + "</p>";
    bg.innerHTML = '<div class="nxb">' + head + (gave
      ? '<div style="margin-top:16px"><button type="button" class="nxb-see">' + t.see + '</button><a class="nxb-lk" href="https://wa.me/' + NX_WA + "?text=" + msg + '" target="_blank" rel="noopener">' + t.want + "</a></div>"
      : '<form novalidate><p>' + t.fq + "</p>" +
        '<input name="name" type="text" autocomplete="name" maxlength="60" placeholder="' + t.phN + '" aria-label="' + t.phN + '">' +
        '<input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="14" placeholder="' + t.phP + '" aria-label="' + t.phP + '">' +
        '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<div class="er" role="alert"></div>' +
        '<button type="submit" class="nxb-go">' + t.send + "</button></form>" +
        '<button type="button" class="nxb-lk nxb-close">' + t.skip + "</button>") + "</div>";
    var prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    function close() {
      bg.remove();
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", esc);
    }
    function esc(e) { if (e.key === "Escape") close(); }
    bg.addEventListener("click", function (e) {
      if (e.target === bg || (e.target.closest && e.target.closest(".nxb-x,.nxb-see,.nxb-close"))) close();
    });
    document.addEventListener("keydown", esc);
    var f = bg.querySelector("form");
    if (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var er = f.querySelector(".er");
        var nm = f.elements["name"].value.trim();
        var d = f.elements["phone"].value.replace(/\D/g, "");
        if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
        if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
        if (nm.length < 2) { er.textContent = t.errN; f.elements["name"].focus(); return; }
        if (!/^[6-9]\d{9}$/.test(d)) { er.textContent = t.errP; f.elements["phone"].focus(); return; }
        er.textContent = "";
        f.querySelector(".nxb-go").disabled = true;
        var m = location.pathname.match(/^\/demo\/([^/]+)/);
        var body = JSON.stringify({ name: nm, phone: d, demo: name + (m ? " (" + m[1] + ")" : ""), page: location.pathname, lang: lang(), from: nxOnly ? "offer page" : "main site", website: f.elements["website"].value });
        function done() {
          try { localStorage.setItem("nxLead", "1"); } catch (err) {}
          f.outerHTML = '<div class="nxb-ok">' + t.thx + "</div>";
          var sk = bg.querySelector(".nxb-close");
          if (sk) { sk.className = "nxb-see"; sk.style.marginTop = "12px"; sk.textContent = t.see; }
          setTimeout(close, 2500);
        }
        fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: body, keepalive: true }).then(done, done);
      });
    }
    document.body.appendChild(bg);
  }

  (function () {
    var m = location.pathname.match(/^\/demo\/([^/]+)/);
    if (!m || m[1] === "nexvora") return;
    if (window.top !== window || /[?&]noblock\b/.test(location.search)) return;
    var key = "nxBlock:" + m[1];
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch (err) {}
    if (document.body) block();
    else document.addEventListener("DOMContentLoaded", block);
  })();

  window.NxSample = { show: show, block: block };
})();
