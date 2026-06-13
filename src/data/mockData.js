/**
 * Mock data module — provides realistic, pre-generated meal plan data
 * that simulates what an AI would produce from a user's daily description.
 * Kept separate from UI components for clean separation of concerns.
 */

/** Structured meal plan with timing, calories, and prep details */
export const mealPlanData = {
  breakfast: {
    title: 'Greek Yogurt Power Bowl',
    time: '7:30 AM',
    calories: 420,
    prepTime: '10 min',
    items: [
      'Greek yogurt with honey drizzle',
      'Fresh mixed berries (blueberries, strawberries)',
      'Granola clusters with almonds',
      'Chia seed topping',
    ],
  },
  lunch: {
    title: 'Mediterranean Grilled Chicken Wrap',
    time: '12:30 PM',
    calories: 580,
    prepTime: '20 min',
    items: [
      'Herb-marinated grilled chicken breast',
      'Whole wheat tortilla wrap',
      'Hummus, cucumber & tomato',
      'Mixed greens with feta cheese',
    ],
  },
  dinner: {
    title: 'Pan-Seared Salmon with Roasted Vegetables',
    time: '7:00 PM',
    calories: 650,
    prepTime: '35 min',
    items: [
      'Atlantic salmon fillet with lemon-dill glaze',
      'Roasted asparagus and bell peppers',
      'Garlic herb quinoa pilaf',
      'Side salad with balsamic vinaigrette',
    ],
  },
};

/** Grocery checklist grouped by supermarket aisle */
export const groceryListData = [
  {
    category: 'Proteins',
    icon: '🥩',
    items: [
      { name: 'Chicken breast (2 lbs)', checked: false, price: 8.99 },
      { name: 'Atlantic salmon fillet (1 lb)', checked: false, price: 12.49 },
      { name: 'Greek yogurt (32 oz)', checked: false, price: 5.29 },
      { name: 'Feta cheese crumbles', checked: false, price: 4.49 },
    ],
  },
  {
    category: 'Produce',
    icon: '🥬',
    items: [
      { name: 'Fresh blueberries (6 oz)', checked: false, price: 3.99 },
      { name: 'Strawberries (1 lb)', checked: false, price: 4.49 },
      { name: 'Asparagus bunch', checked: false, price: 3.29 },
      { name: 'Bell peppers (3 ct)', checked: false, price: 3.99 },
      { name: 'Cucumber', checked: false, price: 1.29 },
      { name: 'Cherry tomatoes (pint)', checked: false, price: 3.49 },
      { name: 'Mixed greens (5 oz)', checked: false, price: 3.99 },
      { name: 'Lemon (2 ct)', checked: false, price: 1.49 },
      { name: 'Fresh dill', checked: false, price: 1.99 },
    ],
  },
  {
    category: 'Pantry & Grains',
    icon: '🫙',
    items: [
      { name: 'Whole wheat tortillas (8 ct)', checked: false, price: 3.79 },
      { name: 'Quinoa (12 oz)', checked: false, price: 4.99 },
      { name: 'Granola with almonds', checked: false, price: 5.49 },
      { name: 'Chia seeds (6 oz)', checked: false, price: 4.99 },
      { name: 'Hummus (10 oz)', checked: false, price: 3.99 },
      { name: 'Honey (12 oz)', checked: false, price: 6.49 },
      { name: 'Balsamic vinaigrette', checked: false, price: 3.99 },
      { name: 'Olive oil', checked: false, price: 7.99 },
    ],
  },
];

/** Dietary substitution suggestions for key ingredients */
export const substitutionsData = [
  {
    original: 'Chicken Breast',
    swaps: [
      { diet: 'Vegetarian', replacement: 'Marinated firm tofu', icon: '🌱' },
      { diet: 'Vegan', replacement: 'Seasoned tempeh strips', icon: '🫘' },
      { diet: 'Keto', replacement: 'Turkey thigh (skin-on)', icon: '🍗' },
    ],
  },
  {
    original: 'Greek Yogurt',
    swaps: [
      { diet: 'Dairy-Free', replacement: 'Coconut yogurt', icon: '🥥' },
      { diet: 'Vegan', replacement: 'Cashew-based yogurt', icon: '🌰' },
      { diet: 'Low-Sugar', replacement: 'Skyr (Icelandic yogurt)', icon: '🥛' },
    ],
  },
  {
    original: 'Salmon Fillet',
    swaps: [
      { diet: 'Vegetarian', replacement: 'Grilled portobello mushroom', icon: '🍄' },
      { diet: 'Budget', replacement: 'Tilapia fillet', icon: '🐟' },
      { diet: 'Pescatarian', replacement: 'Swordfish steak', icon: '🦈' },
    ],
  },
  {
    original: 'Feta Cheese',
    swaps: [
      { diet: 'Vegan', replacement: 'Nutritional yeast flakes', icon: '✨' },
      { diet: 'Dairy-Free', replacement: 'Avocado crumble', icon: '🥑' },
      { diet: 'Low-Sodium', replacement: 'Fresh mozzarella', icon: '🧀' },
    ],
  },
];

/** Budget analysis data for the meal plan */
export const budgetData = {
  totalEstimated: 102.75,
  averageDailyBudget: 45.00,
  mealsServed: 3,
  daysPlanned: 1,
  pricePerMeal: 34.25,
  breakdown: {
    proteins: 31.26,
    produce: 27.01,
    pantry: 41.72,
  },
  verdict: 'moderate', // 'under' | 'moderate' | 'over'
  savingsTips: [
    'Buy frozen berries instead of fresh to save ~$3',
    'Use canned salmon for a $7 savings',
    'Purchase store-brand granola and save $2',
  ],
};
