const dotenv = require("dotenv");
const FoodItem = require("./models/FoodItems");

dotenv.config();
const mongoose = require("mongoose");

const foods = [
  {
    itemName: "Boiled Rice",
    calories: 130, // per 100g
    macros: { carbs: 28, proteins: 2.7, fats: 0.3 },
    category: "Grains",
  },
  {
    itemName: "Chapati",
    calories: 104,
    macros: { carbs: 18, proteins: 3, fats: 2 },
    category: "Grains",
  },
  {
    itemName: "Chicken Breast (grilled)",
    calories: 165,
    macros: { carbs: 0, proteins: 31, fats: 3.6 },
    category: "Protein",
  },
  {
    itemName: "Egg (boiled)",
    calories: 68,
    macros: { carbs: 0.6, proteins: 6, fats: 5 },
    category: "Protein",
  },
  {
    itemName: "Milk (whole)",
    calories: 61,
    macros: { carbs: 5, proteins: 3.2, fats: 3.3 },
    category: "Dairy",
  },
  {
    itemName: "Paneer",
    calories: 265,
    macros: { carbs: 6, proteins: 18, fats: 20 },
    category: "Dairy",
  },
  {
    itemName: "Apple",
    calories: 52,
    macros: { carbs: 14, proteins: 0.3, fats: 0.2 },
    category: "Fruit",
  },
  {
    itemName: "Banana",
    calories: 89,
    macros: { carbs: 23, proteins: 1.1, fats: 0.3 },
    category: "Fruit",
  },
  {
    itemName: "Dal (cooked)",
    calories: 116,
    macros: { carbs: 20, proteins: 9, fats: 0.8 },
    category: "Protein",
  },
  {
    itemName: "Potato (boiled)",
    calories: 87,
    macros: { carbs: 20, proteins: 2, fats: 0.1 },
    category: "Vegetable",
  },
  {
    itemName: "Cucumber",
    calories: 16,
    macros: { carbs: 3.6, proteins: 0.7, fats: 0.1 },
    category: "Vegetable",
  },
  {
    itemName: "Olive Oil",
    calories: 884,
    macros: { carbs: 0, proteins: 0, fats: 100 },
    category: "Fat",
  },
];

mongoose
  .connect(process.env.MONGO_URL)
  .then(async () => {
    await FoodItem.deleteMany(); // Clear old items
    await FoodItem.insertMany(foods);
    console.log("✅ Food items seeded successfully!");
    process.exit();
  })
  .catch((err) => {
    console.error("❌ Error seeding food items:", err);
    process.exit(1);
  });
