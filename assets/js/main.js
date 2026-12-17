/* FishV6A 站点脚本：主题切换、中英文切换、移动端导航、复制 */
(function () {
  "use strict";

  var root = document.documentElement;
  var I18N = window.__I18N__ || {};
  var siteTitle = root.getAttribute("data-site-title") || "";
  var siteName = root.getAttribute("data-site-name") || "";

  /* ---------- 语言切换（默认英文） ---------- */
  function storedLang() {
    try {
      return localStorage.getItem("lang") === "zh" ? "zh" : "en";
    } catch (e) {
      return "en";
    }
  }

  function dict(lang) {
    return I18N[lang] || I18N.en || {};
  }

  function format(str, vars) {
    return String(str || "").replace(/\{(\w+)\}/g, function (m, key) {
      return Object.prototype.hasOwnProperty.call(vars, key) ? vars[key] : m;
    });
  }

  var currentLang = storedLang();

  function labelFor(el, lang) {
    if (lang === "zh") {
      return el.getAttribute("data-label-zh") || el.getAttribute("data-label") || el.textContent;
    }
    return el.getAttribute("data-label") || el.textContent;
  }

  function setTextFor(el, lang) {
    if (el.hasAttribute("data-copy")) {
      el.textContent = labelFor(el, lang);
      el.classList.remove("is-copied");
      return;
    }
    if (el.tagName === "META") {
      el.setAttribute("content", lang === "zh" ? el.getAttribute("data-zh") : (el.getAttribute("data-en") || el.getAttribute("content")));
      return;
    }
    el.textContent = lang === "zh" ? el.getAttribute("data-zh") : (el.getAttribute("data-en") || el.textContent);
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === "zh" ? "zh" : "en";
    var d = dict(currentLang);
    var vars = { site: siteTitle, name: siteName };
    root.lang = currentLang === "zh" ? "zh-CN" : "en";

    Array.prototype.forEach.call(document.querySelectorAll("[data-zh]"), function (el) {
      if (!el.hasAttribute("data-en")) {
        if (el.tagName === "META") el.setAttribute("data-en", el.getAttribute("content") || "");
        else if (!el.hasAttribute("data-copy")) el.setAttribute("data-en", el.textContent);
      }
      setTextFor(el, currentLang);
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      el.textContent = format(d[el.getAttribute("data-i18n")] || el.textContent, vars);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (el) {
      el.setAttribute("aria-label", format(d[el.getAttribute("data-i18n-aria")] || "", vars));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-title]"), function (el) {
      el.setAttribute("title", format(d[el.getAttribute("data-i18n-title")] || "", vars));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-alt]"), function (el) {
      el.setAttribute("alt", format(d[el.getAttribute("data-i18n-alt")] || "", vars));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-copy]"), function (el) {
      var value = el.getAttribute("data-copy") || "";
      el.setAttribute("title", format(d.copy_hint || "", { value: value }));
    });

    var langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.textContent = currentLang === "en" ? (d.lang_label_to_zh || "中文") : (d.lang_label_to_en || "EN");
      langToggle.setAttribute("aria-label", currentLang === "en" ? (d.lang_aria_to_zh || "") : (d.lang_aria_to_en || ""));
      langToggle.setAttribute("title", d.lang_title || "");
    }

    if (navToggle && nav) {
      navToggle.setAttribute("aria-label", nav.classList.contains("is-open") ? (d.nav_close || "") : (d.nav_open || ""));
    }

    updateCodeCopyButtons(d);

    if (persist) {
      try { localStorage.setItem("lang", currentLang); } catch (e) {}
    }
  }

  var langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      applyLanguage(currentLang === "en" ? "zh" : "en", true);
    });
  }

  /* ---------- 主题切换（逻辑保持不变） ---------- */
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }

  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(currentTheme() === "dark"));
    toggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next);
      toggle.setAttribute("aria-pressed", String(next === "dark"));
    });
  }

  /* 用户未手动选择过时，跟随系统偏好变化 */
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function (e) {
      var stored = null;
      try { stored = localStorage.getItem("theme"); } catch (err) {}
      if (stored !== "light" && stored !== "dark") {
        root.setAttribute("data-theme", e.matches ? "dark" : "light");
      }
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }

  /* ---------- 移动端导航 ---------- */
  var navToggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      var d = dict(currentLang);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? (d.nav_close || "") : (d.nav_open || ""));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", dict(currentLang).nav_open || "");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", dict(currentLang).nav_open || "");
        navToggle.focus();
      }
    });
  }

  /* ---------- 复制文本 ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(area);
      ok ? resolve() : reject();
    });
  }

  /* ---------- 代码块复制按钮 ---------- */
  var codeCopyButtons = [];

  function updateCodeCopyButtons(d) {
    Array.prototype.forEach.call(codeCopyButtons, function (btn) {
      btn.setAttribute("aria-label", d.code_copy_aria || "Copy code");
      if (!btn.classList.contains("is-copied")) {
        btn.textContent = d.code_copy || "Copy";
      }
    });
  }

  var blocks = document.querySelectorAll(".prose pre");
  Array.prototype.forEach.call(blocks, function (pre) {
    var code = pre.querySelector("code") || pre;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy";
    btn.textContent = dict(currentLang).code_copy || "Copy";
    btn.setAttribute("aria-label", dict(currentLang).code_copy_aria || "Copy code");
    btn.addEventListener("click", function () {
      copyText(code.textContent).then(
        function () {
          var d = dict(currentLang);
          btn.textContent = d.copied || "Copied";
          btn.classList.add("is-copied");
          setTimeout(function () {
            btn.textContent = dict(currentLang).code_copy || "Copy";
            btn.classList.remove("is-copied");
          }, 1600);
        },
        function () {
          var d = dict(currentLang);
          btn.textContent = d.copy_failed || "Copy failed";
          setTimeout(function () {
            btn.textContent = dict(currentLang).code_copy || "Copy";
          }, 1600);
        }
      );
    });
    pre.appendChild(btn);
    codeCopyButtons.push(btn);
  });

  /* ---------- 全局提示条 ---------- */
  var toastTimer = null;
  function showToast(message) {
    var toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "site-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  /* ---------- 复制联系方式（微信、邮箱等） ---------- */
  var copyButtons = document.querySelectorAll("[data-copy]");
  Array.prototype.forEach.call(copyButtons, function (el) {
    el.addEventListener("click", function () {
      var value = el.getAttribute("data-copy");
      var d = dict(currentLang);
      var label = currentLang === "zh"
        ? (el.getAttribute("data-label-zh") || el.getAttribute("data-label") || "")
        : (el.getAttribute("data-label") || "");
      copyText(value).then(
        function () {
          el.textContent = d.copied || "Copied";
          el.classList.add("is-copied");
          showToast(label
            ? format(d.toast_copied_label || "{label}: {value}", { label: label, value: value })
            : format(d.toast_copied || "Copied: {value}", { value: value }));
          setTimeout(function () {
            el.textContent = labelFor(el, currentLang);
            el.classList.remove("is-copied");
          }, 1600);
        },
        function () {
          el.textContent = d.copy_failed || "Copy failed";
          setTimeout(function () {
            el.textContent = labelFor(el, currentLang);
          }, 1600);
        }
      );
    });
  });

  /* ---------- 联系方式：点击展开信息 + 手动复制 ---------- */
  var contactToggles = document.querySelectorAll(".contact-toggle");
  Array.prototype.forEach.call(contactToggles, function (btn) {
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      if (!panel) return;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });

  var contactCopyButtons = document.querySelectorAll(".contact-copy");
  Array.prototype.forEach.call(contactCopyButtons, function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy-value") || "";
      var d = dict(currentLang);
      var label = currentLang === "zh"
        ? (btn.getAttribute("data-label-zh") || btn.getAttribute("data-label") || "")
        : (btn.getAttribute("data-label") || "");
      copyText(value).then(
        function () {
          btn.textContent = d.copied || "Copied";
          btn.classList.add("is-copied");
          showToast(label
            ? format(d.toast_copied_label || "{label}: {value}", { label: label, value: value })
            : format(d.toast_copied || "Copied: {value}", { value: value }));
          setTimeout(function () {
            btn.textContent = dict(currentLang).copy_button || "Copy";
            btn.classList.remove("is-copied");
          }, 1600);
        },
        function () {
          btn.textContent = d.copy_failed || "Copy failed";
          setTimeout(function () {
            btn.textContent = dict(currentLang).copy_button || "Copy";
          }, 1600);
        }
      );
    });
  });

  /* 初始化语言 */
  applyLanguage(currentLang, false);
})();
