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
      tag: "Sample website",
      bh: "This is a sample, not a real business",
      bp: "The name, photos, prices and phone number on this page are made up. It is here so you can see how your website can look.",
      bl: "Your website will have",
      li: ["Your business name and logo", "Your phone, WhatsApp and address", "Your own photos, services and prices", "Your colours and your style"],
      see: "See the sample",
      want: "I want my website",
      all: "See all samples",
      fq: "Want a website like this? Leave your name and WhatsApp number and I will message you.",
      phN: "Your name",
      phP: "WhatsApp number",
      send: "Send and see the sample",
      skip: "Skip, just show me the sample",
      thx: "Thank you! I will message you on WhatsApp soon.",
      errN: "Please write your name",
      errP: "Please write a 10-digit mobile number",
    },
    bn: {
      h: "এটা একটা নমুনা ওয়েবসাইট",
      p: "ওয়েবসাইট দেখতে কেমন হয় সেটা দেখানোর জন্য এই দোকান বা ব্যবসাটা বানানো। ফোন নম্বরটা আসল নয়, কেউ ধরবে না।",
      q: "আপনার নিজের ব্যবসার জন্য এমন ওয়েবসাইট চান?",
      wa: "Nexvora কে WhatsApp করুন",
      call: "Nexvora কে ফোন করুন",
      close: "বন্ধ করুন",
      tag: "নমুনা ওয়েবসাইট",
      bh: "এটা নমুনা, আসল কোনো ব্যবসা নয়",
      bp: "এই পাতার নাম, ছবি, দাম আর ফোন নম্বর সব বানানো। আপনার ওয়েবসাইট দেখতে কেমন হতে পারে সেটা দেখানোর জন্য।",
      bl: "আপনার ওয়েবসাইটে থাকবে",
      li: ["আপনার ব্যবসার নাম আর লোগো", "আপনার ফোন, WhatsApp আর ঠিকানা", "আপনার নিজের ছবি, কাজ আর দাম", "আপনার পছন্দের রং আর স্টাইল"],
      see: "নমুনাটা দেখুন",
      want: "আমার ওয়েবসাইট চাই",
      all: "সব নমুনা দেখুন",
      fq: "এমন ওয়েবসাইট চান? নাম আর WhatsApp নম্বর দিন, আমি মেসেজ করব।",
      phN: "আপনার নাম",
      phP: "WhatsApp নম্বর",
      send: "পাঠান আর নমুনা দেখুন",
      skip: "না, শুধু নমুনাটা দেখব",
      thx: "ধন্যবাদ! আমি শিগগির WhatsApp এ মেসেজ করব।",
      errN: "আপনার নাম লিখুন",
      errP: "১০ সংখ্যার মোবাইল নম্বর লিখুন",
    },
    hi: {
      h: "यह एक नमूना वेबसाइट है",
      p: "वेबसाइट कैसी दिखती है यह दिखाने के लिए यह दुकान या बिज़नेस बनाया गया है। फ़ोन नंबर असली नहीं है, कोई नहीं उठाएगा।",
      q: "अपने बिज़नेस के लिए ऐसी वेबसाइट चाहिए?",
      wa: "Nexvora को WhatsApp करें",
      call: "Nexvora को कॉल करें",
      close: "बंद करें",
      tag: "नमूना वेबसाइट",
      bh: "यह नमूना है, असली बिज़नेस नहीं",
      bp: "इस पेज का नाम, फ़ोटो, दाम और फ़ोन नंबर सब बनाए हुए हैं। यह दिखाने के लिए कि आपकी वेबसाइट कैसी दिख सकती है।",
      bl: "आपकी वेबसाइट में होगा",
      li: ["आपके बिज़नेस का नाम और लोगो", "आपका फ़ोन, WhatsApp और पता", "आपकी अपनी फ़ोटो, सेवाएँ और दाम", "आपके रंग और आपका स्टाइल"],
      see: "नमूना देखें",
      want: "मुझे मेरी वेबसाइट चाहिए",
      all: "सभी नमूने देखें",
      fq: "ऐसी वेबसाइट चाहिए? नाम और WhatsApp नंबर दें, मैं मैसेज करूँगा।",
      phN: "आपका नाम",
      phP: "WhatsApp नंबर",
      send: "भेजें और नमूना देखें",
      skip: "नहीं, बस नमूना देखना है",
      thx: "धन्यवाद! मैं जल्द WhatsApp पर मैसेज करूँगा।",
      errN: "अपना नाम लिखें",
      errP: "10 अंकों का मोबाइल नंबर लिखें",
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
  // The notice on arrival.
  function block() {
    var t = T[lang()];
    var name = (document.querySelector('meta[property="og:site_name"]') || {}).content || document.title.split(/[|·:]/)[0].trim();
    var msg = encodeURIComponent("Hello, I saw the " + name + " sample website and want a website like it for my business.");
    var css = document.createElement("style");
    css.textContent =
      ".nxb-bg{position:fixed;inset:0;z-index:2147483001;background:rgba(8,12,36,.72);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;animation:nxbf .25s ease-out}" +
      ".nxb{position:relative;background:#fff;color:#0f172a;max-width:440px;width:100%;max-height:calc(100vh - 32px);overflow:auto;border-radius:22px;font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans Bengali','Noto Sans Devanagari',sans-serif;box-shadow:0 30px 80px rgba(0,0,0,.45);animation:nxbu .3s ease-out}" +
      ".nxb-top{background:linear-gradient(120deg,#3b5bfd,#7c4dff);color:#fff;padding:22px 24px 20px;border-radius:22px 22px 0 0}" +
      ".nxb-tag{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.18);border-radius:999px;padding:5px 12px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}" +
      ".nxb,.nxb *{font-family:system-ui,-apple-system,'Segoe UI',Roboto,'Noto Sans Bengali','Noto Sans Devanagari',sans-serif;letter-spacing:normal;text-transform:none}" +
      ".nxb .nxb-tag{letter-spacing:.08em;text-transform:uppercase}" +
      ".nxb h2{margin:12px 0 6px;font-size:22px;line-height:1.25;font-weight:800;color:#fff}" +
      ".nxb-top p{margin:0;color:#e3e8ff;font-size:14.5px}" +
      ".nxb-body{padding:18px 24px 22px}" +
      ".nxb-body b{display:block;font-size:14px;color:#475569;margin-bottom:8px}" +
      ".nxb ul{list-style:none;margin:0 0 18px;padding:0;display:grid;gap:8px}" +
      ".nxb li{display:flex;align-items:center;gap:10px;font-weight:600;font-size:15px}" +
      ".nxb li i{flex:none;width:24px;height:24px;border-radius:50%;background:#dcfce7;color:#16a34a;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:13px}" +
      ".nxb-btns{display:grid;gap:8px}" +
      ".nxb-btns a,.nxb-btns button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:12px;font:700 15px/1.2 inherit;text-decoration:none;border:0;cursor:pointer}" +
      ".nxb-see{background:#0f172a;color:#fff}.nxb-wa{background:#16a34a;color:#fff}" +
      ".nxb-all{display:block;text-align:center;margin-top:12px;color:#3b5bfd;font-weight:600;font-size:14px;text-decoration:none}" +
      ".nxb ul.c{gap:6px;margin-bottom:16px}.nxb ul.c li{font-size:14px}.nxb ul.c li i{width:20px;height:20px;font-size:11px}" +
      ".nxb-f{background:#f5f7ff;border-radius:16px;padding:16px;margin:0}" +
      ".nxb-f p{margin:0 0 12px;font-weight:700;font-size:15px;line-height:1.4;color:#0f172a}" +
      ".nxb-f input{display:block;width:100%;box-sizing:border-box;height:48px;margin:0 0 8px;padding:0 14px;border:1.5px solid #d5dbef;border-radius:12px;background:#fff;color:#0f172a;font-size:16px;outline:none}" +
      ".nxb-f input:focus{border-color:#3b5bfd;box-shadow:0 0 0 3px rgba(59,91,253,.15)}" +
      ".nxb-f .ph{display:flex;align-items:center;border:1.5px solid #d5dbef;border-radius:12px;background:#fff;margin-bottom:8px}" +
      ".nxb-f .ph:focus-within{border-color:#3b5bfd;box-shadow:0 0 0 3px rgba(59,91,253,.15)}" +
      ".nxb-f .ph span{padding:0 4px 0 14px;font-weight:700;color:#475569}" +
      ".nxb-f .ph input{border:0;margin:0;box-shadow:none;padding-left:6px}" +
      ".nxb-f .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}" +
      ".nxb-f .er{min-height:0;color:#dc2626;font-size:13px;font-weight:600;margin:-2px 0 8px}" +
      ".nxb-f button[type=submit]{width:100%;min-height:50px;border:0;border-radius:12px;background:#16a34a;color:#fff;font-weight:800;font-size:15.5px;cursor:pointer}" +
      ".nxb-f button[disabled]{opacity:.7}" +
      ".nxb-skip{display:block;width:100%;margin-top:10px;background:none;border:0;color:#475569;font-weight:600;font-size:14px;text-decoration:underline;cursor:pointer;padding:8px}" +
      ".nxb-ok{text-align:center;padding:10px 0 4px;font-weight:700;font-size:16px;color:#15803d}" +
      "@keyframes nxbf{from{opacity:0}}@keyframes nxbu{from{opacity:0;transform:translateY(16px) scale(.98)}}";
    document.head.appendChild(css);
    var bg = document.createElement("div");
    bg.className = "nxb-bg";
    bg.setAttribute("role", "dialog");
    bg.setAttribute("aria-modal", "true");
    bg.setAttribute("aria-labelledby", "nxb-h");
    bg.setAttribute("data-nx-real", "");
    var gave = false;
    try { gave = localStorage.getItem("nxLead") === "1"; } catch (err) {}
    var list = t.li.map(function (x) { return "<li><i>\u2713</i>" + x + "</li>"; }).join("");
    var top = '<div class="nxb"><div class="nxb-top"><span class="nxb-tag">' + t.tag + '</span><h2 id="nxb-h">' + t.bh + "</h2><p>" + t.bp + "</p></div>";
    bg.innerHTML = gave
      ? top + '<div class="nxb-body"><b>' + t.bl + ":</b><ul>" + list + "</ul>" +
        '<div class="nxb-btns"><button type="button" class="nxb-see">' + t.see + "</button>" +
        '<a class="nxb-wa" href="https://wa.me/' + NX_WA + "?text=" + msg + '" target="_blank" rel="noopener">' + t.want + "</a></div>" +
        '<a class="nxb-all" href="' + (nxOnly ? NX_HOME : "/demos") + '">' + t.all + " \u2192</a></div></div>"
      : top + '<div class="nxb-body"><b>' + t.bl + ':</b><ul class="c">' + list + "</ul>" +
        '<form class="nxb-f" novalidate><p>' + t.fq + "</p>" +
        '<input name="name" type="text" autocomplete="name" maxlength="60" placeholder="' + t.phN + '" aria-label="' + t.phN + '">' +
        '<div class="ph"><span>+91</span><input name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="14" placeholder="' + t.phP + '" aria-label="' + t.phP + '"></div>' +
        '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<div class="er" role="alert"></div>' +
        '<button type="submit">' + t.send + "</button></form>" +
        '<button type="button" class="nxb-skip nxb-see">' + t.skip + "</button></div></div>";
    var prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    function close() {
      bg.remove();
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", esc);
    }
    function esc(e) { if (e.key === "Escape") close(); }
    bg.addEventListener("click", function (e) { if (e.target === bg || /\bnxb-see\b/.test(e.target.className)) close(); });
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
        var btn = f.querySelector("button");
        btn.disabled = true;
        var m = location.pathname.match(/^\/demo\/([^/]+)/);
        var body = JSON.stringify({ name: nm, phone: d, demo: name + (m ? " (" + m[1] + ")" : ""), page: location.pathname, lang: lang(), from: nxOnly ? "offer page" : "main site", website: f.elements["website"].value });
        function done() {
          try { localStorage.setItem("nxLead", "1"); } catch (err) {}
          f.outerHTML = '<div class="nxb-ok">' + t.thx + "</div>";
          var sk = bg.querySelector(".nxb-skip");
          if (sk) { sk.textContent = t.see; sk.className = "nxb-see"; sk.style.cssText = "width:100%;min-height:48px;border:0;border-radius:12px;background:#0f172a;color:#fff;font-weight:700;font-size:15px;cursor:pointer;margin-top:12px"; sk.focus(); }
          setTimeout(close, 2500);
        }
        fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: body, keepalive: true }).then(done, done);
      });
    }
    document.body.appendChild(bg);
    var first = bg.querySelector("form input, .nxb-see");
    if (first && !(f && matchMedia("(max-width: 600px)").matches)) first.focus();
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
