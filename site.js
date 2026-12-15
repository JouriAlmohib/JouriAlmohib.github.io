/* Fills the page with everything from content.js. You don't need to edit this. */
(function () {
  "use strict";
  var S = window.SITE;
  if (!S) {
    document.body.insertAdjacentHTML("afterbegin",
      '<p style="background:#fff;color:#900;padding:1rem;font:16px sans-serif">' +
      "content.js could not be read. Check it for a missing comma or quote near your last edit.</p>");
    return;
  }

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, S);
  }
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (attrs[k] !== undefined && attrs[k] !== "") n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function $(sel) { return document.querySelector(sel); }
  var body = document.body;

  if (S.pageTitle && body.classList.contains("page-home")) document.title = S.pageTitle;

  // Simple bindings: data-src, data-alt, data-href
  document.querySelectorAll("[data-src]").forEach(function (img) {
    var v = get(img.getAttribute("data-src"));
    if (v) img.src = v; else img.hidden = true;
  });
  document.querySelectorAll("[data-alt]").forEach(function (img) {
    img.alt = get(img.getAttribute("data-alt")) || "";
  });
  document.querySelectorAll("[data-href]").forEach(function (a) {
    a.href = get(a.getAttribute("data-href")) || "#";
  });
  var resume = $(".resume");
  if (resume && S.about.resume) resume.setAttribute("aria-label", S.about.resume.label + " (opens in a new tab)");

  var floral = $(".home__floral");
  if (floral && S.home.panelRightOverlay && S.home.panelRight) {
    floral.style.setProperty("--mask", 'url("' + S.home.panelRight + '")');
  } else if (floral) floral.hidden = true;

  var contactSection = $(".contact");
  if (contactSection && S.contact.background) {
    contactSection.style.backgroundImage = 'url("' + S.contact.background + '")';
  }

  // Text and paragraph lists: data-text="path" and data-paras="path.to.list"
  document.querySelectorAll("[data-text]").forEach(function (n) {
    var v = get(n.getAttribute("data-text"));
    if (v) n.textContent = v; else n.hidden = true;
  });
  document.querySelectorAll("[data-paras]").forEach(function (box) {
    var list = get(box.getAttribute("data-paras")) || [];
    if (typeof list === "string") list = [list];
    list.forEach(function (p) { box.appendChild(el("p", { text: p })); });
  });
  document.querySelectorAll("[data-bg]").forEach(function (n) {
    var v = get(n.getAttribute("data-bg"));
    if (v) n.style.backgroundImage = 'url("' + v + '")';
  });
  var swatches = $('[data-slot="palette"]');
  if (swatches && S.athleta) (S.athleta.palette || []).forEach(function (c) {
    var s = el("span", { "class": "ath-swatch" });
    s.style.background = c;
    swatches.appendChild(s);
  });

  // "← home" links
  var bh = S.backToHome || {};
  document.querySelectorAll('[data-slot="back-home"]').forEach(function (a) {
    a.setAttribute("aria-label", "Back to home");
    a.appendChild(el("span", { "class": "back-home__arrow", "aria-hidden": "true", text: "←" }));
    a.appendChild(bh.image ? el("img", { src: bh.image, alt: bh.alt || "home" }) : el("span", { text: bh.alt || "home" }));
  });

  // Home links (images of your handwritten titles)
  var ul = $('[data-slot="home-links"]');
  if (ul) (S.home.links || []).forEach(function (l) {
    var inner = l.image ? el("img", { src: l.image, alt: l.label }) : document.createTextNode(l.label);
    ul.appendChild(el("li", { "class": "nav-" + String(l.label).toLowerCase().replace(/[^a-z0-9]+/g, "-") }, [el("a", { href: l.href }, [inner])]));
  });

  // About paragraphs
  var about = $('[data-slot="about-paragraphs"]');
  if (about) (S.about.paragraphs || []).forEach(function (p) { about.appendChild(el("p", { text: p })); });

  // Projects
  var list = $('[data-slot="projects"]');
  var PAPER = {
    tape:  { paper: S.work.paperLandscape, shape: "landscape" },
    stack: { paper: S.work.paperPortrait,  shape: "portrait" }
  };
  function sheet(p, cfg, extraClass) {
    var photo = el("img", { "class": "print__photo", src: p.photo, alt: extraClass ? "" : (p.photoAlt || p.name), loading: "lazy" });
    return el("div", { "class": "print__sheet" + (extraClass ? " " + extraClass : "") }, [
      el("img", { "class": "print__paper", src: cfg.paper, alt: "", "aria-hidden": "true" }),
      el("div", { "class": "print__window" }, [photo])
    ]);
  }
  if (list) (S.work.projects || []).forEach(function (p, i) {
    var style = PAPER[p.photoStyle] ? p.photoStyle : "tape";
    var cfg = PAPER[style];
    var parts = [];
    if (style === "stack") {             // two prints peeking out behind
      parts.push(sheet(p, cfg, "print__sheet--back2"), sheet(p, cfg, "print__sheet--back1"));
    }
    parts.push(sheet(p, cfg));
    if (style === "tape" && S.work.tape) {
      parts.push(el("img", { "class": "print__tape", src: S.work.tape, alt: "", "aria-hidden": "true" }));
    }
    var frame = el("div", { "class": "print print--" + style + " print--" + cfg.shape }, parts);
    frame.style.setProperty("--tilt", (p.tilt || 0) + "deg");

    var logo = p.logo
      ? el("img", { "class": "project__logo", src: p.logo, alt: p.name, loading: "lazy" })
      : el("span", { "class": "project__name", text: p.name });
    if (p.logo && p.logoHeight) logo.style.setProperty("--logo", p.logoHeight);
    var heading = el("h2", { "class": "project__heading" }, [logo]);
    var desc = el("p", { "class": "project__desc", text: p.description });
    if (p.textAlign === "justify") desc.classList.add("is-justified");
    var more = (p.link && !p.page) ? el("a", { "class": "project__link", href: p.link, target: "_blank", rel: "noopener", text: "View project" }) : null;
    var media = el("div", { "class": "project__media" }, [frame]);
    var body = el("div", { "class": "project__body" }, [heading, el("hr", { "class": "project__rule" }), desc, more]);
    if (p.page) {   // the photo, logo and text all open the project's own page
      media = el("a", { "class": "project__media project__open", href: p.page, "aria-label": "Open the " + p.name + " project" }, [frame]);
      body = el("a", { "class": "project__body project__open", href: p.page }, [heading, el("hr", { "class": "project__rule" }), desc]);
    }

    list.appendChild(el("article", { "class": "project project--" + style + (p.page ? " has-page" : ""), id: "project-" + (i + 1) }, [media, body]));
  });

  // Contact details
  var c = S.contact, box = $('[data-slot="contact-details"]');
  function line(label, text, href, ext) {
    var a = href ? el("a", { href: href, text: text, target: ext ? "_blank" : "", rel: ext ? "noopener" : "" }) : document.createTextNode(text);
    var p = el("p", {});
    if (label) p.appendChild(document.createTextNode(label + ": "));
    p.appendChild(a);
    return p;
  }
  if (box) {
    if (c.instagramHandle) box.appendChild(line("Instagram", c.instagramHandle, c.instagramUrl, true));
    if (c.email) box.appendChild(line("Email", c.email, "mailto:" + c.email));
    if (c.phone) box.appendChild(line("Phone", c.phone, "tel:+1" + c.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")));
    if (c.location) box.appendChild(line("", c.location));
  }

  // Smooth scrolling between Home and About
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    e.preventDefault();
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    history.pushState(null, "", "#" + target.id);
  });
  if (location.hash) {
    var t = document.getElementById(location.hash.slice(1));
    if (t) window.addEventListener("load", function () { t.scrollIntoView(); });
  }

  // Add ?placeholders to the address to outline every placeholder image.
  if (/[?&]placeholders/.test(location.search)) body.classList.add("show-placeholders");
})();
