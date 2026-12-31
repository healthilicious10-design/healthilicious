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
  const selectedOptions = new Map();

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

  function buildItemOrderUrl(item, qty, selectedChoice) {
    const total = formatPrice(Number(item.price) * qty);
    const details = [item.unit, item.protein].filter(Boolean).join(" • ");
    const detailPart = details ? ` (${details})` : "";
    const choiceLine = selectedChoice
      ? `• ${item.optionLabel || "Choice"}: ${selectedChoice}\n`
      : "";
    const msg =
      `Hello ${cfg.brandName || "Healthilicious"}! I would like to order:\n` +
      `• Item: ${item.name}${detailPart}\n` +
      choiceLine +
      `• Quantity: ${qty}\n` +
      `• Offer Price Total: ${total}\n\n` +
      `Please confirm availability and order details.`;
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

    const socialRow = document.getElementById("social-links");
    if (socialRow && Array.isArray(cfg.socials) && cfg.socials.length > 0) {
      socialRow.innerHTML = cfg.socials
        .map(
          (s) =>
            `<a class="social-chip" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)}</a>`
        )
        .join("");
    }

    // Update JSON-LD structured data dynamically (grouped by MenuSection)
    const schemaEl = document.getElementById("seo-schema");
    if (schemaEl) {
      try {
        const schema = JSON.parse(schemaEl.textContent);
        const siteOrigin = "https://healthilicious.co.in/";
        const grouped = new Map();
        items.forEach((item) => {
          const cat = item.category || "Menu";
          if (!grouped.has(cat)) grouped.set(cat, []);
          grouped.get(cat).push({
            "@type": "MenuItem",
            name: item.name,
            description: item.description,
            image: item.image ? `${siteOrigin}${item.image}` : undefined,
            offers: {
              "@type": "Offer",
              price: String(item.price),
              priceCurrency: currency === "₹" ? "INR" : "USD",
              availability: "https://schema.org/InStock"
            }
          });
        });

        const menuObj = {
          "@type": "Menu",
          name: `${cfg.brandName || "Healthilicious"} Menu`,
          hasMenuSection: Array.from(grouped.entries()).map(([catName, catItems]) => ({
            "@type": "MenuSection",
            name: catName,
            hasMenuItem: catItems
          }))
        };

        if (Array.isArray(schema["@graph"])) {
          const businessNode = schema["@graph"].find(
            (n) => n && n["@type"] === "FoodEstablishment"
          );
          if (businessNode) {
            businessNode.name = cfg.brandName || businessNode.name;
            businessNode.telephone = cfg.displayPhone || businessNode.telephone;
            businessNode.hasMenu = menuObj;
          }
        } else {
          schema.name = cfg.brandName || schema.name;
          schema.telephone = cfg.displayPhone || schema.telephone;
          schema.hasMenu = menuObj;
        }
        schemaEl.textContent = JSON.stringify(schema);
      } catch (_) {
        // Keep static JSON-LD fallback
      }
    }
  }

  // --- Hero Featured Bowls Carousel (Chicken Bowl, Veg Bowl, Oats Bowl) ---
  function initHeroCarousel() {
    const carousel = document.getElementById("hero-carousel");
    const track = document.getElementById("carousel-track");
    const dotsWrap = document.getElementById("carousel-dots");

    if (!carousel || !track || !dotsWrap) return;

    const featuredIds = [
      { id: "large-chicken-bowl", tab: "Chicken Bowl" },
      { id: "large-veg-bowl", tab: "Veg Bowl" },
      { id: "santas-banana-oats", tab: "Oats Bowl" },
      { id: "broccoli-cream-soup", tab: "Winter Soup" },
      { id: "chocolate-protein-shake", tab: "Protein Shake" }
    ];

    const slides = featuredIds
      .map((entry) => {
        const item = items.find((i) => i.id === entry.id);
        return item ? { item, tab: entry.tab } : null;
      })
      .filter(Boolean);

    if (slides.length === 0) return;

    track.innerHTML = slides
      .map(({ item }, idx) => {
        const strike = item.regularPrice
          ? `<span class="price-strike">${escapeHtml(formatPrice(item.regularPrice))}</span>`
          : "";
        const altText = `${item.name} — ${item.protein || item.category} by Healthilicious Kolkata`;
        const imgPriority = idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"';
        return `
          <div class="carousel-slide">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(altText)}" width="1152" height="864" ${imgPriority} decoding="async">
            <div class="carousel-slide-overlay">
              <div class="carousel-slide-meta">
                <span class="carousel-slide-badge">${escapeHtml(item.protein || item.category)}</span>
                <h2 class="carousel-slide-title">${escapeHtml(item.name)}</h2>
                <p class="carousel-slide-sub">${escapeHtml(item.unit || "")}</p>
              </div>
              <div class="carousel-slide-cta">
                <span class="carousel-price">${strike}${escapeHtml(formatPrice(item.price))}</span>
                <a href="${escapeHtml(buildItemOrderUrl(item, 1))}" class="btn btn-wa btn-sm" target="_blank" rel="noopener noreferrer">
                  Order Now →
                </a>
              </div>
            </div>
          </div>`;
      })
      .join("");

    dotsWrap.innerHTML = slides
      .map(
        ({ tab }, idx) => `
          <button
            type="button"
            class="carousel-dot ${idx === 0 ? "active" : ""}"
            role="tab"
            aria-selected="${idx === 0 ? "true" : "false"}"
            aria-label="${escapeHtml(tab)}"
            data-slide="${idx}"
          ></button>`
      )
      .join("");

    let current = 0;
    let timerId = null;

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dotsWrap.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
        const active = idx === current;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    function stopAuto() {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
      }
    }

    function startAuto() {
      if (reducedMotion || timerId) return;
      timerId = setInterval(() => goTo(current + 1), 4200);
    }

    dotsWrap.querySelectorAll(".carousel-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.dataset.slide) || 0);
      });
    });

    // Touch swipe support
    let touchStartX = 0;
    track.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
      stopAuto();
    }, { passive: true });
    track.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) {
        goTo(dx < 0 ? current + 1 : current - 1);
      }
      startAuto();
    }, { passive: true });

    carousel.addEventListener("mouseenter", stopAuto);
    carousel.addEventListener("mouseleave", startAuto);
    carousel.addEventListener("focusin", stopAuto);
    carousel.addEventListener("focusout", startAuto);

    goTo(0);
    startAuto();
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
    "Winter Soups",
    "Shakes & Smoothies",
    "Poha",
    "Masala Oats",
    "Quinoa Bowl",
    "Sandwiches",
    "Toast",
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

    const q = searchQuery.trim().toLowerCase().replace(/\s+/g, " ");
    const tokens = q ? q.split(" ") : [];
    let filtered = items.filter((item) => {
      // When searching, match across ALL menu items regardless of active category tab
      const catMatch =
        q.length > 0 ||
        activeCategory === "All" ||
        (activeCategory === "Most Ordered" ? Boolean(item.mostOrdered) : item.category === activeCategory);

      if (!catMatch) return false;
      if (!q) return true;

      const searchableText = [
        item.name,
        item.description,
        item.category,
        item.protein,
        item.unit,
        item.badge,
        Array.isArray(item.options) ? item.options.join(" ") : ""
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .replace(/\s+/g, " ");

      // Match either exact substring or all space-separated substrings across title/description/details
      return searchableText.includes(q) || tokens.every((tok) => searchableText.includes(tok));
    });

    if (!q && activeCategory === "Most Ordered") {
      filtered = [...filtered].sort((a, b) => (a.popularOrder || 99) - (b.popularOrder || 99));
    } else if (!q && activeCategory !== "All") {
      filtered = [...filtered].sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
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
        const hasOptions = Array.isArray(item.options) && item.options.length > 0;
        const selectedChoice = hasOptions
          ? selectedOptions.get(item.id) || item.options[0]
          : "";
        if (hasOptions && !selectedOptions.has(item.id)) {
          selectedOptions.set(item.id, selectedChoice);
        }

        const altText = `${item.name} — ${item.category}${item.protein ? ` (${item.protein})` : ""} at Healthilicious Kolkata`;
        const isPoster = item.imageFit === "contain";
        const visualMarkup = item.image
          ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(altText)}" width="1152" height="864" loading="lazy" decoding="async">`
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

        const optionsMarkup = hasOptions
          ? `<div class="food-options" role="radiogroup" aria-label="${escapeHtml(item.optionLabel || "Choice")} for ${escapeHtml(item.name)}">
              <span class="food-options-label">${escapeHtml(item.optionLabel || "Choice")}:</span>
              <div class="food-options-pills">
                ${item.options
                  .map(
                    (opt) =>
                      `<button type="button" class="option-pill ${opt === selectedChoice ? "active" : ""}" data-option="${escapeHtml(opt)}" aria-pressed="${opt === selectedChoice ? "true" : "false"}">${escapeHtml(opt)}</button>`
                  )
                  .join("")}
              </div>
            </div>`
          : "";

        return `
        <div class="food-card-wrap">
          <article class="food-card" data-id="${escapeHtml(item.id)}">
            <div class="food-visual${isPoster ? " poster-visual" : ""}">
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
              ${optionsMarkup}
              <div class="food-actions">
                <div class="qty-control" aria-label="Quantity for ${escapeHtml(item.name)}">
                  <button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
                  <span class="qty-value" data-qty>${qty}</span>
                  <button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
                </div>
                <a
                  href="${escapeHtml(buildItemOrderUrl(item, qty, selectedChoice))}"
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
      const optionBtns = card.querySelectorAll("[data-option]");

      optionBtns.forEach((optBtn) => {
        optBtn.addEventListener("click", () => {
          const choice = optBtn.dataset.option;
          selectedOptions.set(id, choice);
          optionBtns.forEach((b) => {
            const isActive = b === optBtn;
            b.classList.toggle("active", isActive);
            b.setAttribute("aria-pressed", String(isActive));
          });
          const qty = quantities.get(id) || 1;
          if (orderLink) orderLink.href = buildItemOrderUrl(item, qty, choice);
        });
      });

      card.querySelectorAll(".qty-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          let qty = quantities.get(id) || 1;
          qty = btn.dataset.action === "inc" ? Math.min(99, qty + 1) : Math.max(1, qty - 1);
          quantities.set(id, qty);
          if (qtySpan) qtySpan.textContent = String(qty);
          const choice = selectedOptions.get(id) || "";
          if (orderLink) orderLink.href = buildItemOrderUrl(item, qty, choice);
        });
      });
    });
  }

  // --- Search Input ---
  const searchInput = document.getElementById("menu-search");
  if (searchInput) {
    const handleSearch = (e) => {
      searchQuery = e.target.value || "";
      renderMenu();
    };
    searchInput.addEventListener("input", handleSearch);
    searchInput.addEventListener("search", handleSearch);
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
        (area ? `Area: ${area}\n` : "") +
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
  initHeroCarousel();
  renderCategories();
  renderMenu();
})();
