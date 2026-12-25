/* No service worker belongs to this site; remove any left by another
   project on the same address (see /sw.js). */
if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistrations().then(function (r) { r.forEach(function (x) { x.unregister(); }); }).catch(function () {});
/* Nexvora Edit Panel: applies saved content to a demo or client page.
 *
 * The page carries <meta name="nx-site"> with its slug and data-nx attributes
 * on every editable element (added by scripts/nx-annotate.mjs). This script
 * fetches the saved content and writes it into those elements. With no saved
 * content the page shows exactly what is in the HTML.
 *
 * Preview: open the page with ?nx-preview=1 to see the draft instead of the
 * published content, with a banner saying customers cannot see it yet.
 */
(function () {
  var meta = document.querySelector('meta[name="nx-site"]');
  if (!meta) return;
  var site = meta.getAttribute("content");
  // A real client site on its own domain names the Nexvora server in
  // <meta name="nx-api" content="https://www.nexvoratechnologies.co.in">.
  var apiMeta = document.querySelector('meta[name="nx-api"]');
  var API = (apiMeta && apiMeta.getAttribute("content") || "").replace(/\/$/, "");
  var defaults = {};
  try {
    defaults = JSON.parse((document.querySelector('meta[name="nx-defaults"]') || {}).getAttribute("content") || "{}");
  } catch (e) {}
  var params = new URLSearchParams(location.search);
  var preview = params.get("nx-preview") === "1";
  var state = preview ? "draft" : "published";
  var localKey = "nx:" + state + ":" + site;

  function readLocal() {
    try {
      var raw = localStorage.getItem(localKey);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  // If this browser already holds content, hide the page until it is
  // applied so the original text never flashes first.
  var hasLocal = !!readLocal();
  var hide = document.createElement("style");
  hide.id = "nx-hide";
  hide.textContent = "html.nx-loading body{visibility:hidden}";
  if (hasLocal) {
    document.head.appendChild(hide);
    document.documentElement.classList.add("nx-loading");
  }
  var reveal = function () {
    document.documentElement.classList.remove("nx-loading");
  };
  setTimeout(reveal, 1500);

  var ALLOWED = { B: 1, STRONG: 1, I: 1, EM: 1, SMALL: 1, BR: 1, U: 1, SUP: 1, SUB: 1, MARK: 1, SPAN: 1 };
  function sanitize(html) {
    var doc = new DOMParser().parseFromString("<div>" + html + "</div>", "text/html");
    var root = doc.body.firstChild;
    (function walk(node) {
      var kids = Array.prototype.slice.call(node.childNodes);
      kids.forEach(function (k) {
        if (k.nodeType === 1) {
          if (!ALLOWED[k.tagName]) {
            var text = doc.createTextNode(k.textContent);
            node.replaceChild(text, k);
            return;
          }
          var attrs = Array.prototype.slice.call(k.attributes);
          attrs.forEach(function (a) {
            if (a.name !== "class") k.removeAttribute(a.name);
          });
          walk(k);
        } else if (k.nodeType !== 3) {
          node.removeChild(k);
        }
      });
    })(root);
    return root.innerHTML;
  }

  function setField(el, value, keyHint) {
    if (!el || value === undefined || value === null) return;
    if (el.tagName === "IMG") {
      if (typeof value === "object") {
        if (value.src) {
          el.src = value.src;
          el.removeAttribute("srcset");
        }
        if (value.alt !== undefined) el.alt = value.alt;
      }
      return;
    }
    if (typeof value === "object" && value.src !== undefined) {
      el.style.backgroundImage = "url(" + JSON.stringify(value.src) + ")";
      return;
    }
    if (typeof value === "object" && value.href !== undefined) {
      if (el.tagName === "A") el.href = value.href;
      if (value.text !== undefined) el.innerHTML = sanitize(value.text);
      return;
    }
    if (typeof value === "string") {
      if (/<[a-z]/i.test(value)) el.innerHTML = sanitize(value);
      else el.textContent = value;
    }
  }

  function applyLists(content) {
    var lists = document.querySelectorAll("[data-nx-list]");
    Array.prototype.forEach.call(lists, function (container) {
      var id = container.getAttribute("data-nx-list").split(".");
      var sec = content[id[0]];
      var list = sec && sec[id[1]];
      if (!list || !Array.isArray(list.items)) return;
      var items = container.querySelectorAll(":scope > [data-nx-item]");
      if (!items.length) return;
      var template = items[0].cloneNode(true);
      Array.prototype.forEach.call(items, function (it) {
        container.removeChild(it);
      });
      list.items.forEach(function (item) {
        var node = template.cloneNode(true);
        Object.keys(item).forEach(function (k) {
          var el = node.matches('[data-nx-f="' + k + '"]') ? node : node.querySelector('[data-nx-f="' + k + '"]');
          setField(el, item[k], k);
        });
        // Cloned nodes miss the page's scroll-in observer; show them.
        var reveals = node.querySelectorAll(".reveal");
        Array.prototype.forEach.call(reveals, function (r) {
          r.classList.add("is-visible");
        });
        if (node.classList.contains("reveal")) node.classList.add("is-visible");
        container.appendChild(node);
      });
    });
  }

  // A section the owner has hidden (no content for it yet) is taken off
  // the page, and any menu link that only points to it goes with it.
  function applyHidden(content) {
    Object.keys(content).forEach(function (id) {
      if (!content[id] || content[id]._hidden !== "1") return;
      var secs = document.querySelectorAll('[data-nx-section="' + id + '"]');
      Array.prototype.forEach.call(secs, function (sec) {
        if (sec.tagName === "HEADER" || sec.tagName === "FOOTER") return;
        sec.style.display = "none";
        sec.setAttribute("hidden", "");
        if (sec.id) {
          Array.prototype.forEach.call(document.querySelectorAll('a[href="#' + sec.id + '"]'), function (a) {
            if (!a.closest("header, nav")) return;
            var li = a.closest("li");
            (li || a).style.display = "none";
          });
        }
      });
    });
  }

  function applyFields(content) {
    var els = document.querySelectorAll("[data-nx]");
    Array.prototype.forEach.call(els, function (el) {
      var id = el.getAttribute("data-nx").split(".");
      var sec = content[id[0]];
      if (!sec || !(id[1] in sec)) return;
      setField(el, sec[id[1]], id[1]);
    });
  }

  function digits(s) {
    return String(s || "").replace(/\D/g, "");
  }
  function formatIndian(d) {
    d = digits(d).slice(-10);
    return "+91 " + d.slice(0, 5) + " " + d.slice(5);
  }
  function replaceText(from, to) {
    if (!from || from === to) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var n;
    var nodes = [];
    while ((n = walker.nextNode())) if (n.nodeValue.indexOf(from) !== -1) nodes.push(n);
    nodes.forEach(function (t) {
      t.nodeValue = t.nodeValue.split(from).join(to);
    });
  }

  // What to show in the page's map for a Google Maps link: the exact pin
  // (@lat,lng or !3d..!4d..), else the place's name, else the search words.
  function mapQuery(link) {
    var s = String(link || "");
    var m;
    try {
      s = decodeURIComponent(s);
    } catch (e) {}
    if ((m = s.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/))) return m[1] + "," + m[2];
    var place = s.match(/\/maps\/place\/([^/@?]+)/);
    if (place) return place[1].replace(/\+/g, " ");
    if ((m = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/))) return m[1] + "," + m[2];
    if ((m = s.match(/[?&](?:q|query|destination|daddr)=([^&]+)/))) return m[1].replace(/\+/g, " ");
    if (/^https?:/i.test(s)) return "";
    return s;
  }

  function applyContact(content) {
    var c = content.contact;
    if (!c) return;
    if (c.phone) {
      var tel = "+91" + digits(c.phone).slice(-10);
      Array.prototype.forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (a) {
        a.href = "tel:" + tel;
      });
      var shown = formatIndian(c.phone);
      replaceText(defaults.phoneDisplay, shown);
      if (defaults.phone) replaceText(defaults.phone, tel);
    }
    if (c.whatsapp || c.whatsappText !== undefined) {
      var wa = c.whatsapp ? "91" + digits(c.whatsapp).slice(-10) : defaults.whatsapp;
      Array.prototype.forEach.call(document.querySelectorAll('a[href*="wa.me/"]'), function (a) {
        var m = a.href.match(/\?text=([^&]*)/);
        var text = c.whatsappText !== undefined ? c.whatsappText : m ? decodeURIComponent(m[1]) : "";
        a.href = "https://wa.me/" + wa + (text ? "?text=" + encodeURIComponent(text) : "");
      });
    }
    if (c.maps) {
      Array.prototype.forEach.call(document.querySelectorAll('a[href*="google.com/maps"], a[href*="maps.google"], a[href*="maps.app.goo.gl"], a[href*="goo.gl/maps"]'), function (a) {
        a.href = c.maps;
      });
      Array.prototype.forEach.call(document.querySelectorAll('iframe[src*="google.com/maps"]'), function (f) {
        var q = mapQuery(c.maps);
        if (q) f.src = "https://www.google.com/maps?q=" + encodeURIComponent(q) + "&output=embed";
      });
    }
    [
      ["facebook", 'a[href*="facebook.com"], a[href*="fb.com"]'],
      ["instagram", 'a[href*="instagram.com"]'],
      ["youtube", 'a[href*="youtube.com"], a[href*="youtu.be"]'],
    ].forEach(function (pair) {
      if (!c[pair[0]]) return;
      Array.prototype.forEach.call(document.querySelectorAll(pair[1]), function (a) {
        if (/nexvoratechnologies/.test(a.href)) return;
        a.href = c[pair[0]];
      });
    });
  }

  function applySeo(content) {
    var s = content.seo;
    if (!s) return;
    if (s.title) document.title = s.title;
    if (s.description !== undefined) {
      var m = document.querySelector('meta[name="description"]');
      if (m) m.setAttribute("content", s.description);
    }
  }

  // Inside the free builder's live preview (?nx-frame=1, in an iframe on the
  // same site) there is no banner; the builder asks the page to reload after
  // each save and the page keeps its scroll position across the reload.
  var framed = params.get("nx-frame") === "1" && window.parent !== window;
  var restoreScroll = function () {};
  if (framed) {
    var SCROLL_KEY = "nx:scroll:" + site;
    window.addEventListener("message", function (e) {
      if (e.origin !== location.origin || !e.data || e.data.type !== "nx:reload") return;
      try {
        sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
      } catch (err) {}
      location.reload();
    });
    // Every part of the page shows an "Edit" mark and an outline on hover;
    // a click anywhere tells the builder which part to open on the left.
    var bn = false;
    try {
      bn = localStorage.getItem("nx:lang") === "bn";
    } catch (err) {}
    var css = document.createElement("style");
    css.textContent =
      "[data-nx-section]{cursor:pointer}" +
      "[data-nx-section].nx-hover{outline:3px dashed #2f4ac0!important;outline-offset:-3px}" +
      ".nx-edit{position:absolute;top:10px;right:10px;z-index:60;display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:#2f4ac0;color:#fff;font:700 13px/1 system-ui,-apple-system,sans-serif;box-shadow:0 6px 16px rgba(10,17,40,.3);pointer-events:none;opacity:.92}" +
      "[data-nx-section].nx-hover>.nx-edit{opacity:1;background:#1f3596}" +
      "header[data-nx-section]>.nx-edit,[data-nx-section=header]>.nx-edit{top:auto;bottom:-14px;right:50%;transform:translateX(50%)}";
    document.head.appendChild(css);
    var marks = function () {
      Array.prototype.forEach.call(document.querySelectorAll("[data-nx-section]"), function (sec) {
        if (sec.querySelector(":scope > .nx-edit") || sec.hidden) return;
        var cs = getComputedStyle(sec);
        if (cs.position === "static") sec.style.position = "relative";
        var m = document.createElement("span");
        m.className = "nx-edit";
        m.setAttribute("aria-hidden", "true");
        m.textContent = "\u270E " + (bn ? "\u09AC\u09A6\u09B2\u09BE\u09A8" : "Edit");
        sec.appendChild(m);
      });
    };
    var sectionOf = function (el) {
      if (!el || !el.closest) return null;
      if (el.closest('a[href^="tel:"], a[href*="wa.me/"], iframe[src*="google.com/maps"], a[href*="maps"]')) return "contact";
      var s = el.closest("[data-nx-section]");
      return s ? s.getAttribute("data-nx-section") : null;
    };
    var hovered = null;
    document.addEventListener("mouseover", function (e) {
      var s = e.target && e.target.closest ? e.target.closest("[data-nx-section]") : null;
      if (s === hovered) return;
      if (hovered) hovered.classList.remove("nx-hover");
      hovered = s;
      if (s) s.classList.add("nx-hover");
    });
    document.addEventListener(
      "click",
      function (e) {
        var id = sectionOf(e.target);
        // Links do not leave the preview; they open that part for editing.
        if (e.target.closest && e.target.closest("a")) e.preventDefault();
        if (!id) return;
        var f = e.target.closest && e.target.closest("[data-nx], [data-nx-list]");
        window.parent.postMessage({ type: "nx:pick", section: id, field: f ? f.getAttribute("data-nx") || f.getAttribute("data-nx-list") : "" }, location.origin);
      },
      true,
    );
    var prevFinish = function () {
      marks();
    };
    window.addEventListener("load", prevFinish);
    restoreScroll = function () {
      marks();
      try {
        var y = sessionStorage.getItem(SCROLL_KEY);
        if (y) {
          sessionStorage.removeItem(SCROLL_KEY);
          window.scrollTo(0, Number(y) || 0);
        }
      } catch (err) {}
    };
  }

  function banner() {
    if (!preview || framed) return;
    var b = document.createElement("div");
    b.setAttribute("role", "status");
    b.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#0a1128;color:#fff;font:600 14px/1.4 system-ui,sans-serif;padding:10px 14px;text-align:center;box-shadow:0 -6px 20px rgba(0,0,0,.25)";
    b.innerHTML = 'This is a preview. Customers cannot see it yet. <span style="opacity:.85;font-weight:500">এটি একটি প্রিভিউ। গ্রাহকরা এখনো এটি দেখতে পাচ্ছেন না।</span>';
    document.body.appendChild(b);
  }

  // header.logo (free-builder sites): the customer's own logo takes the place
  // of the round initials badge or the drawn brand icon in the top bar.
  function applyLogo(content) {
    var logo = content.header && content.header.logo;
    var src = logo && typeof logo === "object" ? logo.src : "";
    var head = document.querySelector('[data-nx-section="header"]') || document.querySelector("header");
    if (!head) return;
    var brand = head.querySelector(".brand") || head.querySelector('a[class*="brand"]') || head.querySelector("a");
    if (!brand) return;
    var old = brand.querySelector("img.nx-logo");
    var mark = brand.querySelector('[data-nx$=".mark"], .mark, .brand__mark, [class*="brand__mark"], svg, img:not(.nx-logo)');
    if (!src) {
      if (old) old.remove();
      if (mark) mark.style.display = "";
      return;
    }
    if (!old) {
      old = document.createElement("img");
      old.className = "nx-logo";
      old.style.cssText = "display:block;flex:none;height:48px;width:auto;max-width:150px;object-fit:contain;border-radius:8px";
      if (mark && mark.parentNode) mark.parentNode.insertBefore(old, mark);
      else brand.insertBefore(old, brand.firstChild);
    }
    old.src = src;
    old.alt = (logo.alt || "").trim() || "Logo";
    if (mark) mark.style.display = "none";
  }

  function apply(content) {
    if (!content) return;
    try {
      applyLists(content);
      applyFields(content);
      applyLogo(content);
      applyContact(content);
      applySeo(content);
      applyHidden(content);
    } catch (e) {
      if (window.console) console.warn("nx-content: could not apply content", e);
    }
  }

  function run() {
    var done = false;
    var finish = function (content) {
      if (done) return;
      done = true;
      apply(content);
      reveal();
      banner();
      restoreScroll();
    };
    var fromServer = fetch(API + "/api/nx/content/" + encodeURIComponent(site) + "?state=" + state, { credentials: "same-origin" })
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .catch(function () {
        return null;
      });
    fromServer.then(function (res) {
      if (res && res.storage && res.storage !== "browser" && res.content) finish(res.content);
      else finish(readLocal());
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
