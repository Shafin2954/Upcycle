import type { Product } from "./cart-context"

export const products: Product[] = [
  // Grade A: Fresh Surplus
  {
    id: "fresh-veggies",
    name: "Fresh Mixed Vegetables",
    price: 180,
    grade: "A",
    category: "Fresh Surplus",
    description: "Fresh mixed vegetables rescued from wholesale markets. Washed and vacuum-packed for 7-14 days shelf life.",
    image: "/products/a4.jpeg",
    unit: "500g pack"
  },
  {
    id: "pointed-gourd-ethylene",
    name: "Ethylene Trapped Pointed Gourd",
    price: 150,
    grade: "A",
    category: "Fresh Surplus",
    description: "Fresh pointed gourd with extended shelf life through ethylene trapping. Perfect for immediate use.",
    image: "/products/a1.jpeg",
    unit: "400g pack"
  },
  {
    id: "veg-mix-a2",
    name: "Vegetable Mix",
    price: 165,
    grade: "A",
    category: "Fresh Surplus",
    description: "Assorted fresh vegetables, hand-selected for quality and freshness.",
    image: "/products/a2.jpeg",
    unit: "500g pack"
  },
  {
    id: "chopped-mixed-veggies",
    name: "Chopped Mixed Vegetables",
    price: 195,
    grade: "A",
    category: "Fresh Surplus",
    description: "Pre-chopped mixed vegetables ready for cooking. Saves time in the kitchen.",
    image: "/products/a3.jpeg",
    unit: "300g pack"
  },

  // Grade B: Value Added Products
  {
    id: "fruit-leather-snack",
    name: "Fruit Leather Snack",
    price: 85,
    grade: "B",
    category: "Value Added",
    description: "Natural fruit leather snack with no added sugar. Perfect for healthy munching.",
    image: "/products/b1.jpeg",
    unit: "50g pack"
  },
  {
    id: "citrus-powder",
    name: "Citrus Powder Mix",
    price: 95,
    grade: "B",
    category: "Value Added",
    description: "Premium blend of lemon, orange/malta, and jolpai/olive powders. 12+ months shelf life.",
    image: "/products/b2.jpeg",
    unit: "100g"
  },
  {
    id: "pickled-gourd",
    name: "Pickled Gourd",
    price: 110,
    grade: "B",
    category: "Value Added",
    description: "Tangy pickled gourd preparation. Great as a side dish or condiment.",
    image: "/products/b3.jpeg",
    unit: "250g jar"
  },
  {
    id: "mango-leather",
    name: "Mango Leather",
    price: 80,
    grade: "B",
    category: "Value Added",
    description: "Natural mango fruit leather. No preservatives. Premium export quality.",
    image: "/products/b4.jpeg",
    unit: "50g pack"
  },
  {
    id: "frozen-watermelon",
    name: "Frozen Watermelon Slices",
    price: 120,
    grade: "B",
    category: "Value Added",
    description: "Fresh frozen watermelon slices perfect for smoothies, desserts, and beverages.",
    image: "/products/b5.jpeg",
    unit: "400g tray"
  },
  {
    id: "banana-chips",
    name: "Dried Banana Chips",
    price: 75,
    grade: "B",
    category: "Value Added",
    description: "Crispy dehydrated banana chips. Natural sweetness, healthy snacking.",
    image: "/products/b6.jpeg",
    unit: "100g"
  },
  {
    id: "veggie-powder",
    name: "Healthy Veggie Powder",
    price: 105,
    grade: "B",
    category: "Value Added",
    description: "Nutrient-rich vegetable powder blend. Perfect for soups, smoothies, and food manufacturing.",
    image: "/products/b7.jpeg",
    unit: "100g"
  },

  // Grade C: Compost
  {
    id: "premium-compost",
    name: "Premium Organic Compost",
    price: 250,
    grade: "C",
    category: "Organic Compost",
    description: "High-grade organic compost rich in nutrients. Perfect for urban gardens and sustainable farming.",
    image: "/products/c1.jpeg",
    unit: "5kg bag"
  }
]

export const grades = ["All", "A", "B", "C"]

export const categories = [
  "All",
  "Fresh Surplus",
  "Value Added",
  "Organic Compost"
]
