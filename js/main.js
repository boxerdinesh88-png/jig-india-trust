/* ==========================================================================
   Aarambh Foundation — interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  var body = document.body;

  /* ---------- Sticky header ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav-links");

  function closeNav() {
    body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus({ preventScroll: true });
      }
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });

    document.addEventListener("click", function (e) {
      if (!body.classList.contains("nav-open")) return;
      if (nav.contains(e.target) || toggle.contains(e.target)) return;
      closeNav();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = el.getAttribute("data-delay") || 0;
          el.style.transitionDelay = delay + "ms";
          el.classList.add("in");
          io.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var target = parseFloat(el.getAttribute("data-count"));
        var suffix = el.getAttribute("data-suffix") || "";
        var prefix = el.getAttribute("data-prefix") || "";
        var decimals = (el.getAttribute("data-decimals") || "0") | 0;
        if (reduce) {
          el.textContent = prefix + target.toLocaleString("en-IN") + suffix;
          co.unobserve(el);
          return;
        }
        var start = null;
        var duration = 1600;
        function tick(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var value = target * eased;
          el.textContent =
            prefix +
            value.toLocaleString("en-IN", {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            }) +
            suffix;
          if (p < 1) requestAnimationFrame(tick);
          else {
            el.textContent = prefix + target.toLocaleString("en-IN") + suffix;
          }
        }
        requestAnimationFrame(tick);
        co.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { co.observe(c); });
  }

  /* ---------- Toast ---------- */
  var toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  document.body.appendChild(toast);
  var toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 4200);
  }

  /* ---------- Form handling (static demo) ---------- */
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = form.querySelectorAll("[required]");
      var valid = true;
      required.forEach(function (field) {
        if (!field.value.trim()) {
          valid = false;
          field.style.borderColor = "#cf6142";
          field.addEventListener("input", function reset() {
            field.style.borderColor = "";
            field.removeEventListener("input", reset);
          });
        }
      });
      if (!valid) {
        showToast("Please fill in the highlighted fields.");
        return;
      }

      var endpoint = form.getAttribute("data-endpoint");
      var status = form.querySelector(".form-status");
      var successText = form.getAttribute("data-success") || "Thank you! We will get back to you soon.";

      function succeed() {
        if (status) {
          status.classList.add("show");
          status.innerHTML =
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span>' +
            successText +
            "</span>";
        }
        showToast(successText);
        form.reset();
        form.querySelectorAll(".tier.is-active").forEach(function (t) {
          t.classList.remove("is-active");
        });
        var amountLabel = document.getElementById("donate-amount");
        if (amountLabel) amountLabel.textContent = "₹1,500";
      }

      if (endpoint) {
        var data = new FormData(form);
        fetch(endpoint, {
          method: "POST",
          body: data,
          headers: { Accept: "application/json" },
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Request failed");
            succeed();
          })
          .catch(function () {
            showToast("Something went wrong. Please email us instead.");
          });
      } else {
        succeed();
      }
    });
  });

  /* ---------- Donation tiers ---------- */
  var tiers = document.querySelectorAll(".tier");
  if (tiers.length) {
    var amountNode = document.getElementById("donate-amount");
    var amountInput = document.getElementById("donation-amount-input");
    tiers.forEach(function (tier) {
      tier.addEventListener("click", function () {
        tiers.forEach(function (t) { t.classList.remove("is-active"); });
        tier.classList.add("is-active");
        var amt = tier.getAttribute("data-amount");
        if (amountNode) amountNode.textContent = "₹" + Number(amt).toLocaleString("en-IN");
        if (amountInput) amountInput.value = amt;
      });
    });
  }

  /* ---------- Copy buttons ---------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      function done() {
        var old = btn.textContent;
        btn.textContent = "Copied!";
        setTimeout(function () { btn.textContent = old; }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
          showToast("Copy failed — please copy manually.");
        });
      } else {
        var tmp = document.createElement("textarea");
        tmp.value = value;
        document.body.appendChild(tmp);
        tmp.select();
        try { document.execCommand("copy"); done(); } catch (err) { /* noop */ }
        document.body.removeChild(tmp);
      }
    });
  });

  /* ---------- Newsletter ---------- */
  document.querySelectorAll("form[data-newsletter]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector('input[type="email"]');
      if (!input || !input.value || input.value.indexOf("@") === -1) {
        showToast("Please enter a valid email address.");
        if (input) input.focus();
        return;
      }
      showToast("You're on the list — thank you for staying close to the work.");
      form.reset();
    });
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Smooth anchor offset for sticky header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (!id || id === "#") return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: top, behavior: "smooth" });
      history.replaceState(null, "", id);
    });
  });
})();
