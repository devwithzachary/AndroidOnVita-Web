(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var mobileBtn = document.getElementById("mobile-toggle");
  var navLinks = document.getElementById("nav-links");

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      if (themeBtn) {
        themeBtn.setAttribute("aria-pressed", "true");
        themeBtn.setAttribute("aria-label", "Switch to dark theme");
      }
    } else {
      root.removeAttribute("data-theme");
      if (themeBtn) {
        themeBtn.setAttribute("aria-pressed", "false");
        themeBtn.setAttribute("aria-label", "Switch to light theme");
      }
    }
  }

  try {
    var saved = localStorage.getItem("aov-theme");
    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    }
  } catch (e) {}

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("aov-theme", next);
      } catch (e) {}
    });
  }

  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Install method tabs
  var tabBtns = document.querySelectorAll(".tab-btn");
  var tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = btn.getAttribute("data-tab");
      tabBtns.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      tabPanels.forEach(function (panel) {
        panel.classList.toggle("active", panel.id === target);
      });
    });
  });

  // Copy buttons
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var block = btn.parentElement;
      var pre = block ? block.querySelector("pre") : null;
      if (!pre || !navigator.clipboard) return;
      navigator.clipboard.writeText(pre.textContent).then(function () {
        var orig = btn.textContent;
        btn.textContent = "Copied";
        setTimeout(function () {
          btn.textContent = orig;
        }, 1600);
      }).catch(function () {});
    });
  });

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.parentElement;
      var open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  // Non-blocking GitHub Releases latest version check (graceful fallback to v0.1.0)
  fetch("https://api.github.com/repos/devwithzachary/AndroidOnVita/releases/latest")
    .then(function (res) {
      return res.ok ? res.json() : null;
    })
    .then(function (data) {
      if (!data || !data.tag_name) return;
      var tag = data.tag_name;
      document.querySelectorAll("[data-latest-version]").forEach(function (el) {
        el.textContent = tag;
      });
    })
    .catch(function () {});
})();
