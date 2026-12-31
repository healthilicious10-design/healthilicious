/**
 * ============================================================================
 * HEALTHILICIOUS — CRAFT YOUR OWN BOWL CALCULATION ENGINE
 * Pure, DOM-free pricing, nutrition, validation, and WhatsApp message builder.
 * Shared cleanly between browser UI and automated Node.js unit tests.
 * ============================================================================
 */
(function (root) {
  "use strict";

  function round1(val) {
    return Math.round(Number(val) * 10) / 10;
  }

  function clampQty(rawQty, maxQty) {
    const n = Math.floor(Number(rawQty));
    if (!Number.isFinite(n) || n < 0) return 0;
    const cap = Number.isFinite(maxQty) && maxQty > 0 ? maxQty : 10;
    return Math.min(cap, n);
  }

  function getIngredientMap(config) {
    const map = {};
    (config.ingredients || []).forEach((ing) => {
      map[ing.id] = ing;
    });
    return map;
  }

  function getSize(sizeId, config) {
    const sizes = config.sizes || [];
    return sizes.find((s) => s.id === sizeId) || sizes[1] || sizes[0];
  }

  function getRecipe(recipeId, config) {
    if (!recipeId) return null;
    return (config.recipes || []).find((r) => r.id === recipeId) || null;
  }

  function getRecipeMenuPrice(recipe, menuItems) {
    if (!recipe) return 0;
    if (Array.isArray(menuItems)) {
      const found = menuItems.find((m) => m.id === recipe.menuItemId);
      if (found && Number.isFinite(Number(found.price))) {
        return Number(found.price);
      }
    }
    return Number(recipe.fallbackPrice || 0);
  }

  /**
   * Computes live pricing breakdown, selected ingredients grouped by category,
   * and gram-scaled estimated macronutrients.
   */
  function calculateTotals(state, config, menuItems) {
    const ingMap = getIngredientMap(config);
    const size = getSize(state.sizeId, config);
    const recipe = state.mode === "existing" ? getRecipe(state.recipeId, config) : null;
    const multiplier = recipe ? 1 : Number(size ? size.portionMultiplier : 1);

    const selected = state.selected || {};
    const customGrams = state.customGrams || {};
    const grouped = {
      base: [],
      protein: [],
      vegetables: [],
      extras: [],
      dressing: []
    };

    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    let ingredientTotal = 0;
    let extraAdditionsPrice = 0;

    const breakdown = [];

    const allIds = Array.from(new Set([...Object.keys(selected), ...Object.keys(customGrams)]));
    allIds.forEach((id) => {
      const ing = ingMap[id];
      if (!ing) return;

      const hasCustom = Object.prototype.hasOwnProperty.call(customGrams, id) && customGrams[id] !== "" && customGrams[id] !== null;
      let effectiveGrams = 0;
      let qty = 0;

      if (hasCustom) {
        const gVal = Math.floor(Number(customGrams[id]));
        if (!Number.isFinite(gVal) || gVal <= 0) return;
        effectiveGrams = Math.min(1000, gVal);
        const basePortion = Number(ing.portionGrams || 1);
        qty = Math.max(1, Math.round(effectiveGrams / basePortion));
      } else {
        qty = clampQty(selected[id], ing.maxQty);
        if (qty <= 0) return;
        const basePortion = Number(ing.portionGrams || 0);
        // Count-based items (eggs) always scale by whole unit count, never fractional bowl multipliers
        effectiveGrams = ing.unitMode === "count"
          ? Math.round(basePortion * qty)
          : Math.round(basePortion * qty * (recipe && state.sizeId === recipe.defaultSize ? 1 : multiplier));
      }

      const factor = effectiveGrams / 100;

      const itemCal = (ing.per100g.calories || 0) * factor;
      const itemPro = (ing.per100g.protein || 0) * factor;
      const itemCarb = (ing.per100g.carbs || 0) * factor;
      const itemFat = (ing.per100g.fat || 0) * factor;

      calories += itemCal;
      protein += itemPro;
      carbs += itemCarb;
      fat += itemFat;

      let linePrice = 0;
      if (recipe) {
        const defaultQty = clampQty((recipe.items || {})[id] || 0, ing.maxQty);
        const addedQty = Math.max(0, qty - defaultQty);
        linePrice = addedQty * Number(ing.price || 0);
        extraAdditionsPrice += linePrice;
      } else {
        linePrice = qty * Number(ing.price || 0);
        ingredientTotal += linePrice;
      }

      const entry = {
        id: ing.id,
        name: ing.name,
        category: ing.category,
        state: ing.state,
        unitMode: ing.unitMode || "grams",
        qty,
        grams: effectiveGrams,
        unitPrice: Number(ing.price || 0),
        linePrice,
        priceConfirmed: Boolean(ing.priceConfirmed),
        color: ing.color,
        emoji: ing.emoji,
        image: ing.image,
        calories: round1(itemCal),
        protein: round1(itemPro),
        carbs: round1(itemCarb),
        fat: round1(itemFat)
      };

      if (grouped[ing.category]) {
        grouped[ing.category].push(entry);
      }

      breakdown.push({
        label: qty > 1 ? `${ing.name} ×${qty}` : ing.name,
        amount: linePrice,
        grams: effectiveGrams,
        isIncluded: Boolean(recipe && linePrice === 0)
      });
    });

    let basePrice = 0;
    let sizeUpgradeDelta = 0;

    if (recipe) {
      basePrice = getRecipeMenuPrice(recipe, menuItems);
      const defaultSizeObj = getSize(recipe.defaultSize, config);
      if (size && defaultSizeObj && size.id !== defaultSizeObj.id) {
        sizeUpgradeDelta = Number(size.basePrice || 0) - Number(defaultSizeObj.basePrice || 0);
      }
    } else {
      basePrice = size ? Number(size.basePrice || 0) : 0;
    }

    const rawFinal = recipe
      ? basePrice + sizeUpgradeDelta + extraAdditionsPrice
      : basePrice + ingredientTotal;
    const finalPrice = Math.max(0, Math.round(rawFinal));

    const totalItemsCount =
      grouped.base.length +
      grouped.protein.length +
      grouped.vegetables.length +
      grouped.extras.length +
      grouped.dressing.length;

    return {
      mode: state.mode,
      recipe,
      size,
      basePrice,
      sizeUpgradeDelta,
      ingredientsPrice: recipe ? extraAdditionsPrice : ingredientTotal,
      finalPrice,
      totalItemsCount,
      hasCoreIngredient:
        grouped.base.length > 0 ||
        grouped.protein.length > 0 ||
        grouped.vegetables.length > 0,
      grouped,
      breakdown,
      nutrition: {
        calories: Math.round(calories),
        protein: round1(protein),
        carbs: round1(carbs),
        fat: round1(fat)
      },
      isPriceEstimate: true,
      isNutritionEstimate: true
    };
  }

  function validateOrder(state, customer, totals) {
    const errors = [];
    if (!totals || totals.totalItemsCount === 0 || !totals.hasCoreIngredient) {
      errors.push("Please select at least one base, protein, or vegetable for your bowl.");
    }
    const name = String((customer && customer.name) || "").trim();
    const address = String((customer && customer.address) || "").trim();
    if (!name) {
      errors.push("Please enter your name before ordering on WhatsApp.");
    }
    if (!address) {
      errors.push("Please enter your delivery address or pickup area.");
    }
    return {
      valid: errors.length === 0,
      errors
    };
  }

  function formatCategoryLine(list) {
    if (!list || list.length === 0) return "None";
    return list
      .map((i) =>
        i.unitMode === "count"
          ? `${i.name} (${i.qty} ${i.qty === 1 ? "egg" : "eggs"})`
          : `${i.name} (${i.grams}g)`
      )
      .join(", ");
  }

  function buildWhatsAppMessage(state, customer, totals, config) {
    const currency = (config && config.meta && config.meta.currency) || "₹";
    const bowlType =
      state.mode === "existing" && totals.recipe
        ? `Customised ${totals.recipe.name}`
        : "Build Your Own Bowl";
    const sizeName = totals.size ? totals.size.shortName || totals.size.name : "Medium";

    const lines = [
      "HEALTHILICIOUS – CUSTOM BOWL ORDER",
      "",
      `Bowl Type: ${bowlType}`,
      `Bowl Size: ${sizeName}`,
      "",
      `Base: ${formatCategoryLine(totals.grouped.base)}`,
      `Protein: ${formatCategoryLine(totals.grouped.protein)}`,
      `Vegetables: ${formatCategoryLine(totals.grouped.vegetables)}`,
      `Extras: ${formatCategoryLine(totals.grouped.extras)}`,
      `Dressing: ${formatCategoryLine(totals.grouped.dressing)}`,
      "",
      `Estimated Calories: ${totals.nutrition.calories} kcal`,
      `Protein: ${totals.nutrition.protein} g`,
      `Carbohydrates: ${totals.nutrition.carbs} g`,
      `Fat: ${totals.nutrition.fat} g`,
      "",
      `Customer Name: ${String((customer && customer.name) || "").trim()}`,
      `Delivery Address: ${String((customer && customer.address) || "").trim()}`
    ];

    if (state.goalId && config && Array.isArray(config.goals)) {
      const g = config.goals.find((x) => x.id === state.goalId);
      if (g) {
        lines.push("", `Food Goal Preference: ${g.name}`);
      }
    }

    return lines.join("\n");
  }

  function buildWhatsAppUrl(message, rawPhone) {
    const phone = String(rawPhone || "919564338276").replace(/[^\d]/g, "");
    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  const BowlEngine = {
    round1,
    clampQty,
    getIngredientMap,
    getSize,
    getRecipe,
    getRecipeMenuPrice,
    calculateTotals,
    validateOrder,
    buildWhatsAppMessage,
    buildWhatsAppUrl
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = BowlEngine;
  } else {
    root.BowlEngine = BowlEngine;
  }
})(typeof window !== "undefined" ? window : globalThis);
