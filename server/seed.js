import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports'];

const items = [
  ['Wireless Earbuds', 1999, 'Electronics'], ['Bluetooth Speaker', 2499, 'Electronics'],
  ['Smart Watch', 3999, 'Electronics'], ['Power Bank 10000mAh', 1299, 'Electronics'],
  ['Cotton T-Shirt', 499, 'Clothing'], ['Denim Jeans', 1499, 'Clothing'],
  ['Hooded Sweatshirt', 1199, 'Clothing'], ['Running Shoes', 2299, 'Clothing'],
  ['JavaScript Handbook', 599, 'Books'], ['Learning React', 799, 'Books'],
  ['Node.js in Practice', 699, 'Books'], ['Clean Code', 899, 'Books'],
  ['Non-stick Pan', 899, 'Home & Kitchen'], ['Electric Kettle', 1099, 'Home & Kitchen'],
  ['Water Bottle 1L', 349, 'Home & Kitchen'], ['Lunch Box Set', 449, 'Home & Kitchen'],
  ['Yoga Mat', 699, 'Sports'], ['Dumbbell Set 10kg', 1799, 'Sports'],
  ['Football', 599, 'Sports'], ['Skipping Rope', 249, 'Sports'],
];

const slugify = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([User.deleteMany(), Category.deleteMany(), Product.deleteMany()]);

  await User.create({ name: 'Admin', email: 'admin@shop.com', password: 'Admin@123', role: 'admin' });
  await User.create({ name: 'Demo Customer', email: 'customer@shop.com', password: 'Customer@123' });

  const cats = await Category.insertMany(categories.map((name) => ({ name, slug: slugify(name) })));
  const catId = Object.fromEntries(cats.map((c) => [c.name, c._id]));

  await Product.insertMany(
    items.map(([name, price, cat], i) => ({
      name,
      description: `${name} - good quality and great value. Perfect for everyday use.`,
      price,
      images: [`https://picsum.photos/seed/${slugify(name)}/600/600`],
      category: catId[cat],
      stock: 10 + (i % 5) * 5,
      variants: cat === 'Clothing' ? [{ size: 'M', color: 'Black' }, { size: 'L', color: 'Blue' }] : [],
    }))
  );

  console.log('Seed complete: admin@shop.com / Admin@123, customer@shop.com / Customer@123');
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});