/**
 * ============================================================================
 * HEALTHILICIOUS — MENU & SHOP CONFIGURATION
 * Updated from your Christmas & New Year Special Menu flyers.
 * ============================================================================
 */

window.SHOP_CONFIG = {
  brandName: "Healthilicious",
  brandShort: "HL",
  tagline: "Eat Healthy • Live Healthy | Goodness in Every Bowl",
  // Primary WhatsApp ordering number (India +91 prefix without '+' or spaces)
  whatsappNumber: "919564338276",
  displayPhone: "+91 95643 38276",
  secondaryPhone: "+91 90382 66178",
  currency: "₹",
  email: "",
  address: "FREE DELIVERY in Phoolbagan, Kankurgachi, Beliaghata & Sealdah! 💚",
  hours: "Offer Valid: 15th Dec – 24th Dec & 28th Dec – 5th Jan | Freshly Prepared Daily",
  footerCopy: "Eat Healthy, Celebrate Joy! Goodness in Every Bowl.",
  offers: {
    festiveBanner: "Christmas & New Year Special Offer • Valid 15th–24th Dec & 28th Dec–5th Jan",
    subscription: "Extra 5% Off on Monthly Subscription + Free Green Chutney with Veg & Non-Veg Bowls!"
  },
  socials: []
};

/**
 * HEALTHILICIOUS MENU ITEMS
 * Includes Regular Price (strikethrough) + Offer Price, exact protein counts,
 * and ingredients from your Veg, Non-Veg, and Oats/Fruit flyers.
 */
window.MENU_ITEMS = [
  // --- Non-Veg Protein Bowls (First in "All" list) ---
  {
    id: "mini-egg-bowl",
    name: "Mini Egg Bowl",
    category: "Non-Veg Bowls",
    price: 75,
    regularPrice: 89,
    unit: "Mini + Free Chutney",
    protein: "13–15 g Protein",
    calories: "Festive Offer",
    badge: "Festive Offer",
    image: "assets/egg-protein-bowl.jpg",
    emoji: "🥚",
    description: "1 Boiled Egg, Carrot, Beetroot, Chickpea, Black Chana, Corn & Free Green Chutney."
  },
  {
    id: "large-egg-bowl",
    name: "Large Egg Bowl",
    category: "Non-Veg Bowls",
    price: 85,
    regularPrice: 99,
    unit: "Large + Free Chutney",
    protein: "16–20 g Protein",
    calories: "Festive Offer",
    badge: "Festive Offer",
    image: "assets/egg-protein-bowl.jpg",
    emoji: "🥚",
    description: "1 Boiled Egg, Carrot, Beetroot, Chickpea, Black Chana, Corn, Broccoli & Free Green Chutney."
  },
  {
    id: "medium-chicken-bowl",
    name: "Medium Chicken Bowl",
    category: "Non-Veg Bowls",
    mostOrdered: true,
    popularOrder: 1,
    price: 119,
    regularPrice: 139,
    unit: "100g Chicken + Chutney",
    protein: "35–38 g Protein",
    calories: "High Protein",
    badge: "Most Ordered",
    image: "assets/chicken-quinoa-bowl.jpg",
    emoji: "🍗",
    description: "1 Boiled Egg, 100g Chicken, Carrot, Beetroot, Chickpea, Black Chana, Corn, Broccoli, Lettuce & Free Green Chutney."
  },
  {
    id: "large-chicken-bowl",
    name: "Large Chicken Bowl",
    category: "Non-Veg Bowls",
    mostOrdered: true,
    popularOrder: 2,
    price: 149,
    regularPrice: 169,
    unit: "150g Chicken + Chutney",
    protein: "50–53 g Protein",
    calories: "Max Protein",
    badge: "Most Ordered",
    image: "assets/chicken-quinoa-bowl.jpg",
    emoji: "🍗",
    description: "1 Boiled Egg, 150g Chicken, Carrot, Beetroot, Chickpea, Black Chana, Corn, Broccoli, Lettuce & Free Green Chutney."
  },

  // --- Veg Protein Bowls ---
  {
    id: "mini-veg-bowl",
    name: "Mini Veg Bowl",
    category: "Veg Bowls",
    price: 75,
    regularPrice: 89,
    unit: "Mini + Free Chutney",
    protein: "10–13 gm Protein",
    calories: "Fresh Veg",
    badge: "Veg",
    image: "assets/falafel-chickpea-bowl.jpg",
    emoji: "🥗",
    description: "Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Lettuce & Free Green Chutney."
  },
  {
    id: "mid-veg-bowl",
    name: "Mid Bowl (Veg)",
    category: "Veg Bowls",
    price: 85,
    regularPrice: 99,
    unit: "Mid + Free Chutney",
    protein: "13–15 gm Protein",
    calories: "With Tofu",
    badge: "Veg + Tofu",
    image: "assets/paneer-power-bowl.jpg",
    emoji: "🥗",
    description: "Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Broccoli, Tofu, Lettuce & Free Green Chutney."
  },
  {
    id: "large-veg-bowl",
    name: "Large Bowl (Veg)",
    category: "Veg Bowls",
    mostOrdered: true,
    popularOrder: 3,
    price: 119,
    regularPrice: 139,
    unit: "Large + Free Chutney",
    protein: "25–27 gm Protein",
    calories: "Soya & Tofu",
    badge: "Most Ordered",
    image: "assets/paneer-power-bowl.jpg",
    emoji: "🥗",
    description: "Soya Chunk, Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Broccoli, Tofu, Capsicum, Lettuce & Free Green Chutney."
  },
  {
    id: "extra-large-veg-bowl",
    name: "Extra Large Bowl (Veg)",
    category: "Veg Bowls",
    price: 149,
    regularPrice: 169,
    unit: "XL + Free Chutney",
    protein: "30–35 gm Protein",
    calories: "Soya, Tofu & Mushroom",
    badge: "30–35g Protein",
    image: "assets/paneer-power-bowl.jpg",
    emoji: "🥗",
    description: "Soya Chunk, Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Broccoli, Tofu, Capsicum, Mushroom, Lettuce & Free Green Chutney."
  },

  // --- Oats & Fruits ---
  {
    id: "santas-banana-oats",
    name: "Santa's Banana Oats Bowl",
    category: "Oats & Fruits",
    mostOrdered: true,
    popularOrder: 4,
    price: 49,
    regularPrice: 69,
    unit: "Festive Bowl",
    protein: "Festive Oats",
    calories: "Nutritious Treat",
    badge: "Most Ordered",
    image: "assets/banana-oats-bowl.jpg",
    emoji: "🍌",
    description: "Ingredients: Oats, Banana, Milk, Curd, Cinnamon & Dates. Wholesome, naturally sweet festive nourishment."
  },
  {
    id: "christmas-rainbow-fruit",
    name: "Christmas Rainbow Fruit Bowl",
    category: "Oats & Fruits",
    price: 69,
    regularPrice: 79,
    unit: "Festive Bowl",
    protein: "Fruit & Chia",
    calories: "Vitamin Rich",
    badge: "Offer ₹69",
    image: "assets/rainbow-fruit-bowl.jpg",
    emoji: "🍓",
    description: "Ingredients: Oats, Papaya, Banana, Apple, Curd & Chia Seeds. Fresh, colorful, and supports your fitness goals."
  },
  {
    id: "festive-oats-bowl",
    name: "Festive Oats Bowl",
    category: "Oats & Fruits",
    price: 99,
    regularPrice: 109,
    unit: "Festive Bowl",
    protein: "Pomegranate & Chia",
    calories: "Energy Boost",
    badge: "Offer ₹99",
    image: "assets/rainbow-fruit-bowl.jpg",
    emoji: "🥣",
    description: "Ingredients: Oats, Apple, Banana, Pomegranate, Curd & Chia Seeds. A hearty, antioxidant-rich healthy treat."
  },

  // --- Combos ---
  {
    id: "combo-delight-oats-fruit",
    name: "Combo Delight: Banana Oats + Rainbow Fruit",
    category: "Combos",
    price: 110,
    regularPrice: 118,
    unit: "2-Bowl Combo",
    protein: "Combo Deal",
    calories: "Save ₹8 Extra",
    badge: "Combo ₹110",
    image: "assets/banana-oats-bowl.jpg",
    emoji: "🎁",
    description: "Includes both Santa's Banana Oats Bowl + Christmas Rainbow Fruit Bowl together at a special combo offer price."
  }
];
