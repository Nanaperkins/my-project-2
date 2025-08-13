/* main.js — Hashira Web Design
   Adds: active nav, smooth scroll, header shadow, back-to-top, footer year,
         reveal animations, About title hover, Contact form helper,
         Mobile menu, Services filter.
   Works with: home.html, about.html, services.html, contact.html.
*/

(() => {
  // Helpers
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const on = (el, evt, fn, opts) => el && el.addEventListener(evt, fn, opts);

  // Inject small helper styles once
  (function injectBaseStyles() {
    if ($("#js-base-style")) return;
    const css = `
      .nav-links a[aria-current="page"]{background:#e9ecef;color:#007bff;border-radius:6px}
      /* Mobile menu styles */
      #menuToggle{display:none;align-items:center;justify-content:center;width:42px;height:42px;border:0;border-radius:8px;background:#007bff;color:#fff;cursor:pointer}
      @media (max-width: 860px){
        .site-header nav .nav-links{display:none}
        #menuToggle{display:inline-flex}
      }
      #mobileMenu{position:fixed;inset:0;display:none;background:rgba(0,0,0,.35);z-index:9998}
      #mobileMenu.open{display:block}
      #mobileMenu .panel{position:absolute;right:0;top:0;height:100%;width:min(82%,320px);background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.25);padding:16px}
      #mobileMenu .panel a{display:block;padding:12px 10px;border-radius:8px;color:#222;text-decoration:none}
      #mobileMenu .panel a:hover{background:#f1f5f9}
      /* Services filter */
      .filter-bar{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 18px}
      .filter-bar .chip{padding:8px 12px;border:1px solid #d0d7de;border-radius:999px;background:#fff;color:#111;cursor:pointer}
      .filter-bar .chip.active{background:#007bff;color:#fff;border-color:#007bff}
      .service-item{transition:.25s ease;will-change:transform,opacity}
      .service-item.hide{opacity:0;transform:scale(.98);pointer-events:none}
      /* Toast */
      #toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(16px);background:#121214;color:#fff;border:1px solid rgba(0,0,0,.25);padding:10px 14px;border-radius:10px;opacity:0;transition:.25s;z-index:9999;box-shadow:0 10px 24px rgba(0,0,0,.25)}
    `;
    const style = document.createElement("style");
    style.id = "js-base-style";
    style.textContent = css;
    document.head.appendChild(style);
  })();

  // 1) Active nav highlight
  (() => {
    const links = $$(".nav-links a");
    const path = (() => { const file = location.pathname.split("/").pop(); return file === "" ? "index.html" : file; })();
    links.forEach((a) => {
      const target = a.getAttribute("href");
      if (target === path) a.setAttribute("aria-current", "page");
    });
  })();

  // 2) Smooth scroll for hash links
  (() => {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  })();

  // 3) Sticky header shadow
  (() => {
    const header = $(".site-header");
    if (!header) return;
    const toggle = () => {
      if (window.scrollY > 8) {
        header.style.boxShadow = "0 6px 16px rgba(0,0,0,.15)";
        header.style.background = "linear-gradient(to right, #f0f8ff, #e6f7ff)";
      } else {
        header.style.boxShadow = "";
        header.style.background = "";
      }
    };
    on(window, "scroll", toggle);
    toggle();
  })();

  // 4) Back to top button
  (() => {
    if ($("#toTopAuto")) return;
    const btn = document.createElement("button");
    btn.id = "toTopAuto";
    btn.title = "Back to top";
    btn.setAttribute("aria-label","Back to top");
    btn.textContent = "↑";
    Object.assign(btn.style, {
      position: "fixed",
      right: "16px",
      bottom: "16px",
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      border: "0",
      cursor: "pointer",
      background: "#007bff",
      color: "#fff",
      boxShadow: "0 10px 24px rgba(0,0,0,.25)",
      opacity: "0",
      transform: "translateY(10px)",
      transition: ".2s",
      zIndex: "9997",
    });
    document.body.appendChild(btn);
    const show = (v) => {
      btn.style.opacity = v ? "1" : "0";
      btn.style.transform = v ? "none" : "translateY(10px)";
      btn.style.pointerEvents = v ? "auto" : "none";
    };
    on(window, "scroll", () => show(window.scrollY > 400));
    on(btn, "click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  })();

  // 5) Footer year
  (() => {
    const year = new Date().getFullYear();
    $$("footer p").forEach((p) => {
      p.textContent = p.textContent.replace(/\b20\d{2}\b/, year);
    });
  })();

  // 6) Reveal animations
  (() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.style.transform = "translateY(0)";
          e.target.style.opacity = "1";
          io.unobserve(e.target);
        });
      },
      { threshold: 0.12 }
    );

    const prep = (el) => {
      el.style.transform = "translateY(14px)";
      el.style.opacity = ".001";
      el.style.transition = ".45s ease";
      io.observe(el);
    };

    [".feature", ".testimonial", ".service-item", ".team-member"].forEach(
      (sel) => $$(sel).forEach(prep)
    );
  })();

  // 7) About page title hover
  (() => {
    const title = $("#title");
    if (!title) return;
    if (title.querySelector(".word")) return;
    const words = title.textContent.trim().split(/\s+/);
    title.innerHTML = words
      .map((w) => `<span class="word">${w}</span>`)
      .join(" ");
    $$(".word", title).forEach((word) => {
      on(word, "mouseover", () => word.classList.add("animate"));
      on(word, "mouseout", () => word.classList.remove("animate"));
    });
  })();

  // 8) Contact form helper
  (() => {
    const form = $(".contact-form form") || $("form[action='submit_form.php']");
    if (!form) return;
    const name = $("#name", form);
    const email = $("#email", form);
    const message = $("#message", form);
    const DRAFT_KEY = "hwb_contact_draft_v1";

    try {
      const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "{}");
      if (draft.name && name) name.value = draft.name;
      if (draft.email && email) email.value = draft.email;
      if (draft.message && message) message.value = draft.message;
    } catch {}

    form.addEventListener("input", () => {
      const payload = {
        name: name?.value || "",
        email: email?.value || "",
        message: message?.value || "",
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(payload));
    });

    const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (name && !name.value.trim()) return toast("Please enter your name");
      if (email && !isEmail(email.value.trim()))
        return toast("Please enter a valid email");
      if (message && message.value.trim().length < 10)
        return toast("Message is too short");

      const action = form.getAttribute("action") || "submit_form.php";
      const fd = new FormData(form);
      try {
        const res = await fetch(action, { method: "POST", body: fd });
        toast(
          res.ok
            ? "Message sent. Thank you."
            : "Submitted locally, backend not active yet"
        );
        localStorage.removeItem(DRAFT_KEY);
        form.reset();
      } catch {
        toast("Network issue. Your message is saved as a draft.");
      }
    });
  })();

  // 9) Mobile menu injection
  (() => {
    const header = $(".site-header");
    const navLinks = $(".site-header .nav-links");
    if (!header || !navLinks) return;

    // Add toggle button beside the logo if not present
    if (!$("#menuToggle")) {
      const btn = document.createElement("button");
      btn.id = "menuToggle";
      btn.setAttribute("aria-label", "Open menu");
      btn.innerHTML = "☰";
      // place after logo
      const logo = $(".site-header .logo");
      if (logo && logo.parentElement === header) {
        header.insertBefore(btn, header.children[1]);
      } else {
        header.appendChild(btn);
      }

      // Build overlay with cloned links
      const overlay = document.createElement("div");
      overlay.id = "mobileMenu";
      overlay.innerHTML = `
        <div class="panel" role="dialog" aria-modal="true">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
            <strong>Menu</strong>
            <button id="menuClose" aria-label="Close" style="border:0;background:#f1f5f9;border-radius:8px;padding:6px 10px;cursor:pointer">✕</button>
          </div>
          <nav class="stack"></nav>
        </div>`;
      document.body.appendChild(overlay);
      const stack = $(".stack", overlay);
      // clone links
      const clone = navLinks.cloneNode(true);
      clone.style.listStyle = "none";
      clone.style.padding = "0";
      // unwrap <li> to plain anchors for the mobile list
      const anchors = $$("a", clone);
      anchors.forEach((a) => {
        const link = a.cloneNode(true);
        link.removeAttribute("aria-current");
        const wrap = document.createElement("div");
        wrap.appendChild(link);
        stack.appendChild(link);
      });

      const open = () => {
        overlay.classList.add("open");
        document.documentElement.style.overflow = "hidden";
      };
      const close = () => {
        overlay.classList.remove("open");
        document.documentElement.style.overflow = "";
      };
      on(btn, "click", open);
      on($("#menuClose", overlay), "click", close);
      on(overlay, "click", (e) => {
        if (e.target === overlay) close();
      });
      on(stack, "click", (e) => {
        if (e.target.matches("a")) close();
      });
    }
  })();

  // 10) Services filter
  (() => {
    if (!document.body.classList.contains("services-page")) return;
    const grid = $(".service-grid");
    if (!grid) return;

    // Read titles and auto tag with categories
    const items = $$(".service-item", grid);
    const cats = [
      "Design",
      "Development",
      "SEO",
      "E-Commerce",
      "Branding",
      "Content",
      "Marketing",
      "Support",
    ];
    const map = new Map(); // item -> category
    items.forEach((it) => {
      const title = (it.querySelector("h2")?.textContent || "").toLowerCase();
      let cat = "Other";
      if (title.includes("design")) cat = "Design";
      else if (title.includes("develop")) cat = "Development";
      else if (title.includes("seo")) cat = "SEO";
      else if (title.includes("commerce") || title.includes("shop"))
        cat = "E-Commerce";
      else if (title.includes("brand")) cat = "Branding";
      else if (title.includes("content")) cat = "Content";
      else if (title.includes("market")) cat = "Marketing";
      else if (title.includes("support") || title.includes("maint"))
        cat = "Support";
      map.set(it, cat);
      it.dataset.cat = cat;
    });

    // Build filter bar before grid
    const bar = document.createElement("div");
    bar.className = "filter-bar";
    const allBtn = chip("All", true);
    bar.appendChild(allBtn);
    const uniqueCats = Array.from(new Set([...map.values()])).filter(
      (c) => c !== "Other"
    );
    uniqueCats.forEach((c) => bar.appendChild(chip(c)));
    if ([...map.values()].includes("Other")) bar.appendChild(chip("Other"));
    grid.parentElement.insertBefore(bar, grid);

    function chip(label, active = false) {
      const b = document.createElement("button");
      b.className = "chip" + (active ? " active" : "");
      b.type = "button";
      b.textContent = label;
      on(b, "click", () => {
        $$(".filter-bar .chip").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        applyFilter(label);
      });
      return b;
    }

    function applyFilter(label) {
      items.forEach((it) => {
        const show = label === "All" ? true : it.dataset.cat === label;
        if (show) {
          it.classList.remove("hide");
          it.style.display = "";
        } else {
          it.classList.add("hide");
          setTimeout(() => {
            it.style.display = "none";
          }, 180);
        }
      });
    }
  })();

  // 11) Toast utility
  function toast(msg) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = "1";
    t.style.transform = "translateX(-50%)";
    clearTimeout(t._timer);
    t._timer = setTimeout(() => {
      t.style.opacity = "0";
      t.style.transform = "translateX(-50%) translateY(16px)";
    }, 2200);
  }
})();
