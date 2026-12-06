import 'dotenv/config';
import mongoose from 'mongoose';
import User from './models/User.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Cart from './models/Cart.js';
import Wishlist from './models/Wishlist.js';
import Order from './models/Order.js';

const categories = ['Electronics', 'Clothing', 'Books', 'Home & Kitchen', 'Sports'];

// [name, price, category, photo link]  <-- paste your link where it says PASTE_LINK_HERE
const items = [
  ['Wireless Earbuds', 1999, 'Electronics', 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?q=80&w=2489&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Bluetooth Speaker', 2499, 'Electronics', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=3131&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Smart Watch', 3999, 'Electronics', 'https://images.unsplash.com/photo-1637160151663-a410315e4e75?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Power Bank 10000mAh', 1299, 'Electronics', 'https://images.unsplash.com/photo-1564286027156-9ad736dfbbbb?q=80&w=1072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Cotton T-Shirt', 499, 'Clothing', 'https://images.unsplash.com/photo-1632194978058-4f2f48bc68c2?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Denim Jeans', 1499, 'Clothing', 'https://plus.unsplash.com/premium_photo-1674828601362-afb73c907ebe?q=80&w=1053&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Hooded Sweatshirt', 1199, 'Clothing', 'https://images.unsplash.com/photo-1581655353466-d5ad6765dd37?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Running Shoes', 2299, 'Clothing', 'https://plus.unsplash.com/premium_photo-1682435561654-20d84cef00eb?q=80&w=1918&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['JavaScript Handbook', 599, 'Books', 'https://images.unsplash.com/photo-1613253932202-686cbcd993b0?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Learning React', 799, 'Books', 'https://lunex.in/cdn/shop/files/React.js.jpg?v=1757870981&width=1946'],
  ['Node.js in Practice', 699, 'Books', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7_d4M_CmZ7S5Xmc9yXwtGx5s-96vZmoZEjwJE4bODEw&s=10'],
  ['Clean Code', 899, 'Books', 'https://images.unsplash.com/photo-1672309558498-cfcc89afff25?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Non-stick Pan', 899, 'Home & Kitchen', 'https://images.unsplash.com/photo-1624031000828-dba1b7a3e4ce?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Electric Kettle', 1099, 'Home & Kitchen', 'https://images.unsplash.com/photo-1738520420652-0c47cea3922b?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Water Bottle 1L', 349, 'Home & Kitchen', 'https://images.unsplash.com/photo-1544003484-3cd181d17917?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Lunch Box Set', 449, 'Home & Kitchen', 'https://images.unsplash.com/photo-1647766888652-6d7214024c31?q=80&w=1936&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Yoga Mat', 699, 'Sports', 'https://images.unsplash.com/photo-1763004871583-4183d64096b1?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Dumbbell Set 10kg', 1799, 'Sports', 'https://images.unsplash.com/photo-1648657850347-81445c3978ae?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Football', 599, 'Sports', 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
  ['Skipping Rope', 249, 'Sports', 'https://images.unsplash.com/photo-1750325021616-ca3921287214?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'],
];

const slugify = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([
    User.deleteMany(),
    Category.deleteMany(),
    Product.deleteMany(),
    Cart.deleteMany(),
    Wishlist.deleteMany(),
    Order.deleteMany(),
  ]);

  await User.create({ name: 'Admin', email: 'admin@shop.com', password: 'Admin@123', role: 'admin' });
  await User.create({ name: 'Demo Customer', email: 'customer@shop.com', password: 'Customer@123' });

  const cats = await Category.insertMany(categories.map((name) => ({ name, slug: slugify(name) })));
  const catId = Object.fromEntries(cats.map((c) => [c.name, c._id]));

  await Product.insertMany(
    items.map(([name, price, cat, photo], i) => ({
      name,
      description: `${name} - good quality and great value. Perfect for everyday use.`,
      price,
      images: photo === 'PASTE_LINK_HERE' ? [] : [photo],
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