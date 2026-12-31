/**
 * ============================================================================
 * HEALTHILICIOUS — CRAFT YOUR OWN BOWL UI CONTROLLER
 * Wires BOWL_CONFIG + MENU_ITEMS + SHOP_CONFIG + BowlEngine to the DOM.
 * ============================================================================
 */
(function () {
  "use strict";

  const cfg = window.BOWL_CONFIG;
  const shop = window.SHOP_CONFIG || {};
  const menuItems = Array.isArray(window.MENU_ITEMS) ? window.MENU_ITEMS : [];
  const engine = window.BowlEngine;

  if (!cfg || !engine) return;

  const currency = (cfg.meta && cfg.meta.currency) || shop.currency || "₹";
  const whatsappNumber = shop.whatsappNumber || "919564338276";

  const state = {
    mode: "scratch", // "scratch" | "existing"
    recipeId: null,
    sizeId: "medium",
    goalId: null,
    selected: {},    // { [ingredientId]: qty }
    customGrams: {}  // { [ingredientId]: exact typed grams }
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatMoney(val) {
    return `${currency}${Math.round(Number(val) || 0)}`;
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function getActiveGoal() {
    if (!state.goalId) return null;
    return cfg.goals.find((g) => g.id === state.goalId) || null;
  }

  function hydrateChrome() {
    setText("cb-brand-name", shop.brandName || "Healthilicious");
    setText("cb-brand-tagline", shop.tagline || "Eat Healthy • Stay Healthy");
    setText("cb-year", String(new Date().getFullYear()));
    setText("nutrition-disclaimer-text", cfg.meta.nutritionDisclaimer);

    const navWa = document.getElementById("cb-nav-wa");
    if (navWa) {
      navWa.href = engine.buildWhatsAppUrl(
        `Hello ${shop.brandName || "Healthilicious"}! I would like to customise a healthy bowl.`,
        whatsappNumber
      );
    }

    const toggle = document.getElementById("cb-nav-toggle");
    const nav = document.getElementById("cb-primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function setMode(mode) {
    state.mode = mode === "existing" ? "existing" : "scratch";
    const existingBtn = document.getElementById("mode-existing-btn");
    const scratchBtn = document.getElementById("mode-scratch-btn");
    const recipePanel = document.getElementById("recipe-picker-panel");
    const sizePanel = document.getElementById("step-size");

    if (existingBtn && scratchBtn) {
      const isEx = state.mode === "existing";
      existingBtn.classList.toggle("active", isEx);
      existingBtn.setAttribute("aria-selected", String(isEx));
      scratchBtn.classList.toggle("active", !isEx);
      scratchBtn.setAttribute("aria-selected", String(!isEx));
    }

    if (recipePanel) {
      recipePanel.classList.toggle("hidden", state.mode !== "existing");
    }

    // Remove Select Bowl Size option when customizing an existing bowl (Mode A)
    if (sizePanel) {
      sizePanel.classList.toggle("hidden", state.mode === "existing");
    }

    if (state.mode === "existing" && !state.recipeId && cfg.recipes.length > 0) {
      selectRecipe(cfg.recipes[0].id);
      return;
    }

    if (state.mode === "scratch") {
      state.recipeId = null;
    }

    renderAll();
  }

  function selectRecipe(recipeId) {
    const recipe = engine.getRecipe(recipeId, cfg);
    if (!recipe) return;
    state.mode = "existing";
    state.recipeId = recipe.id;
    state.sizeId = recipe.defaultSize || "medium";
    state.selected = Object.assign({}, recipe.items);
    state.customGrams = Object.assign({}, recipe.defaultGrams || {});
    renderAll();
  }

  function renderRecipes() {
    const grid = document.getElementById("recipe-grid");
    if (!grid) return;

    const categoryOrder = [
      "Non-Veg Bowls",
      "Veg Bowls",
      "Oats & Fruits",
      "Poha",
      "Masala Oats",
      "Quinoa Bowl"
    ];

    const grouped = new Map();
    categoryOrder.forEach((cat) => grouped.set(cat, []));
    cfg.recipes.forEach((r) => {
      const cat = r.category || "Other";
      if (!grouped.has(cat)) grouped.set(cat, []);
      grouped.get(cat).push(r);
    });

    grid.innerHTML = Array.from(grouped.entries())
      .filter(([, list]) => list.length > 0)
      .map(
        ([cat, list]) => `
          <div class="recipe-group">
            <h3 class="recipe-group-title">${escapeHtml(cat)}</h3>
            <div class="recipe-group-grid">
              ${list
                .map((r) => {
                  const active = state.mode === "existing" && state.recipeId === r.id;
                  return `
                    <button type="button" class="recipe-card ${active ? "active" : ""}" data-recipe="${escapeHtml(r.id)}" aria-pressed="${active}">
                      <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.name)}" width="280" height="175" loading="lazy">
                      <span class="recipe-card-body">
                        <strong>${escapeHtml(r.name)}</strong>
                        <small>${escapeHtml(r.tag)}</small>
                      </span>
                    </button>`;
                })
                .join("")}
            </div>
          </div>`
      )
      .join("");

    grid.querySelectorAll("[data-recipe]").forEach((btn) => {
      btn.addEventListener("click", () => selectRecipe(btn.dataset.recipe));
    });
  }

  function renderGoals() {
    const grid = document.getElementById("goal-grid");
    if (!grid) return;

    grid.innerHTML = cfg.goals
      .map((g) => {
        const active = state.goalId === g.id;
        return `
          <button type="button" class="goal-card ${active ? "active" : ""}" data-goal="${escapeHtml(g.id)}" aria-pressed="${active}">
            <span class="goal-icon" aria-hidden="true">${escapeHtml(g.icon)}</span>
            <strong>${escapeHtml(g.name)}</strong>
            <small>${escapeHtml(g.subtitle)}</small>
          </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-goal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const g = cfg.goals.find((x) => x.id === btn.dataset.goal);
        if (!g) return;
        state.goalId = g.id;
        // Apply suggestion in scratch mode (or update highlights in existing mode)
        if (state.mode === "scratch") {
          state.sizeId = g.recommendedSize || state.sizeId;
          state.selected = Object.assign({}, g.presetItems);
          state.customGrams = {};
        }
        renderAll();
      });
    });

    const goal = getActiveGoal();
    const note = document.getElementById("goal-disclaimer");
    if (note) {
      note.textContent = goal
        ? `${goal.name} selected — suggested ingredients are highlighted below. ${goal.note}`
        : "Suggested combinations are general food preferences only and are not medically prescribed diets or guarantees.";
    }
  }

  function renderSizes() {
    const grid = document.getElementById("size-grid");
    if (!grid) return;

    grid.innerHTML = cfg.sizes
      .map((s) => {
        const active = state.sizeId === s.id;
        return `
          <button type="button" class="size-card ${active ? "active" : ""}" data-size="${escapeHtml(s.id)}" aria-pressed="${active}">
            <strong>${escapeHtml(s.name)}</strong>
            <small>${escapeHtml(s.description)}</small>
          </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sizeId = btn.dataset.size;
        renderAll();
      });
    });
  }

  function handleIngredientGramsInput(inputEl) {
    const ingId = inputEl.dataset.ingInput;
    const ingMap = engine.getIngredientMap(cfg);
    const ing = ingMap[ingId];
    if (!ing) return;

    const raw = inputEl.value.trim();
    const num = Math.floor(Number(raw));
    const card = inputEl.closest(".ing-card");
    const macrosEl = card ? card.querySelector("[data-ing-macros]") : null;

    if (raw === "" || !Number.isFinite(num) || num <= 0) {
      delete state.selected[ingId];
      delete state.customGrams[ingId];
      if (card) card.classList.remove("selected");
      const size = engine.getSize(state.sizeId, cfg);
      const recipe = state.mode === "existing" ? engine.getRecipe(state.recipeId, cfg) : null;
      const mult = recipe && state.sizeId === recipe.defaultSize ? 1 : Number(size.portionMultiplier || 1);
      const defGrams = Math.round(ing.portionGrams * mult);
      if (macrosEl) {
        const defCal = Math.round((ing.per100g.calories * defGrams) / 100);
        const defPro = engine.round1((ing.per100g.protein * defGrams) / 100);
        macrosEl.textContent = `~${defCal} kcal • ${defPro}g protein`;
      }
    } else {
      const clamped = Math.min(1000, num);
      if (num > 1000) inputEl.value = String(clamped);
      state.customGrams[ingId] = clamped;
      state.selected[ingId] = 1;
      if (card) card.classList.add("selected");
      if (macrosEl) {
        const cCal = Math.round((ing.per100g.calories * clamped) / 100);
        const cPro = engine.round1((ing.per100g.protein * clamped) / 100);
        macrosEl.textContent = `~${cCal} kcal • ${cPro}g protein`;
      }
    }

    renderSummary();
  }

  function handleIngredientCountChange(ingId, delta) {
    const ingMap = engine.getIngredientMap(cfg);
    const ing = ingMap[ingId];
    if (!ing) return;

    const current = engine.clampQty(state.selected[ingId] || 0, ing.maxQty);
    const next = engine.clampQty(current + delta, ing.maxQty);
    delete state.customGrams[ingId];
    if (next <= 0) {
      delete state.selected[ingId];
    } else {
      state.selected[ingId] = next;
    }
    renderIngredients();
    renderSummary();
  }

  function renderIngredients() {
    const container = document.getElementById("ingredient-steps-container");
    if (!container) return;

    const size = engine.getSize(state.sizeId, cfg);
    const recipe = state.mode === "existing" ? engine.getRecipe(state.recipeId, cfg) : null;
    const mult = recipe && state.sizeId === recipe.defaultSize ? 1 : Number(size.portionMultiplier || 1);
    const activeGoal = getActiveGoal();
    const highlightSet = new Set(activeGoal ? activeGoal.highlightIds : []);

    container.innerHTML = cfg.categories
      .map((cat) => {
        const list = cfg.ingredients.filter((i) => i.category === cat.id);
        const cards = list
          .map((ing) => {
            const isCount = ing.unitMode === "count";
            const hasCustom = !isCount && Object.prototype.hasOwnProperty.call(state.customGrams, ing.id);
            const qty = engine.clampQty(state.selected[ing.id] || 0, ing.maxQty);
            const portionGrams = isCount ? ing.portionGrams : Math.round(ing.portionGrams * mult);
            const activeGrams = isCount
              ? qty * ing.portionGrams
              : hasCustom
              ? Math.max(0, Math.min(1000, Math.floor(Number(state.customGrams[ing.id]) || 0)))
              : qty > 0
              ? Math.round(ing.portionGrams * qty * mult)
              : 0;
            const isSelected = isCount ? qty > 0 : activeGrams > 0;
            const isRec = highlightSet.has(ing.id);
            const displayGrams = isSelected ? activeGrams : portionGrams;
            const estPro = engine.round1((ing.per100g.protein * displayGrams) / 100);
            const estCal = Math.round((ing.per100g.calories * displayGrams) / 100);

            const controlMarkup = isCount
              ? `<div class="ing-count-row" aria-label="Count for ${escapeHtml(ing.name)}">
                  <button type="button" class="ing-count-btn" data-count-ing="${escapeHtml(ing.id)}" data-delta="-1" aria-label="Decrease ${escapeHtml(ing.name)} count" ${qty <= 0 ? "disabled" : ""}>−</button>
                  <span class="ing-count-val">${qty}</span>
                  <button type="button" class="ing-count-btn" data-count-ing="${escapeHtml(ing.id)}" data-delta="1" aria-label="Increase ${escapeHtml(ing.name)} count" ${qty >= ing.maxQty ? "disabled" : ""}>+</button>
                </div>`
              : `<div class="ing-input-wrap">
                  <input
                    type="number"
                    class="ing-qty-input"
                    min="0"
                    max="1000"
                    step="1"
                    inputmode="numeric"
                    value="${isSelected ? activeGrams : ""}"
                    placeholder="0"
                    data-ing-input="${escapeHtml(ing.id)}"
                    aria-label="Grams for ${escapeHtml(ing.name)}"
                  >
                  <span class="ing-unit-label">g</span>
                </div>`;

            const metaText = isCount
              ? `1 egg (~${ing.portionGrams}g)`
              : `Std: ${portionGrams}g ${escapeHtml(ing.state)}`;

            return `
              <article class="ing-card ${isSelected ? "selected" : ""} ${isRec && !isSelected ? "recommended" : ""}">
                ${isRec ? `<span class="ing-rec-badge">Suggested</span>` : ""}
                <div class="ing-thumb">
                  <img src="${escapeHtml(ing.image)}" alt="${escapeHtml(ing.name)} (${metaText})" width="220" height="140" loading="lazy">
                </div>
                <div class="ing-body">
                  <span class="ing-title">${escapeHtml(ing.name)}</span>
                  <div class="ing-meta">
                    <span>${metaText}</span>
                  </div>
                  <span class="ing-macros" data-ing-macros>~${estCal} kcal • ${estPro}g protein</span>
                  <div class="ing-control">${controlMarkup}</div>
                </div>
              </article>`;
          })
          .join("");

        return `
          <div class="cb-panel" id="step-${escapeHtml(cat.id)}">
            <div class="cb-panel-head">
              <div>
                <span class="cb-step-tag">Step ${cat.step}</span>
                <h2>${escapeHtml(cat.title)}</h2>
                <p>${escapeHtml(cat.subtitle)}</p>
              </div>
            </div>
            <div class="ing-grid">${cards}</div>
          </div>`;
      })
      .join("");

    container.querySelectorAll("[data-ing-input]").forEach((input) => {
      input.addEventListener("input", () => handleIngredientGramsInput(input));
    });
    container.querySelectorAll("[data-count-ing]").forEach((btn) => {
      btn.addEventListener("click", () => {
        handleIngredientCountChange(btn.dataset.countIng, Number(btn.dataset.delta));
      });
    });
  }

  function renderSummary() {
    const totals = engine.calculateTotals(state, cfg, menuItems);

    setText(
      "summary-mode-label",
      state.mode === "existing" && totals.recipe ? "Customised Recipe" : "Build Your Own Bowl"
    );
    setText(
      "summary-bowl-title",
      state.mode === "existing" && totals.recipe ? totals.recipe.name : "Your Custom Bowl"
    );
    setText("summary-size-badge", totals.size ? totals.size.shortName : "Medium");

    // Selected Ingredients List (names only — no images)
    const allSelected = [
      ...totals.grouped.base,
      ...totals.grouped.protein,
      ...totals.grouped.vegetables,
      ...totals.grouped.extras,
      ...totals.grouped.dressing
    ];

    setText(
      "bowl-preview-caption",
      `${allSelected.length} ${allSelected.length === 1 ? "ingredient" : "ingredients"} selected`
    );

    // Nutrition Dashboard
    const n = totals.nutrition;
    const calTarget = (totals.size && totals.size.targetCalories) || 550;
    const proTarget = (totals.size && totals.size.targetProtein) || 32;
    const carbTarget = Math.round((calTarget * 0.45) / 4);
    const fatTarget = Math.round((calTarget * 0.25) / 9);

    setText("nut-protein", String(n.protein));
    setText("nut-calories", String(n.calories));
    setText("nut-carbs", String(n.carbs));
    setText("nut-fat", String(n.fat));
    setText("target-protein-label", `Ref. target: ${proTarget} g`);

    const setBar = (id, val, target) => {
      const el = document.getElementById(id);
      if (el) el.style.width = `${Math.min(100, Math.round((val / Math.max(1, target)) * 100))}%`;
    };
    setBar("bar-protein", n.protein, proTarget);
    setBar("bar-calories", n.calories, calTarget);
    setBar("bar-carbs", n.carbs, carbTarget);
    setBar("bar-fat", n.fat, fatTarget);

    // Ingredient List Summary
    const sumList = document.getElementById("summary-ingredients-list");
    if (sumList) {
      if (allSelected.length === 0) {
        sumList.innerHTML = `<p class="empty-summary">No ingredients added yet.</p>`;
      } else {
        const labels = {
          base: "Base",
          protein: "Protein",
          vegetables: "Veggies",
          extras: "Extras",
          dressing: "Dressing"
        };
        sumList.innerHTML = Object.keys(labels)
          .filter((k) => totals.grouped[k].length > 0)
          .map(
            (k) =>
              `<div class="sum-cat-group"><strong>${labels[k]}:</strong> ${totals.grouped[k]
                .map((i) =>
                  i.unitMode === "count"
                    ? `${escapeHtml(i.name)} (${i.qty} ${i.qty === 1 ? "egg" : "eggs"})`
                    : `${escapeHtml(i.name)} (${i.grams}g)`
                )
                .join(", ")}</div>`
          )
          .join("");
      }
    }

    // Mobile Sticky Bottom Bar (no price)
    setText(
      "msb-count",
      `${allSelected.length} ${allSelected.length === 1 ? "item" : "items"}`
    );
    setText("msb-macros", `${n.calories} kcal • ${n.protein}g Protein`);

    return totals;
  }

  function renderAll() {
    renderRecipes();
    renderGoals();
    renderSizes();
    renderIngredients();
    renderSummary();
  }

  function wireControls() {
    const existingBtn = document.getElementById("mode-existing-btn");
    const scratchBtn = document.getElementById("mode-scratch-btn");
    if (existingBtn) existingBtn.addEventListener("click", () => setMode("existing"));
    if (scratchBtn) scratchBtn.addEventListener("click", () => setMode("scratch"));

    const clearGoalBtn = document.getElementById("clear-goal-btn");
    if (clearGoalBtn) {
      clearGoalBtn.addEventListener("click", () => {
        state.goalId = null;
        renderGoals();
        renderIngredients();
      });
    }

    const resetBtn = document.getElementById("reset-bowl-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.goalId = null;
        if (state.mode === "existing" && state.recipeId) {
          selectRecipe(state.recipeId);
        } else {
          state.selected = {};
          state.customGrams = {};
          state.sizeId = "medium";
          renderAll();
        }
        const err = document.getElementById("cb-form-error");
        if (err) err.classList.add("hidden");
      });
    }

    const form = document.getElementById("cb-order-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const errEl = document.getElementById("cb-form-error");
        const customer = {
          name: document.getElementById("cb-cust-name").value.trim(),
          address: document.getElementById("cb-cust-address").value.trim()
        };
        const totals = engine.calculateTotals(state, cfg, menuItems);
        const validation = engine.validateOrder(state, customer, totals);

        if (!validation.valid) {
          if (errEl) {
            errEl.textContent = validation.errors.join(" ");
            errEl.classList.remove("hidden");
          }
          return;
        }

        if (errEl) errEl.classList.add("hidden");
        const msg = engine.buildWhatsAppMessage(state, customer, totals, cfg);
        const url = engine.buildWhatsAppUrl(msg, whatsappNumber);
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }
  }

  function wireReviewSheet() {
    const mqDesktop = window.matchMedia("(min-width: 980px)");
    const col = document.getElementById("cb-summary-col");
    const card = document.getElementById("summary-card");
    const backdrop = document.getElementById("cb-sheet-backdrop");
    const closeBtn = document.getElementById("cb-sheet-close");
    const reviewBtn = document.getElementById("msb-review-btn");

    if (!col || !card || !reviewBtn) return;

    let isOpen = false;
    let savedScrollY = 0;

    function syncAriaMode() {
      if (mqDesktop.matches) {
        card.setAttribute("role", "region");
        card.removeAttribute("aria-modal");
      } else {
        card.setAttribute("role", "dialog");
        card.setAttribute("aria-modal", isOpen ? "true" : "false");
      }
      reviewBtn.setAttribute("aria-expanded", String(isOpen));
    }

    function lockBodyScroll() {
      savedScrollY = window.scrollY || window.pageYOffset || 0;
      document.body.style.position = "fixed";
      document.body.style.top = `-${savedScrollY}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      document.body.classList.add("cb-sheet-locked");
    }

    function unlockBodyScroll() {
      const wasLocked = document.body.classList.contains("cb-sheet-locked");
      document.body.classList.remove("cb-sheet-locked");
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      if (wasLocked) {
        window.scrollTo(0, savedScrollY);
      }
    }

    function openSheet() {
      if (mqDesktop.matches || isOpen) return;
      renderSummary();
      isOpen = true;
      lockBodyScroll();
      col.classList.add("sheet-open");
      card.scrollTop = 0;
      syncAriaMode();
      if (closeBtn) {
        closeBtn.focus({ preventScroll: true });
      }
    }

    function closeSheet(returnFocus = true) {
      if (!isOpen) return;
      isOpen = false;
      col.classList.remove("sheet-open");
      unlockBodyScroll();
      syncAriaMode();
      if (returnFocus) {
        reviewBtn.focus({ preventScroll: true });
      }
    }

    reviewBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (isOpen) {
        closeSheet(true);
      } else {
        openSheet();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => closeSheet(true));
    }

    if (backdrop) {
      backdrop.addEventListener("click", () => closeSheet(true));
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) {
        closeSheet(true);
      }
    });

    const handleBreakpointChange = () => {
      if (mqDesktop.matches && isOpen) {
        closeSheet(false);
      }
      syncAriaMode();
    };

    if (typeof mqDesktop.addEventListener === "function") {
      mqDesktop.addEventListener("change", handleBreakpointChange);
    } else if (typeof mqDesktop.addListener === "function") {
      mqDesktop.addListener(handleBreakpointChange);
    }

    syncAriaMode();
  }

  hydrateChrome();
  wireControls();
  wireReviewSheet();
  renderAll();
})();
