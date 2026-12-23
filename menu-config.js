/**
 * ============================================================================
 * HEALTHILICIOUS — MENU & SHOP CONFIGURATION
 * Includes Protein Bowls, Oats & Fruits, Combos, Winter Soups, and Shakes & Smoothies.
 * ============================================================================
 */

window.SHOP_CONFIG = {
  brandName: "Healthilicious",
  brandShort: "HL",
  tagline: "Eat Healthy • Stay Healthy",
  // Primary WhatsApp ordering number (India +91 prefix without '+' or spaces)
  whatsappNumber: "919564338276",
  displayPhone: "+91 95643 38276",
  secondaryPhone: "+91 90382 66178",
  currency: "₹",
  email: "",
  hours: "8:00 AM – 8:30 PM | Bowls Freshly Prepared • Soups & Shakes Pre-order Only",
  footerCopy: "Eat Healthy, Celebrate Joy! Protein Bowls, Warm Soups & Nourishing Shakes.",
  offers: {
    festiveBanner: "Christmas & New Year Special Offer • Valid 15th–24th Dec & 28th Dec–5th Jan",
    subscription: "Extra 5% Off on Monthly Subscription + Free Green Chutney with Veg & Non-Veg Bowls!"
  },
  socials: []
};

/**
 * HEALTHILICIOUS COMPLETE MENU ITEMS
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
    image: "assets/non-veg-bowls/mini-egg-bowl.jpg",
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
    image: "assets/non-veg-bowls/large-egg-bowl.jpg",
    emoji: "🥚",
    description: "2 Boiled Eggs, Carrot, Beetroot, Chickpea, Black Chana, Corn, Broccoli & Free Green Chutney."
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
    image: "assets/non-veg-bowls/medium-chicken-bowl.jpg",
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
    image: "assets/non-veg-bowls/large-chicken-bowl.jpg",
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
    image: "assets/veg-bowls/mini-veg-bowl.jpg",
    emoji: "🥗",
    description: "Soya Chunks, Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Lettuce & Free Green Chutney."
  },
  {
    id: "mid-veg-bowl",
    name: "Mid Bowl (Veg)",
    category: "Veg Bowls",
    price: 85,
    regularPrice: 99,
    unit: "Mid + Free Chutney",
    protein: "13–15 gm Protein",
    calories: "With Tofu/ Paneer",
    badge: "Veg + Tofu/ Paneer",
    image: "assets/veg-bowls/mid-veg-bowl.jpg",
    emoji: "🥗",
    description: "Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Broccoli, Tofu/ Paneer, Lettuce & Free Green Chutney."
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
    calories: "Soya & Tofu/ Paneer",
    badge: "Most Ordered",
    image: "assets/veg-bowls/large-veg-bowl.jpg",
    emoji: "🥗",
    description: "Soya Chunk, Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Broccoli, Tofu/ Paneer, Capsicum, Lettuce & Free Green Chutney."
  },
  {
    id: "extra-large-veg-bowl",
    name: "Extra Large Bowl (Veg)",
    category: "Veg Bowls",
    price: 149,
    regularPrice: 169,
    unit: "XL + Free Chutney",
    protein: "30–35 gm Protein",
    calories: "Soya, Tofu/ Paneer & Mushroom",
    badge: "30–35g Protein",
    image: "assets/veg-bowls/extra-large-veg-bowl.jpg",
    emoji: "🥗",
    description: "Soya Chunk, Carrot, Beetroot, Chickpea, Black Chana, Corn, Onion, Tomato, Cucumber, Broccoli, Tofu/ Paneer, Capsicum, Mushroom, Lettuce & Free Green Chutney."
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
    image: "assets/oats-and-fruits/banana-oats-bowl.jpg",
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
    image: "assets/oats-and-fruits/rainbow-fruit-bowl.jpg",
    emoji: "🍓",
    description: "Ingredients: Oats, Papaya, Banana, Apple, Curd & Chia Seeds. Fresh, colorful, and supports your fitness goals."
  },
  {
    id: "festive-oats-bowl",
    name: "Large Festive Oats Bowl",
    category: "Oats & Fruits",
    price: 99,
    regularPrice: 109,
    unit: "Festive Bowl",
    protein: "Pomegranate & Chia",
    calories: "Energy Boost",
    badge: "Offer ₹99",
    image: "assets/oats-and-fruits/festive-oats-bowl.jpg",
    emoji: "🥣",
    description: "Ingredients: Oats, Apple, Banana, Pomegranate, Curd & Chia Seeds. A hearty, antioxidant-rich healthy treat."
  },

  // --- Winter Soups (Pre-order Only) ---
  {
    id: "classic-tomato-soup",
    name: "Classic Tomato Soup",
    category: "Winter Soups",
    price: 49,
    unit: "Vegetarian Soup • Pre-order Only",
    protein: "Warm & Fresh",
    badge: "Veg Soup",
    image: "assets/winter-soups/soup-classic-tomato.jpg",
    emoji: "🍅",
    description: "Rich, comforting slow-simmered ripe tomato soup finished with fresh basil and light cream swirl."
  },
  {
    id: "garden-vegetable-soup",
    name: "Garden Vegetable Soup",
    category: "Winter Soups",
    price: 49,
    unit: "Vegetarian Soup • Pre-order Only",
    protein: "Fiber Rich",
    badge: "Veg Soup",
    image: "assets/winter-soups/soup-garden-vegetable.jpg",
    emoji: "🥕",
    description: "Hearty clear-style vegetable broth loaded with sweet corn, carrots, green peas, and garden herbs."
  },
  {
    id: "broccoli-cream-soup",
    name: "Broccoli Cream Soup",
    category: "Winter Soups",
    price: 69,
    unit: "Vegetarian Soup • Pre-order Only",
    protein: "Antioxidant Rich",
    badge: "Veg Soup",
    image: "assets/winter-soups/soup-broccoli-cream.jpg",
    emoji: "🥦",
    description: "Velvety blended green broccoli soup topped with steamed broccoli florets and cracked black pepper."
  },
  {
    id: "carrot-ginger-soup",
    name: "Carrot Ginger Soup",
    category: "Winter Soups",
    price: 49,
    unit: "Vegetarian Soup • Pre-order Only",
    protein: "Immunity Boost",
    badge: "Veg Soup",
    image: "assets/winter-soups/soup-carrot-ginger.jpg",
    emoji: "🥕",
    description: "Silky winter carrot soup infused with warming fresh ginger and garnished with herbs."
  },
  {
    id: "chicken-clear-soup",
    name: "Chicken Clear Soup",
    category: "Winter Soups",
    price: 69,
    unit: "Non-Veg Soup • Pre-order Only",
    protein: "Lean Chicken",
    badge: "Non-Veg Soup",
    image: "assets/winter-soups/soup-chicken-clear.jpg",
    emoji: "🍲",
    description: "Light, nourishing aromatic broth filled with tender shredded chicken and fresh coriander."
  },
  {
    id: "chicken-sweet-corn-soup",
    name: "Chicken Sweet Corn Soup",
    category: "Winter Soups",
    price: 79,
    unit: "Non-Veg Soup • Pre-order Only",
    protein: "High Protein",
    badge: "Non-Veg Soup",
    image: "assets/winter-soups/soup-chicken-sweet-corn.jpg",
    emoji: "🌽",
    description: "Classic comforting winter favorite with tender shredded chicken, golden sweet corn, and herbs."
  },
  {
    id: "chicken-vegetable-soup",
    name: "Chicken Vegetable Soup",
    category: "Winter Soups",
    price: 79,
    unit: "Non-Veg Soup • Pre-order Only",
    protein: "Protein & Veggies",
    badge: "Non-Veg Soup",
    image: "assets/winter-soups/soup-chicken-vegetable.jpg",
    emoji: "🍗",
    description: "Wholesome protein-packed bowl combining tender chicken chunks with carrots, peas, and fresh greens."
  },
  {
    id: "egg-drop-soup",
    name: "Egg Drop Soup",
    category: "Winter Soups",
    price: 59,
    unit: "Non-Veg Soup • Pre-order Only",
    protein: "Egg Protein",
    badge: "Non-Veg Soup",
    image: "assets/winter-soups/soup-egg-drop.jpg",
    emoji: "🥚",
    description: "Warm savory seasoned broth swirled with silky ribbons of fresh beaten egg and herbs."
  },
  {
    id: "ruby-beetroot-soup",
    name: "Ruby Beetroot Soup",
    category: "Winter Soups",
    price: 59,
    unit: "Signature Soup • Pre-order Only",
    protein: "Iron & Antioxidants",
    badge: "Signature",
    image: "assets/winter-soups/soup-ruby-beetroot.jpg",
    emoji: "❤️",
    description: "Vibrant crimson roasted beetroot soup blended smooth for natural winter warmth and vitality."
  },
  {
    id: "creamy-pumpkin-soup",
    name: "Creamy Pumpkin Soup",
    category: "Winter Soups",
    price: 59,
    unit: "Signature Soup • Pre-order Only",
    protein: "Vitamin A Rich",
    badge: "Signature",
    image: "assets/winter-soups/soup-creamy-pumpkin.jpg",
    emoji: "🎃",
    description: "Smooth, naturally sweet golden pumpkin soup topped with toasted pumpkin seeds."
  },
  {
    id: "protein-lentil-soup",
    name: "Protein Lentil Soup",
    category: "Winter Soups",
    price: 59,
    unit: "Signature Soup • Pre-order Only",
    protein: "Plant Protein",
    badge: "Signature",
    image: "assets/winter-soups/soup-protein-lentil.jpg",
    emoji: "🥣",
    description: "Hearty spiced lentil soup packed with clean plant-based protein and warming winter spices."
  },
  {
    id: "hot-and-sour-soup",
    name: "Hot & Sour Soup",
    category: "Winter Soups",
    price: 59,
    unit: "Signature Soup • Pre-order Only",
    protein: "Tangy & Spicy",
    badge: "Signature",
    image: "assets/winter-soups/soup-hot-and-sour.jpg",
    emoji: "🌶️",
    description: "Zesty peppery broth loaded with mushrooms, crunchy vegetables, and balanced tangy spice."
  },

  // --- Shakes & Smoothies (Pre-order Only) ---
  {
    id: "banana-shake",
    name: "Banana Shake",
    category: "Shakes & Smoothies",
    price: 39,
    unit: "Fruit Shake • Pre-order Only",
    protein: "Natural Energy",
    badge: "Fruit Shake",
    image: "assets/shakes-and-smoothies/shake-banana.jpg",
    emoji: "🍌",
    description: "Thick, creamy shake blended fresh with ripe bananas for instant, guilt-free energy."
  },
  {
    id: "mango-magic-shake",
    name: "Mango Magic",
    category: "Shakes & Smoothies",
    price: 49,
    unit: "Fruit Shake • Pre-order Only",
    protein: "Fresh Fruit",
    badge: "Fruit Shake",
    image: "assets/shakes-and-smoothies/shake-mango-magic.jpg",
    emoji: "🥭",
    description: "Sweet, velvety mango shake bursting with tropical ripe mango goodness."
  },
  {
    id: "chikoo-shake",
    name: "Chikoo Shake",
    category: "Shakes & Smoothies",
    price: 49,
    unit: "Fruit Shake • Pre-order Only",
    protein: "Fiber & Energy",
    badge: "Fruit Shake",
    image: "assets/shakes-and-smoothies/shake-chikoo.jpg",
    emoji: "🥤",
    description: "Naturally caramel-sweet chikoo blended smooth into a wholesome, satisfying fruit shake."
  },
  {
    id: "strawberry-banana-smoothie",
    name: "Strawberry Banana Smoothie",
    category: "Shakes & Smoothies",
    price: 69,
    unit: "Healthy Smoothie • Pre-order Only",
    protein: "Vitamin C Rich",
    badge: "Smoothie",
    image: "assets/shakes-and-smoothies/smoothie-strawberry-banana.jpg",
    emoji: "🍓",
    description: "Refreshing blend of juicy strawberries and creamy banana—nutritious, balanced, and delicious."
  },
  {
    id: "mango-yogurt-smoothie",
    name: "Mango Yogurt Smoothie",
    category: "Shakes & Smoothies",
    price: 59,
    unit: "Healthy Smoothie • Pre-order Only",
    protein: "Probiotic Yogurt",
    badge: "Smoothie",
    image: "assets/shakes-and-smoothies/smoothie-mango-yogurt.jpg",
    emoji: "🥭",
    description: "Creamy ripe mango whipped with wholesome probiotic yogurt for gut-friendly nourishment."
  },
  {
    id: "green-goodness-smoothie",
    name: "Green Goodness Smoothie",
    category: "Shakes & Smoothies",
    price: 59,
    unit: "Healthy Smoothie • Pre-order Only",
    protein: "Clean Greens",
    badge: "Smoothie",
    image: "assets/shakes-and-smoothies/smoothie-green-goodness.jpg",
    emoji: "🥬",
    description: "Nutrient-dense green blend with fresh leaves and crisp natural ingredients for clean energy."
  },
  {
    id: "papaya-sunrise-smoothie",
    name: "Papaya Sunrise Smoothie",
    category: "Shakes & Smoothies",
    price: 49,
    unit: "Healthy Smoothie • Pre-order Only",
    protein: "Digestive Friendly",
    badge: "Smoothie",
    image: "assets/shakes-and-smoothies/smoothie-papaya-sunrise.jpg",
    emoji: "🧡",
    description: "Smooth, soothing ripe papaya smoothie crafted for light digestion and glowing nutrition."
  },
  {
    id: "oats-smoothie",
    name: "Oats Smoothie",
    category: "Shakes & Smoothies",
    price: 49,
    unit: "Healthy Smoothie • Pre-order Only",
    protein: "Slow-Release Energy",
    badge: "Smoothie",
    image: "assets/shakes-and-smoothies/smoothie-oats.jpg",
    emoji: "🥣",
    description: "Filling, fiber-rich oats blended into a creamy, balanced meal-on-the-go smoothie."
  },
  {
    id: "peanut-butter-power-shake",
    name: "Peanut Butter Power Shake",
    category: "Shakes & Smoothies",
    price: 79,
    unit: "Protein Shake • Pre-order Only",
    protein: "High Protein",
    badge: "Protein Shake",
    image: "assets/shakes-and-smoothies/shake-peanut-butter.jpg",
    emoji: "🥜",
    description: "Nutty, protein-rich peanut butter power shake built to fuel workouts and recovery."
  },
  {
    id: "chocolate-protein-shake",
    name: "Chocolate Protein Shake",
    category: "Shakes & Smoothies",
    price: 89,
    unit: "Protein Shake • Pre-order Only",
    protein: "Max Protein",
    badge: "Protein Shake",
    image: "assets/shakes-and-smoothies/shake-chocolate-protein.jpg",
    emoji: "🍫",
    description: "Rich cocoa protein shake offering guilt-free chocolate indulgence with clean nutrition."
  },
  {
    id: "sattu-shake",
    name: "Sattu Shake",
    category: "Shakes & Smoothies",
    price: 49,
    unit: "Protein Shake • Pre-order Only",
    protein: "Desi Plant Protein",
    badge: "Protein Shake",
    image: "assets/shakes-and-smoothies/shake-sattu.jpg",
    emoji: "💪",
    description: "Traditional high-protein roasted Bengal gram (sattu) shake—cooling, energizing, and natural."
  },
  {
    id: "dates-almond-shake",
    name: "Dates & Almond Shake",
    category: "Shakes & Smoothies",
    price: 79,
    unit: "Protein Shake • Pre-order Only",
    protein: "Nut Protein",
    badge: "Protein Shake",
    image: "assets/shakes-and-smoothies/shake-dates-almond.jpg",
    emoji: "🌰",
    description: "Naturally sweetened with dates and blended with crunchy almonds for sustained energy."
  },

  // --- Poha ---
  {
    id: "garden-glow-poha",
    name: "Garden Glow Poha",
    category: "Poha",
    price: 59,
    unit: "Freshly Prepared",
    protein: "Colourful Veggies",
    badge: "Veg",
    image: "assets/poha/garden-glow-poha.jpg",
    emoji: "🍛",
    description: "Fluffy yellow poha tossed with colourful veggies — carrots, green peas, capsicum, and fresh coriander."
  },
  {
    id: "egg-delight-protein-poha",
    name: "Egg Delight Protein Poha",
    category: "Poha",
    price: 69,
    unit: "Egg Choice Available",
    protein: "High Protein",
    badge: "Non-Veg",
    optionLabel: "Egg Choice",
    options: ["Egg Bhurji", "Boiled Egg"],
    image: "assets/poha/egg-delight-protein-poha.jpg",
    emoji: "🍳",
    description: "Egg bhurji / boiled egg (as per customer choice) paired with fluffy yellow poha and colourful veggies."
  },
  {
    id: "paneer-delight-poha",
    name: "Paneer Delight Poha",
    category: "Poha",
    price: 89,
    unit: "Paneer / Tofu Choice",
    protein: "Paneer / Tofu",
    badge: "Veg Protein",
    optionLabel: "Protein Choice",
    options: ["Paneer", "Tofu"],
    image: "assets/poha/paneer-delight-poha.jpg",
    emoji: "🧀",
    description: "Paneer / tofu (as per customer choice) cooked with fluffy yellow poha and colourful vegetables."
  },

  // --- Masala Oats ---
  {
    id: "veggie-power-oats",
    name: "Veggie Power Oats",
    category: "Masala Oats",
    price: 59,
    unit: "Freshly Prepared",
    protein: "Colourful Veggies",
    badge: "Veg",
    image: "assets/masala-oats/veggie-power-oats.jpg",
    emoji: "🥣",
    description: "Wholesome, hearty savoury masala oats loaded with colourful veggies — carrots, peas, and capsicum."
  },
  {
    id: "eggcellent-masala-oats",
    name: "Eggcellent Masala Oats",
    category: "Masala Oats",
    price: 69,
    unit: "Egg Choice Available",
    protein: "High Protein",
    badge: "Non-Veg",
    optionLabel: "Egg Choice",
    options: ["Egg Bhurji", "Boiled Egg"],
    image: "assets/masala-oats/eggcellent-masala-oats.jpg",
    emoji: "🥚",
    description: "Egg bhurji / boiled egg (as per customer choice) served with creamy savoury masala oats."
  },
  {
    id: "paneer-protein-oats",
    name: "Paneer Protein Oats",
    category: "Masala Oats",
    price: 79,
    unit: "Paneer / Tofu Choice",
    protein: "Paneer / Tofu",
    badge: "Veg Protein",
    optionLabel: "Protein Choice",
    options: ["Paneer", "Tofu"],
    image: "assets/masala-oats/paneer-protein-oats.jpg",
    emoji: "🧀",
    description: "Paneer / tofu (as per customer choice) paired with thick savoury masala oats and herbs."
  },
  {
    id: "chicken-power-oats",
    name: "Chicken Power Oats",
    category: "Masala Oats",
    price: 89,
    unit: "Freshly Prepared",
    protein: "Shredded Chicken",
    badge: "High Protein",
    image: "assets/masala-oats/chicken-power-oats.jpg",
    emoji: "🍗",
    description: "Hearty savoury masala oats topped generously with tender shredded chicken and warm spices."
  },

  // --- Quinoa Bowl ---
  {
    id: "rainbow-harvest-quinoa",
    name: "Rainbow Harvest Quinoa",
    category: "Quinoa Bowl",
    price: 89,
    unit: "Freshly Prepared",
    protein: "Colourful Veggies",
    badge: "Veg",
    image: "assets/quinoa-bowl/rainbow-harvest-quinoa.jpg",
    emoji: "🥗",
    description: "Protein-packed, nutrient-rich quinoa bowl tossed with colourful veggies — broccoli, carrots, tomatoes, corn, and capsicum."
  },
  {
    id: "egg-delight-quinoa",
    name: "Egg Delight Quinoa",
    category: "Quinoa Bowl",
    price: 99,
    unit: "Egg Choice Available",
    protein: "High Protein",
    badge: "Non-Veg",
    optionLabel: "Egg Choice",
    options: ["Egg Bhurji", "Boiled Egg"],
    image: "assets/quinoa-bowl/egg-delight-quinoa.jpg",
    emoji: "🥚",
    description: "Egg bhurji / boiled egg (as per customer choice) served with fluffy quinoa and colourful vegetables."
  },
  {
    id: "paneer-power-quinoa",
    name: "Paneer Power Quinoa",
    category: "Quinoa Bowl",
    price: 99,
    unit: "Paneer / Tofu Choice",
    protein: "Paneer / Tofu",
    badge: "Veg Protein",
    optionLabel: "Protein Choice",
    options: ["Paneer", "Tofu"],
    image: "assets/quinoa-bowl/paneer-power-quinoa.jpg",
    emoji: "🧀",
    description: "Paneer / tofu (as per customer choice) with nutrient-rich quinoa and crisp colourful vegetables."
  },
  {
    id: "lean-and-mean-chicken-quinoa",
    name: "Lean & Mean Chicken Quinoa",
    category: "Quinoa Bowl",
    price: 109,
    unit: "Freshly Prepared",
    protein: "Shredded Chicken",
    badge: "High Protein",
    image: "assets/quinoa-bowl/lean-and-mean-chicken-quinoa.jpg",
    emoji: "🍗",
    description: "Fluffy, protein-packed quinoa loaded with tender shredded chicken and colourful garden vegetables."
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
    image: "assets/combos/combo-oats-fruit-bowl.jpg",
    emoji: "🎁",
    description: "Includes both Santa's Banana Oats Bowl + Christmas Rainbow Fruit Bowl together at a special combo offer price."
  }
];
