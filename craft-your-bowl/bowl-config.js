/**
 * ============================================================================
 * HEALTHILICIOUS — CRAFT YOUR OWN BOWL CONFIGURATION
 * Central single source of truth for sizes, ingredients, configurable prices,
 * reference nutritional data, fitness goals, and starter recipes.
 *
 * IMPORTANT DATA NOTES:
 * - Ingredient base prices and size prices marked `priceConfirmed: false` are
 *   configurable starter placeholders and must be confirmed by Healthilicious.
 * - Nutritional values are `per100g` edible-weight estimates referenced from
 *   USDA FoodData Central / IFCT standard food tables. Totals are estimates.
 * - Mode A recipe `basePrice` values come from actual `window.MENU_ITEMS`.
 * ============================================================================
 */
(function (root) {
  "use strict";

  const BOWL_CONFIG = {
    meta: {
      currency: "₹",
      nutritionDisclaimer:
        "Nutritional values are estimates calculated from standard USDA / IFCT edible-weight reference data and may vary with preparation.",
      pricingDisclaimer:
        "Custom add-on & size prices are configurable estimates — final price is confirmed on WhatsApp before order acceptance."
    },

    sizes: [
      {
        id: "mini",
        name: "Mini Bowl",
        shortName: "Mini",
        description: "Light, balanced single serving",
        basePrice: 35,
        portionMultiplier: 0.75,
        priceConfirmed: false,
        targetCalories: 400,
        targetProtein: 22
      },
      {
        id: "medium",
        name: "Medium Bowl",
        shortName: "Medium",
        description: "Everyday nutritious meal",
        basePrice: 45,
        portionMultiplier: 1.0,
        priceConfirmed: false,
        targetCalories: 550,
        targetProtein: 32
      },
      {
        id: "large",
        name: "Large Bowl",
        shortName: "Large",
        description: "Hearty high-protein power bowl",
        basePrice: 60,
        portionMultiplier: 1.35,
        priceConfirmed: false,
        targetCalories: 750,
        targetProtein: 48
      }
    ],

    categories: [
      { id: "base", step: 2, title: "Choose Your Base", subtitle: "Wholesome complex carbs & fiber (select one or more)" },
      { id: "protein", step: 3, title: "Choose Your Protein", subtitle: "Build your protein target — mix veg or non-veg options" },
      { id: "vegetables", step: 4, title: "Add Vegetables", subtitle: "Fresh, crisp veggies loaded with vitamins & crunch" },
      { id: "extras", step: 5, title: "Add Extras & Toppings", subtitle: "Nuts, seeds & extra protein boosts" },
      { id: "dressing", step: 6, title: "Select Dressing", subtitle: "House-made fresh finishing touch" }
    ],

    goals: [
      {
        id: "weight-loss",
        name: "Weight Loss",
        icon: "🌿",
        subtitle: "Lower-calorie, fiber & lean-protein suggestion",
        note: "Suggested combination only — not a medically prescribed diet.",
        recommendedSize: "mini",
        highlightIds: ["quinoa", "chicken", "tofu", "broccoli", "cucumber", "lettuce", "tomato", "chia-seeds", "green-chutney"],
        presetItems: {
          quinoa: 1,
          chicken: 1,
          broccoli: 1,
          cucumber: 1,
          lettuce: 1,
          tomato: 1,
          carrot: 1,
          "chia-seeds": 1,
          "green-chutney": 1
        }
      },
      {
        id: "high-protein",
        name: "High Protein",
        icon: "💪",
        subtitle: "Protein-forward mix with balanced carbs",
        note: "Suggested combination only — not a medically prescribed diet.",
        recommendedSize: "medium",
        highlightIds: ["chickpeas", "black-chana", "chicken", "boiled-egg", "soya-chunks", "paneer", "broccoli", "green-chutney"],
        presetItems: {
          chickpeas: 1,
          "black-chana": 1,
          chicken: 1,
          "boiled-egg": 1,
          broccoli: 1,
          carrot: 1,
          "sweet-corn": 1,
          "pumpkin-seeds": 1,
          "green-chutney": 1
        }
      },
      {
        id: "muscle-building",
        name: "Muscle Building",
        icon: "🏋️",
        subtitle: "Hearty energy & high protein serving",
        note: "Suggested combination only — not a medically prescribed diet.",
        recommendedSize: "large",
        highlightIds: ["quinoa", "chickpeas", "chicken", "boiled-egg", "paneer", "peanuts", "almonds", "green-chutney"],
        presetItems: {
          quinoa: 1,
          chickpeas: 1,
          chicken: 1,
          "boiled-egg": 1,
          broccoli: 1,
          carrot: 1,
          beetroot: 1,
          almonds: 1,
          "green-chutney": 1
        }
      },
      {
        id: "balanced",
        name: "Balanced Nutrition",
        icon: "🥗",
        subtitle: "Everyday mix of carbs, protein & healthy fats",
        note: "Suggested combination only — not a medically prescribed diet.",
        recommendedSize: "medium",
        highlightIds: ["chickpeas", "quinoa", "paneer", "tofu", "boiled-egg", "carrot", "beetroot", "capsicum", "cucumber", "pumpkin-seeds", "green-chutney"],
        presetItems: {
          chickpeas: 1,
          "black-chana": 1,
          paneer: 1,
          carrot: 1,
          beetroot: 1,
          cucumber: 1,
          capsicum: 1,
          "sweet-corn": 1,
          "pumpkin-seeds": 1,
          "green-chutney": 1
        }
      }
    ],

    // All ingredient weights reflect edible cooked/ready-to-eat portions unless marked dry/roasted.
    // per100g values are standard USDA FoodData Central / IFCT reference estimates.
    ingredients: [
      // --- BASE ---
      {
        id: "chickpeas",
        name: "Boiled Chickpeas",
        category: "base",
        portionGrams: 60,
        state: "cooked",
        price: 12,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/chickpeas.jpg",
        emoji: "🫘",
        color: "#e6b86a",
        per100g: { calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6 }
      },
      {
        id: "black-chana",
        name: "Black Chana",
        category: "base",
        portionGrams: 50,
        state: "cooked",
        price: 10,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/black-chana.jpg",
        emoji: "🫘",
        color: "#6b3f2a",
        per100g: { calories: 164, protein: 8.5, carbs: 27.0, fat: 2.5 }
      },
      {
        id: "quinoa",
        name: "Cooked Quinoa",
        category: "base",
        portionGrams: 100,
        state: "cooked",
        price: 25,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/quinoa.jpg",
        emoji: "🌾",
        color: "#c8b38c",
        per100g: { calories: 120, protein: 4.4, carbs: 21.3, fat: 1.9 }
      },
      {
        id: "oats",
        name: "Cooked Oats",
        category: "base",
        portionGrams: 100,
        state: "cooked",
        price: 15,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/oats.jpg",
        emoji: "🥣",
        color: "#d9c29c",
        per100g: { calories: 71, protein: 2.5, carbs: 12.0, fat: 1.5 }
      },

      // --- PROTEIN ---
      {
        id: "chicken",
        name: "Chicken Breast",
        category: "protein",
        portionGrams: 100,
        state: "cooked",
        price: 45,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/chicken.jpg",
        emoji: "🍗",
        color: "#d49b6a",
        per100g: { calories: 165, protein: 31.0, carbs: 0.0, fat: 3.6 }
      },
      {
        id: "boiled-egg",
        name: "Boiled Egg",
        category: "protein",
        portionGrams: 50,
        unitMode: "count",
        unitNote: "1 egg (~50g)",
        state: "cooked",
        price: 12,
        priceConfirmed: false,
        maxQty: 6,
        allowMulti: true,
        image: "../assets/ingredients/boiled-egg.jpg",
        emoji: "🥚",
        color: "#f5c542",
        per100g: { calories: 155, protein: 12.6, carbs: 1.1, fat: 10.6 }
      },
      {
        id: "paneer",
        name: "Paneer",
        category: "protein",
        portionGrams: 60,
        state: "edible",
        price: 30,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/paneer.jpg",
        emoji: "🧀",
        color: "#f0d49b",
        per100g: { calories: 265, protein: 18.3, carbs: 1.2, fat: 20.8 }
      },
      {
        id: "tofu",
        name: "Tofu",
        category: "protein",
        portionGrams: 60,
        state: "edible",
        price: 25,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/tofu.jpg",
        emoji: "🧊",
        color: "#e6dcc5",
        per100g: { calories: 144, protein: 17.3, carbs: 2.8, fat: 8.7 }
      },
      {
        id: "soya-chunks",
        name: "Soya Chunks",
        category: "protein",
        portionGrams: 60,
        unitNote: "~60g boiled (~20g dry)",
        state: "cooked",
        price: 15,
        priceConfirmed: false,
        maxQty: 4,
        allowMulti: true,
        image: "../assets/ingredients/soya-chunks.jpg",
        emoji: "🟫",
        color: "#a86e3c",
        per100g: { calories: 115, protein: 17.3, carbs: 11.0, fat: 0.2 }
      },

      // --- VEGETABLES ---
      {
        id: "broccoli",
        name: "Broccoli",
        category: "vegetables",
        portionGrams: 40,
        state: "steamed",
        price: 12,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/broccoli.jpg",
        emoji: "🥦",
        color: "#2f7d32",
        per100g: { calories: 35, protein: 2.4, carbs: 7.2, fat: 0.4 }
      },
      {
        id: "carrot",
        name: "Carrot",
        category: "vegetables",
        portionGrams: 35,
        state: "raw",
        price: 6,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/carrot.jpg",
        emoji: "🥕",
        color: "#f27d24",
        per100g: { calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2 }
      },
      {
        id: "beetroot",
        name: "Beetroot",
        category: "vegetables",
        portionGrams: 35,
        state: "raw",
        price: 6,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/beetroot.jpg",
        emoji: "🍠",
        color: "#9e1946",
        per100g: { calories: 43, protein: 1.6, carbs: 9.6, fat: 0.2 }
      },
      {
        id: "cucumber",
        name: "Cucumber",
        category: "vegetables",
        portionGrams: 40,
        state: "raw",
        price: 5,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/cucumber.jpg",
        emoji: "🥒",
        color: "#5fa84c",
        per100g: { calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1 }
      },
      {
        id: "capsicum",
        name: "Capsicum",
        category: "vegetables",
        portionGrams: 35,
        state: "raw",
        price: 8,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/capsicum.jpg",
        emoji: "🫑",
        color: "#43a047",
        per100g: { calories: 26, protein: 1.0, carbs: 6.0, fat: 0.3 }
      },
      {
        id: "sweet-corn",
        name: "Sweet Corn",
        category: "vegetables",
        portionGrams: 40,
        state: "cooked",
        price: 8,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/sweet-corn.jpg",
        emoji: "🌽",
        color: "#f4c430",
        per100g: { calories: 96, protein: 3.4, carbs: 21.0, fat: 1.5 }
      },
      {
        id: "lettuce",
        name: "Lettuce",
        category: "vegetables",
        portionGrams: 30,
        state: "raw",
        price: 6,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/lettuce.jpg",
        emoji: "🥬",
        color: "#7cb342",
        per100g: { calories: 15, protein: 1.4, carbs: 2.9, fat: 0.2 }
      },
      {
        id: "onion",
        name: "Onion",
        category: "vegetables",
        portionGrams: 25,
        state: "raw",
        price: 4,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/onion.jpg",
        emoji: "🧅",
        color: "#b267a4",
        per100g: { calories: 40, protein: 1.1, carbs: 9.3, fat: 0.1 }
      },
      {
        id: "tomato",
        name: "Tomato",
        category: "vegetables",
        portionGrams: 35,
        state: "raw",
        price: 5,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/tomato.jpg",
        emoji: "🍅",
        color: "#d8432e",
        per100g: { calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2 }
      },

      // --- EXTRAS & TOPPINGS ---
      {
        id: "almonds",
        name: "Almonds",
        category: "extras",
        portionGrams: 15,
        state: "dry/roasted",
        price: 15,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/almonds.jpg",
        emoji: "🌰",
        color: "#b57c4b",
        per100g: { calories: 579, protein: 21.2, carbs: 21.6, fat: 49.9 }
      },
      {
        id: "peanuts",
        name: "Roasted Peanuts",
        category: "extras",
        portionGrams: 15,
        state: "dry/roasted",
        price: 8,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/peanuts.jpg",
        emoji: "🥜",
        color: "#c69253",
        per100g: { calories: 567, protein: 25.8, carbs: 16.1, fat: 49.2 }
      },
      {
        id: "pumpkin-seeds",
        name: "Pumpkin Seeds",
        category: "extras",
        portionGrams: 12,
        state: "dry/roasted",
        price: 12,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/pumpkin-seeds.jpg",
        emoji: "🌱",
        color: "#6b8e4e",
        per100g: { calories: 559, protein: 30.2, carbs: 10.7, fat: 49.1 }
      },
      {
        id: "chia-seeds",
        name: "Chia Seeds",
        category: "extras",
        portionGrams: 10,
        state: "dry",
        price: 10,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/chia-seeds.jpg",
        emoji: "⚫",
        color: "#4f4a45",
        per100g: { calories: 486, protein: 16.5, carbs: 42.1, fat: 30.7 }
      },

      // --- DRESSING ---
      {
        id: "green-chutney",
        name: "Fresh Green Chutney",
        category: "dressing",
        portionGrams: 25,
        state: "edible",
        price: 0,
        priceConfirmed: true,
        maxQty: 2,
        image: "../assets/ingredients/green-chutney.jpg",
        emoji: "🌿",
        color: "#3e8e41",
        per100g: { calories: 60, protein: 2.8, carbs: 9.0, fat: 1.5 }
      },
      {
        id: "curd",
        name: "Curd / Yogurt",
        category: "dressing",
        portionGrams: 80,
        state: "edible",
        price: 10,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/curd.jpg",
        emoji: "🥛",
        color: "#f7f5ee",
        per100g: { calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3 }
      },

      // --- ADDITIONAL RECIPE INGREDIENTS ---
      {
        id: "poha",
        name: "Yellow Poha",
        category: "base",
        portionGrams: 120,
        state: "cooked",
        price: 20,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/poha/garden-glow-poha.jpg",
        emoji: "🍛",
        color: "#e6c64d",
        per100g: { calories: 130, protein: 2.6, carbs: 26.5, fat: 1.4 }
      },
      {
        id: "egg-bhurji",
        name: "Egg Bhurji",
        category: "protein",
        portionGrams: 60,
        state: "cooked",
        price: 20,
        priceConfirmed: false,
        maxQty: 4,
        image: "../assets/poha/egg-delight-protein-poha.jpg",
        emoji: "🍳",
        color: "#f2c14e",
        per100g: { calories: 170, protein: 12.2, carbs: 2.2, fat: 12.4 }
      },
      {
        id: "green-peas",
        name: "Green Peas",
        category: "vegetables",
        portionGrams: 30,
        state: "cooked",
        price: 6,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/green-peas.jpg",
        emoji: "🟢",
        color: "#4caf50",
        per100g: { calories: 84, protein: 5.4, carbs: 15.6, fat: 0.2 }
      },
      {
        id: "mushroom",
        name: "Mushroom",
        category: "vegetables",
        portionGrams: 40,
        state: "cooked",
        price: 12,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/mushroom.jpg",
        emoji: "🍄",
        color: "#a1887f",
        per100g: { calories: 28, protein: 2.2, carbs: 5.3, fat: 0.4 }
      },
      {
        id: "banana",
        name: "Banana",
        category: "extras",
        portionGrams: 60,
        state: "edible",
        price: 8,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/banana.jpg",
        emoji: "🍌",
        color: "#f4d35e",
        per100g: { calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3 }
      },
      {
        id: "apple",
        name: "Apple",
        category: "extras",
        portionGrams: 60,
        state: "raw",
        price: 10,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/apple.jpg",
        emoji: "🍎",
        color: "#d9534f",
        per100g: { calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2 }
      },
      {
        id: "papaya",
        name: "Papaya",
        category: "extras",
        portionGrams: 60,
        state: "raw",
        price: 8,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/papaya.jpg",
        emoji: "🧡",
        color: "#f48c42",
        per100g: { calories: 43, protein: 0.5, carbs: 10.8, fat: 0.3 }
      },
      {
        id: "pomegranate",
        name: "Pomegranate",
        category: "extras",
        portionGrams: 40,
        state: "raw",
        price: 12,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/pomegranate.jpg",
        emoji: "❤️",
        color: "#b71c1c",
        per100g: { calories: 83, protein: 1.7, carbs: 18.7, fat: 1.2 }
      },
      {
        id: "dates",
        name: "Dates",
        category: "extras",
        portionGrams: 20,
        state: "dry",
        price: 10,
        priceConfirmed: false,
        maxQty: 3,
        image: "../assets/ingredients/dates.jpg",
        emoji: "🌰",
        color: "#6d4c41",
        per100g: { calories: 282, protein: 2.5, carbs: 75.0, fat: 0.4 }
      }
    ],

    // Mode A — ALL 22 existing menu items from:
    // Non-Veg Bowls, Veg Bowls, Oats & Fruits, Poha, Masala Oats, Quinoa Bowl.
    recipes: [
      // --- Non-Veg Bowls ---
      {
        id: "mini-egg-bowl",
        menuItemId: "mini-egg-bowl",
        category: "Non-Veg Bowls",
        name: "Mini Egg Bowl",
        defaultSize: "mini",
        fallbackPrice: 75,
        image: "../assets/non-veg-bowls/mini-egg-bowl.jpg",
        tag: "13–15g Protein",
        items: { chickpeas: 1, "black-chana": 1, "boiled-egg": 1, carrot: 1, beetroot: 1, "sweet-corn": 1, "green-chutney": 1 }
      },
      {
        id: "large-egg-bowl",
        menuItemId: "large-egg-bowl",
        category: "Non-Veg Bowls",
        name: "Large Egg Bowl",
        defaultSize: "large",
        fallbackPrice: 85,
        image: "../assets/non-veg-bowls/large-egg-bowl.jpg",
        tag: "2 Boiled Eggs • 16–20g Protein",
        items: { chickpeas: 1, "black-chana": 1, "boiled-egg": 2, carrot: 1, beetroot: 1, "sweet-corn": 1, broccoli: 1, "green-chutney": 1 }
      },
      {
        id: "medium-chicken-bowl",
        menuItemId: "medium-chicken-bowl",
        category: "Non-Veg Bowls",
        name: "Medium Chicken Bowl",
        defaultSize: "medium",
        fallbackPrice: 119,
        image: "../assets/non-veg-bowls/medium-chicken-bowl.jpg",
        tag: "35–38g Protein • Most Ordered",
        items: { chickpeas: 1, "black-chana": 1, chicken: 1, "boiled-egg": 1, carrot: 1, beetroot: 1, "sweet-corn": 1, broccoli: 1, lettuce: 1, "green-chutney": 1 }
      },
      {
        id: "large-chicken-bowl",
        menuItemId: "large-chicken-bowl",
        category: "Non-Veg Bowls",
        name: "Large Chicken Bowl",
        defaultSize: "large",
        fallbackPrice: 149,
        image: "../assets/non-veg-bowls/large-chicken-bowl.jpg",
        tag: "50–53g Protein • Most Ordered",
        defaultGrams: { chicken: 150 },
        items: { chickpeas: 1, "black-chana": 1, chicken: 1, "boiled-egg": 1, carrot: 1, beetroot: 1, "sweet-corn": 1, broccoli: 1, lettuce: 1, "green-chutney": 1 }
      },

      // --- Veg Bowls ---
      {
        id: "mini-veg-bowl",
        menuItemId: "mini-veg-bowl",
        category: "Veg Bowls",
        name: "Mini Veg Bowl",
        defaultSize: "mini",
        fallbackPrice: 75,
        image: "../assets/veg-bowls/mini-veg-bowl.jpg",
        tag: "10–13g Protein • Soya Chunks",
        items: { chickpeas: 1, "black-chana": 1, "soya-chunks": 1, carrot: 1, beetroot: 1, "sweet-corn": 1, onion: 1, tomato: 1, cucumber: 1, lettuce: 1, "green-chutney": 1 }
      },
      {
        id: "mid-veg-bowl",
        menuItemId: "mid-veg-bowl",
        category: "Veg Bowls",
        name: "Mid Bowl (Veg)",
        defaultSize: "medium",
        fallbackPrice: 85,
        image: "../assets/veg-bowls/mid-veg-bowl.jpg",
        tag: "13–15g Protein • Tofu/ Paneer",
        items: { chickpeas: 1, "black-chana": 1, tofu: 1, carrot: 1, beetroot: 1, "sweet-corn": 1, onion: 1, tomato: 1, cucumber: 1, broccoli: 1, lettuce: 1, "green-chutney": 1 }
      },
      {
        id: "large-veg-bowl",
        menuItemId: "large-veg-bowl",
        category: "Veg Bowls",
        name: "Large Bowl (Veg)",
        defaultSize: "large",
        fallbackPrice: 119,
        image: "../assets/veg-bowls/large-veg-bowl.jpg",
        tag: "25–27g Protein • Most Ordered",
        items: { chickpeas: 1, "black-chana": 1, "soya-chunks": 1, tofu: 1, carrot: 1, beetroot: 1, "sweet-corn": 1, onion: 1, tomato: 1, cucumber: 1, broccoli: 1, capsicum: 1, lettuce: 1, "green-chutney": 1 }
      },
      {
        id: "extra-large-veg-bowl",
        menuItemId: "extra-large-veg-bowl",
        category: "Veg Bowls",
        name: "Extra Large Bowl (Veg)",
        defaultSize: "large",
        fallbackPrice: 149,
        image: "../assets/veg-bowls/extra-large-veg-bowl.jpg",
        tag: "30–35g Protein • Mushroom",
        items: { chickpeas: 1, "black-chana": 1, "soya-chunks": 1, tofu: 1, carrot: 1, beetroot: 1, "sweet-corn": 1, onion: 1, tomato: 1, cucumber: 1, broccoli: 1, capsicum: 1, mushroom: 1, lettuce: 1, "green-chutney": 1 }
      },

      // --- Oats & Fruits ---
      {
        id: "santas-banana-oats",
        menuItemId: "santas-banana-oats",
        category: "Oats & Fruits",
        name: "Santa's Banana Oats Bowl",
        defaultSize: "medium",
        fallbackPrice: 49,
        image: "../assets/oats-and-fruits/banana-oats-bowl.jpg",
        tag: "Oats, Banana & Dates",
        items: { oats: 1, banana: 1, dates: 1, curd: 1 }
      },
      {
        id: "christmas-rainbow-fruit",
        menuItemId: "christmas-rainbow-fruit",
        category: "Oats & Fruits",
        name: "Christmas Rainbow Fruit Bowl",
        defaultSize: "medium",
        fallbackPrice: 69,
        image: "../assets/oats-and-fruits/rainbow-fruit-bowl.jpg",
        tag: "Papaya, Banana, Apple & Chia",
        items: { oats: 1, papaya: 1, banana: 1, apple: 1, "chia-seeds": 1, curd: 1 }
      },
      {
        id: "festive-oats-bowl",
        menuItemId: "festive-oats-bowl",
        category: "Oats & Fruits",
        name: "Large Festive Oats Bowl",
        defaultSize: "large",
        fallbackPrice: 99,
        image: "../assets/oats-and-fruits/festive-oats-bowl.jpg",
        tag: "Apple, Banana & Pomegranate",
        items: { oats: 1, apple: 1, banana: 1, pomegranate: 1, "chia-seeds": 1, curd: 1 }
      },

      // --- Poha ---
      {
        id: "garden-glow-poha",
        menuItemId: "garden-glow-poha",
        category: "Poha",
        name: "Garden Glow Poha",
        defaultSize: "medium",
        fallbackPrice: 59,
        image: "../assets/poha/garden-glow-poha.jpg",
        tag: "Colourful Veggies",
        items: { poha: 1, carrot: 1, "green-peas": 1, capsicum: 1, peanuts: 1 }
      },
      {
        id: "egg-delight-protein-poha",
        menuItemId: "egg-delight-protein-poha",
        category: "Poha",
        name: "Egg Delight Protein Poha",
        defaultSize: "medium",
        fallbackPrice: 69,
        image: "../assets/poha/egg-delight-protein-poha.jpg",
        tag: "Egg Bhurji / Boiled Egg",
        items: { poha: 1, "egg-bhurji": 1, carrot: 1, "green-peas": 1, capsicum: 1, peanuts: 1 }
      },
      {
        id: "paneer-delight-poha",
        menuItemId: "paneer-delight-poha",
        category: "Poha",
        name: "Paneer Delight Poha",
        defaultSize: "medium",
        fallbackPrice: 89,
        image: "../assets/poha/paneer-delight-poha.jpg",
        tag: "Paneer / Tofu",
        items: { poha: 1, paneer: 1, carrot: 1, "green-peas": 1, capsicum: 1, peanuts: 1 }
      },

      // --- Masala Oats ---
      {
        id: "veggie-power-oats",
        menuItemId: "veggie-power-oats",
        category: "Masala Oats",
        name: "Veggie Power Oats",
        defaultSize: "medium",
        fallbackPrice: 59,
        image: "../assets/masala-oats/veggie-power-oats.jpg",
        tag: "Colourful Veggies",
        items: { oats: 1, carrot: 1, "green-peas": 1, capsicum: 1 }
      },
      {
        id: "eggcellent-masala-oats",
        menuItemId: "eggcellent-masala-oats",
        category: "Masala Oats",
        name: "Eggcellent Masala Oats",
        defaultSize: "medium",
        fallbackPrice: 69,
        image: "../assets/masala-oats/eggcellent-masala-oats.jpg",
        tag: "Egg Bhurji / Boiled Egg",
        items: { oats: 1, "egg-bhurji": 1, carrot: 1, "green-peas": 1 }
      },
      {
        id: "paneer-protein-oats",
        menuItemId: "paneer-protein-oats",
        category: "Masala Oats",
        name: "Paneer Protein Oats",
        defaultSize: "medium",
        fallbackPrice: 79,
        image: "../assets/masala-oats/paneer-protein-oats.jpg",
        tag: "Paneer / Tofu",
        items: { oats: 1, paneer: 1, carrot: 1, "green-peas": 1 }
      },
      {
        id: "chicken-power-oats",
        menuItemId: "chicken-power-oats",
        category: "Masala Oats",
        name: "Chicken Power Oats",
        defaultSize: "medium",
        fallbackPrice: 89,
        image: "../assets/masala-oats/chicken-power-oats.jpg",
        tag: "Shredded Chicken",
        items: { oats: 1, chicken: 1, carrot: 1, "green-peas": 1 }
      },

      // --- Quinoa Bowl ---
      {
        id: "rainbow-harvest-quinoa",
        menuItemId: "rainbow-harvest-quinoa",
        category: "Quinoa Bowl",
        name: "Rainbow Harvest Quinoa",
        defaultSize: "medium",
        fallbackPrice: 89,
        image: "../assets/quinoa-bowl/rainbow-harvest-quinoa.jpg",
        tag: "Quinoa • Colourful Veggies",
        items: { quinoa: 1, broccoli: 1, carrot: 1, tomato: 1, "sweet-corn": 1, capsicum: 1 }
      },
      {
        id: "egg-delight-quinoa",
        menuItemId: "egg-delight-quinoa",
        category: "Quinoa Bowl",
        name: "Egg Delight Quinoa",
        defaultSize: "medium",
        fallbackPrice: 99,
        image: "../assets/quinoa-bowl/egg-delight-quinoa.jpg",
        tag: "Quinoa • Egg Choice",
        items: { quinoa: 1, "egg-bhurji": 1, broccoli: 1, carrot: 1, tomato: 1, "sweet-corn": 1, capsicum: 1 }
      },
      {
        id: "paneer-power-quinoa",
        menuItemId: "paneer-power-quinoa",
        category: "Quinoa Bowl",
        name: "Paneer Power Quinoa",
        defaultSize: "medium",
        fallbackPrice: 99,
        image: "../assets/quinoa-bowl/paneer-power-quinoa.jpg",
        tag: "Quinoa • Paneer / Tofu",
        items: { quinoa: 1, paneer: 1, broccoli: 1, carrot: 1, tomato: 1, "sweet-corn": 1, capsicum: 1 }
      },
      {
        id: "lean-and-mean-chicken-quinoa",
        menuItemId: "lean-and-mean-chicken-quinoa",
        category: "Quinoa Bowl",
        name: "Lean & Mean Chicken Quinoa",
        defaultSize: "medium",
        fallbackPrice: 109,
        image: "../assets/quinoa-bowl/lean-and-mean-chicken-quinoa.jpg",
        tag: "Quinoa • Shredded Chicken",
        items: { quinoa: 1, chicken: 1, broccoli: 1, carrot: 1, tomato: 1, "sweet-corn": 1, capsicum: 1 }
      }
    ]
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = BOWL_CONFIG;
  } else {
    root.BOWL_CONFIG = BOWL_CONFIG;
  }
})(typeof window !== "undefined" ? window : globalThis);
