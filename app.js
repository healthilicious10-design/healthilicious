/**
 * ============================================================================
 * HEALTHILICIOUS — APP CONTROLLER
 * Drives the photorealistic 3D bowl showcase, renders MENU_ITEMS with 3D tilt,
 * strike-through regular prices, WhatsApp order URLs, and SEO JSON-LD.
 * ============================================================================
 */
(function () {
  "use strict";

  const cfg = window.SHOP_CONFIG || {};
  const items = Array.isArray(window.MENU_ITEMS) ? window.MENU_ITEMS : [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const currency = cfg.currency || "₹";

  let activeCategory = "All";
  let searchQuery = "";
  const quantities = new Map();

  // --- Helpers ---
  function sanitizePhone(num) {
    return String(num || "").replace(/[^\d]/g, "");
  }

  function buildWhatsAppUrl(message) {
    const phone = sanitizePhone(cfg.whatsappNumber);
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  function formatPrice(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return `${currency}${val}`;
    return Number.isInteger(n) ? `${currency}${n}` : `${currency}${n.toFixed(2)}`;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildItemOrderUrl(item, qty) {
    const total = formatPrice(Number(item.price) * qty);
    const details = [item.unit, item.protein].filter(Boolean).join(" • ");
    const detailPart = details ? ` (${details})` : "";
    const msg =
      `Hello ${cfg.brandName || "Healthilicious"}! I would like to order:\n` +
      `• Bowl: ${item.name}${detailPart}\n` +
      `• Quantity: ${qty}\n` +
      `• Offer Price Total: ${total}\n\n` +
      `Please confirm availability and free delivery details.`;
    return buildWhatsAppUrl(msg);
  }

  // --- Hydrate Brand, Contact & SEO Schema ---
  function hydrateShopDetails() {
    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.textContent = value;
    };

    setText("brand-name", cfg.brandName);
    setText("brand-tagline", cfg.tagline);
    setText("footer-brand", cfg.brandName);
    setText("copyright-brand", cfg.brandName);
    setText("footer-copy", cfg.footerCopy);
    setText("contact-address", cfg.address);
    setText("contact-hours", cfg.hours);
    setText("year", String(new Date().getFullYear()));

    const mark = document.querySelector(".brand-mark");
    if (mark && cfg.brandShort) mark.textContent = cfg.brandShort;

    const phoneEl = document.getElementById("contact-phone-link");
    if (phoneEl) {
      phoneEl.textContent = cfg.displayPhone || cfg.whatsappNumber;
      phoneEl.href = buildWhatsAppUrl(`Hello ${cfg.brandName || "Healthilicious"}! I would like to place an order.`);
    }

    const secPhoneEl = document.getElementById("contact-secondary-phone");
    if (secPhoneEl && cfg.secondaryPhone) {
      secPhoneEl.textContent = cfg.secondaryPhone;
      secPhoneEl.href = `tel:${cfg.secondaryPhone.replace(/\s+/g, "")}`;
    }

    const generalOrderUrl = buildWhatsAppUrl(
      `Hello ${cfg.brandName || "Healthilicious"}! I would like to order a healthy bowl from your Christmas & New Year Special Menu.`
    );
    ["nav-wa-cta", "hero-wa-cta", "floating-wa"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.href = generalOrderUrl;
    });

    const deliveryInquiryUrl = buildWhatsAppUrl(
      `Hello ${cfg.brandName || "Healthilicious"}! I would like to know more about delivery beyond Phoolbagan, Kankurgachi, Beliaghata & Sealdah.`
    );
    document.querySelectorAll(".js-wa-delivery").forEach((el) => {
      el.href = deliveryInquiryUrl;
    });

    const socialRow = document.getElementById("social-links");
    if (socialRow && Array.isArray(cfg.socials) && cfg.socials.length > 0) {
      socialRow.innerHTML = cfg.socials
        .map(
          (s) =>
            `<a class="social-chip" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
        )
        .join("");
    }

    // Update JSON-LD structured data dynamically
    const schemaEl = document.getElementById("seo-schema");
    if (schemaEl) {
      try {
        const schema = JSON.parse(schemaEl.textContent);
        schema.name = cfg.brandName || schema.name;
        schema.telephone = cfg.displayPhone || schema.telephone;
        schema.hasMenu = {
          "@type": "Menu",
          hasMenuSection: [
            {
              "@type": "MenuSection",
              name: "Healthilicious Special Menu",
              hasMenuItem: items.map((item) => ({
                "@type": "MenuItem",
                name: item.name,
                description: item.description,
                offers: {
                  "@type": "Offer",
                  price: String(item.price),
                  priceCurrency: currency === "₹" ? "INR" : "USD"
                }
              }))
            }
          ]
        };
        schemaEl.textContent = JSON.stringify(schema);
      } catch (_) {
        // Keep static JSON-LD fallback
      }
    }
  }

  // --- Photorealistic 3D Hero Stage ---
  function initHero3DStage() {
    const viewport = document.getElementById("bowl-3d-viewport");
    const frame = viewport ? viewport.querySelector(".bowl-3d-frame") : null;
    const shadow = viewport ? viewport.querySelector(".bowl-3d-shadow") : null;
    const imgEl = document.getElementById("stage-bowl-img");
    const proteinEl = document.getElementById("stage-protein-tag");
    const calEl = document.getElementById("stage-cal-tag");
    const captionEl = document.getElementById("stage-dish-caption");
    const orderBtn = document.getElementById("stage-order-btn");
    const switcher = document.getElementById("stage-switcher");

    if (!viewport || !frame || !imgEl || !switcher) return;

    // Pick 4 representative bowls across Oats, Egg, Chicken, Veg
    const pickIds = [
      "large-chicken-bowl",
      "santas-banana-oats",
      "christmas-rainbow-fruit",
      "extra-large-veg-bowl"
    ];
    let featured = pickIds.map((id) => items.find((i) => i.id === id)).filter(Boolean);
    if (featured.length === 0) featured = items.filter((i) => i.image).slice(0, 4);
    if (featured.length === 0) return;

    function selectBowl(item) {
      imgEl.style.opacity = "0.65";
      imgEl.src = item.image;
      imgEl.alt = item.name;
      imgEl.onload = () => {
        imgEl.style.opacity = "1";
      };

      if (proteinEl) proteinEl.textContent = item.protein || item.badge || "Fresh Bowl";
      if (calEl) calEl.textContent = `Offer ${formatPrice(item.price)}`;
      if (captionEl) captionEl.textContent = item.name;
      if (orderBtn) orderBtn.href = buildItemOrderUrl(item, 1);

      switcher.querySelectorAll(".stage-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.id === item.id);
      });
    }

    const shortLabels = {
      "large-chicken-bowl": "Chicken",
      "santas-banana-oats": "Banana Oats",
      "christmas-rainbow-fruit": "Rainbow Fruit",
      "extra-large-veg-bowl": "XL Veg"
    };

    switcher.innerHTML = featured
      .map((item, idx) => {
        const label = shortLabels[item.id] || item.name.split(" ").slice(0, 2).join(" ");
        return `
          <button type="button" class="stage-btn ${idx === 0 ? "active" : ""}" data-id="${escapeHtml(item.id)}">
            <img src="${escapeHtml(item.image)}" alt="" loading="lazy" decoding="async">
            <span>${escapeHtml(label)}</span>
          </button>`;
      })
      .join("");

    switcher.querySelectorAll(".stage-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = featured.find((i) => i.id === btn.dataset.id);
        if (found) selectBowl(found);
      });
    });

    selectBowl(featured[0]);

    if (reducedMotion) return;

    let isDragging = false;
    let raf = null;

    function apply3DTilt(nx, ny) {
      const rx = (-ny * 12).toFixed(2);
      const ry = (nx * 14).toFixed(2);
      const mx = (50 + nx * 35).toFixed(1);
      const my = (45 + ny * 35).toFixed(1);

      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        frame.style.transform = `translateZ(26px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        frame.style.setProperty("--mx", `${mx}%`);
        frame.style.setProperty("--my", `${my}%`);

        if (shadow) {
          shadow.style.setProperty("--sx", `${(-nx * 16).toFixed(1)}px`);
          shadow.style.setProperty("--sy", `${(-ny * 10).toFixed(1)}px`);
        }

        viewport.querySelectorAll(".stage-floating-tag").forEach((tag) => {
          tag.style.transform = `translate3d(${(nx * 10).toFixed(1)}px, ${(ny * 8).toFixed(1)}px, 64px)`;
        });
      });
    }

    function reset3DTilt() {
      if (raf) cancelAnimationFrame(raf);
      frame.style.transform = "translateZ(24px)";
      if (shadow) {
        shadow.style.setProperty("--sx", "0px");
        shadow.style.setProperty("--sy", "0px");
      }
      viewport.querySelectorAll(".stage-floating-tag").forEach((tag) => {
        tag.style.transform = "translateZ(62px)";
      });
    }

    viewport.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a")) return;
      isDragging = true;
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener("pointermove", (e) => {
      if (!isDragging && e.pointerType === "touch") return;
      const rect = viewport.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      apply3DTilt(nx, ny);
    });

    const release = () => {
      isDragging = false;
      reset3DTilt();
    };
    viewport.addEventListener("pointerup", release);
    viewport.addEventListener("pointercancel", release);
    viewport.addEventListener("pointerleave", release);
  }

  // --- 3D Pointer Tilt Physics for Cards ---
  function attach3DTilt(el) {
    if (reducedMotion || window.matchMedia("(hover: none)").matches) return;

    let raf = null;
    const maxTilt = 8;

    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rx = (0.5 - py) * maxTilt * 2;
        const ry = (px - 0.5) * maxTilt * 2;
        el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
        el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      });
    });

    el.addEventListener("pointerleave", () => {
      if (raf) cancelAnimationFrame(raf);
      el.style.transform = "";
    });
  }

  // --- Category Rendering ---
  const FILTER_ORDER = [
    "All",
    "Most Ordered",
    "Non-Veg Bowls",
    "Veg Bowls",
    "Oats & Fruits",
    "Combos"
  ];

  function renderCategories() {
    const bar = document.getElementById("category-bar");
    if (!bar) return;

    const existingCats = new Set(items.map((i) => i.category).filter(Boolean));
    const cats = FILTER_ORDER.filter(
      (cat) => cat === "All" || cat === "Most Ordered" || existingCats.has(cat)
    );
    existingCats.forEach((cat) => {
      if (!cats.includes(cat)) cats.push(cat);
    });

    bar.innerHTML = cats
      .map(
        (cat) => `
        <button
          type="button"
          class="cat-pill ${cat === activeCategory ? "active" : ""}"
          role="tab"
          aria-selected="${cat === activeCategory ? "true" : "false"}"
          data-category="${escapeHtml(cat)}"
        >${escapeHtml(cat)}</button>`
      )
      .join("");

    bar.querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderCategories();
        renderMenu();
      });
    });
  }

  // --- Render Menu Grid ---
  function renderMenu() {
    const grid = document.getElementById("menu-grid");
    const emptyEl = document.getElementById("menu-empty");
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    let filtered = items.filter((item) => {
      const catMatch =
        activeCategory === "All" ||
        (activeCategory === "Most Ordered" ? Boolean(item.mostOrdered) : item.category === activeCategory);
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        (item.protein && item.protein.toLowerCase().includes(q));
      return catMatch && textMatch;
    });

    if (activeCategory === "Most Ordered") {
      filtered = [...filtered].sort((a, b) => (a.popularOrder || 99) - (b.popularOrder || 99));
    }

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.classList.remove("hidden");
      return;
    }

    if (emptyEl) emptyEl.classList.add("hidden");

    grid.innerHTML = filtered
      .map((item) => {
        const qty = quantities.get(item.id) || 1;
        const visualMarkup = item.image
          ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" width="720" height="540" loading="lazy" decoding="async">`
          : `<span class="food-emoji-3d" aria-hidden="true">${escapeHtml(item.emoji || "🥗")}</span>`;

        const badgeMarkup = item.badge
          ? `<span class="food-badge">${escapeHtml(item.badge)}</span>`
          : "";

        const macroMarkup = item.protein
          ? `<span class="food-macro-chip">${escapeHtml(item.protein)}</span>`
          : "";

        const regularStrike = item.regularPrice
          ? `<span class="price-strike">${escapeHtml(formatPrice(item.regularPrice))}</span>`
          : "";

        return `
        <div class="food-card-wrap">
          <article class="food-card" data-id="${escapeHtml(item.id)}">
            <div class="food-visual">
              ${visualMarkup}
              ${badgeMarkup}
              ${macroMarkup}
              <span class="food-price-tag">${regularStrike}${escapeHtml(formatPrice(item.price))}</span>
            </div>
            <div class="food-body">
              <div class="food-meta">
                <span>${escapeHtml(item.category || "Healthy Bowl")}</span>
                <span>${escapeHtml(item.unit || "")}</span>
              </div>
              <h3 class="food-title">${escapeHtml(item.name)}</h3>
              <p class="food-desc">${escapeHtml(item.description)}</p>
              <div class="food-actions">
                <div class="qty-control" aria-label="Quantity for ${escapeHtml(item.name)}">
                  <button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
                  <span class="qty-value" data-qty>${qty}</span>
                  <button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
                </div>
                <a
                  href="${escapeHtml(buildItemOrderUrl(item, qty))}"
                  class="btn btn-wa order-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-order-link
                >Order Now</a>
              </div>
            </div>
          </article>
        </div>`;
      })
      .join("");

    grid.querySelectorAll(".food-card").forEach((card) => {
      attach3DTilt(card);
      const id = card.dataset.id;
      const item = items.find((x) => x.id === id);
      if (!item) return;

      const qtySpan = card.querySelector("[data-qty]");
      const orderLink = card.querySelector("[data-order-link]");

      card.querySelectorAll(".qty-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          let qty = quantities.get(id) || 1;
          qty = btn.dataset.action === "inc" ? Math.min(99, qty + 1) : Math.max(1, qty - 1);
          quantities.set(id, qty);
          if (qtySpan) qtySpan.textContent = String(qty);
          if (orderLink) orderLink.href = buildItemOrderUrl(item, qty);
        });
      });
    });
  }

  // --- Search Input ---
  const searchInput = document.getElementById("menu-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });
  }

  // --- Custom WhatsApp Inquiry Form ---
  const inquiryForm = document.getElementById("inquiry-form");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cust-name").value.trim();
      const area = document.getElementById("cust-area").value.trim();
      const message = document.getElementById("cust-msg").value.trim();

      const fullMsg =
        `Hello ${cfg.brandName || "Healthilicious"}!\n` +
        `Name: ${name}\n` +
        (area ? `Delivery Area: ${area}\n` : "") +
        `Order / Inquiry: ${message}`;

      window.open(buildWhatsAppUrl(fullMsg), "_blank", "noopener,noreferrer");
    });
  }

  // --- Mobile Navigation Toggle ---
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  document.querySelectorAll(".tilt-card").forEach(attach3DTilt);

  hydrateShopDetails();
  initHero3DStage();
  renderCategories();
  renderMenu();
})();
