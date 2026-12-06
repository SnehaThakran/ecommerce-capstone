# ShopEasy - Full-Stack E-Commerce Platform

Capstone project (Project 3: E-Commerce Platform) for Full-Stack Web Development.

**Live site:** YOUR-LIVE-LINK


## Features

**Customer**
- Register, login, logout, JWT authentication, password hashing (bcrypt)
- Product catalogue with search, category filter, price filter, sorting, pagination
- Product details with variants and stock status
- Cart (stored in database), wishlist, saved addresses
- Checkout with address selection and server-side price calculation
- Mock payment (test mode, no card data collected)
- Order history, order tracking, cancel order
- Profile, change password

**Admin**
- Dashboard (total orders, revenue, low stock, orders by status)
- Product management (add, edit, delete with confirmation)
- Category management
- Order management (update status)

## Tech stack
React (Vite), Tailwind CSS, React Router, Axios | Node.js, Express | MongoDB Atlas, Mongoose | JWT, bcryptjs, express-validator, helmet, cors

## Folder structure
```
client/  - components, pages, context, services
server/  - config, controllers, middleware, models, routes, utils
```

## Setup (local)

1. Clone the repo and install:
```bash
cd server && npm install
cd ../client && npm install
```
2. Create `server/.env`:
```
PORT=5001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```
3. Create `client/.env`:
```
VITE_API_URL=http://localhost:5001/api
```
4. Seed demo data and run:
```bash
cd server && node seed.js && npm run dev
cd client && npm run dev
```
Open http://localhost:5173

## Demo credentials
| Role | Email | Password |
|---|---|---|
| Admin | admin@shop.com | Admin@123 |
| Customer | customer@shop.com | Customer@123 |

## Database models
| Model | Main fields |
|---|---|
| User | name, email (unique), password (hashed), role (customer/admin), addresses[] |
| Category | name, slug |
| Product | name, description, price, images[], category (ref), stock, variants[], status |
| Cart | user (ref, unique), items[{product, quantity, variant}] |
| Wishlist | user (ref, unique), products[] |
| Order | user, addressSnapshot, itemsSnapshot[], totals, paymentStatus, orderStatus |

Relationships: User 1-1 Cart, User 1-N Orders, Category 1-N Products. Orders store a snapshot of address and items so past orders do not change when prices change.

## API endpoints
| Area | Endpoint | Access |
|---|---|---|
| Auth | POST /api/auth/register, POST /api/auth/login | Public |
| Auth | GET /api/auth/me, PUT /api/auth/profile, PUT /api/auth/password | Logged in |
| Products | GET /api/products (keyword, category, minPrice, maxPrice, sort, inStock, page, limit), GET /api/products/:id | Public |
| Products | POST /api/products, PUT /api/products/:id, DELETE /api/products/:id, GET /api/products/admin/all | Admin |
| Categories | GET /api/categories | Public |
| Categories | POST, PUT /:id, DELETE /:id on /api/categories | Admin |
| Cart | GET, POST /api/cart, PUT /api/cart/:itemId, DELETE /api/cart/:itemId | Customer |
| Wishlist | GET /api/wishlist, POST /api/wishlist/:productId, DELETE /api/wishlist/:productId | Customer |
| Addresses | GET, POST /api/addresses, PUT /api/addresses/:id, DELETE /api/addresses/:id | Customer |
| Orders | POST /api/orders, GET /api/orders/my, GET /api/orders/:id, PUT /api/orders/:id/cancel | Customer (own orders) |
| Payment | POST /api/payments/mock | Customer |
| Admin | GET /api/admin/orders, PUT /api/admin/orders/:id/status, GET /api/admin/stats | Admin |

## Security
- Passwords hashed with bcrypt; secrets in environment variables (never committed)
- JWT authentication; role checks enforced on backend routes
- Registration always creates a customer; role is never taken from the request
- Prices and totals are calculated on the server
- Input validation on frontend and backend; helmet and CORS restricted to the client URL

## Credits
React, Tailwind CSS, Express, Mongoose and other open-source libraries. Product photos from Unsplash / Pexels. Fonts: Inter and Fraunces (Google Fonts).