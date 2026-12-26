import "dotenv/config";
import mongoose from "mongoose";
import Category from "./src/model/categoryModel.js";
import Product from "./src/model/productModel.js";

const categories = [
  {
    name: "Cricket",
    description: "Bats, balls, protective gear, and match-day essentials.",
    image: "public/uploads/images/sports/cricket.svg",
  },
  {
    name: "Football",
    description: "Match-ready footballs, boots, and training essentials.",
    image: "public/uploads/images/sports/football.svg",
  },
  {
    name: "Badminton",
    description: "Rackets, shuttlecocks, and gear for every rally.",
    image: "public/uploads/images/sports/badminton.svg",
  },
  {
    name: "Basketball",
    description: "Indoor and outdoor gear for every court.",
    image: "public/uploads/images/sports/basketball.svg",
  },
  {
    name: "Tennis",
    description: "Rackets, balls, and court essentials for your next set.",
    image: "public/uploads/images/sports/tennis.svg",
  },
  {
    name: "Fitness & Training",
    description: "Strength and conditioning equipment for training anywhere.",
    image: "public/uploads/images/sports/training.svg",
  },
];

const products = [
  {
    name: "Pro Cricket Bat",
    description: "Balanced willow-style bat built for confident drives and long innings.",
    price: 12999,
    stock: 18,
    category: "Cricket",
    image: "public/uploads/images/sports/cricket.svg",
  },
  {
    name: "Match Cricket Ball",
    description: "Durable red leather-style ball with a pronounced seam for match practice.",
    price: 1899,
    stock: 45,
    category: "Cricket",
    image: "public/uploads/images/sports/cricket-ball.svg",
  },
  {
    name: "Club Football",
    description: "Hard-wearing size 5 football with a grippy finish for training and play.",
    price: 3499,
    stock: 32,
    category: "Football",
    image: "public/uploads/images/sports/football.svg",
  },
  {
    name: "Speed Football Boots",
    description: "Lightweight boots with a studded sole for quick changes of direction.",
    price: 8999,
    stock: 14,
    category: "Football",
    image: "public/uploads/images/sports/football-boots.svg",
  },
  {
    name: "Tournament Badminton Racket",
    description: "Light, balanced racket designed for fast reactions and controlled rallies.",
    price: 6999,
    stock: 24,
    category: "Badminton",
    image: "public/uploads/images/sports/badminton.svg",
  },
  {
    name: "Feather Shuttlecock Set",
    description: "Six flight-stable shuttlecocks packed for practice and club games.",
    price: 2199,
    stock: 38,
    category: "Badminton",
    image: "public/uploads/images/sports/badminton-shuttlecocks.svg",
  },
  {
    name: "Indoor Basketball",
    description: "Tacky composite cover for reliable grip during indoor play.",
    price: 4299,
    stock: 21,
    category: "Basketball",
    image: "public/uploads/images/sports/basketball.svg",
  },
  {
    name: "Court Training Shoes",
    description: "Supportive court shoes with a grippy sole for quick lateral movement.",
    price: 10999,
    stock: 12,
    category: "Basketball",
    image: "public/uploads/images/sports/court-shoes.svg",
  },
  {
    name: "Carbon Tennis Racket",
    description: "All-round lightweight frame offering a comfortable blend of control and power.",
    price: 11999,
    stock: 16,
    category: "Tennis",
    image: "public/uploads/images/sports/tennis.svg",
  },
  {
    name: "Pressureless Tennis Balls",
    description: "Three long-lasting practice balls with a consistent bounce.",
    price: 1699,
    stock: 40,
    category: "Tennis",
    image: "public/uploads/images/sports/tennis-balls.svg",
  },
  {
    name: "Adjustable Dumbbell Set",
    description: "Compact adjustable weights for progressive strength sessions at home.",
    price: 14999,
    stock: 10,
    category: "Fitness & Training",
    image: "public/uploads/images/sports/training.svg",
  },
  {
    name: "Resistance Band Kit",
    description: "Three resistance levels for warm-ups, mobility, and full-body workouts.",
    price: 2799,
    stock: 30,
    category: "Fitness & Training",
    image: "public/uploads/images/sports/resistance-bands.svg",
  },
];

const seedSportsCatalog = async () => {
  if (!process.env.DB_URL) {
    throw new Error("DB_URL is required to seed the sports catalog.");
  }

  await mongoose.connect(process.env.DB_URL);

  const categoryByName = new Map();
  for (const category of categories) {
    const savedCategory = await Category.findOneAndUpdate(
      { name: category.name },
      { $set: category },
      { new: true, upsert: true, runValidators: true }
    );
    categoryByName.set(category.name, savedCategory);
  }

  for (const product of products) {
    const category = categoryByName.get(product.category);
    await Product.findOneAndUpdate(
      { name: product.name },
      {
        $set: {
          name: product.name,
          description: product.description,
          price: product.price,
          stock: product.stock,
          categoryId: [category._id],
          image: [product.image],
          isActive: true,
        },
      },
      { new: true, upsert: true, runValidators: true }
    );
  }

  console.log(`Seeded ${categories.length} sports categories and ${products.length} products.`);
};

seedSportsCatalog()
  .catch((error) => {
    console.error("Sports catalog seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
