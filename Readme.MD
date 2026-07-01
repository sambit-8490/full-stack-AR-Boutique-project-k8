# AR Boutique

A full-stack MERN e-commerce platform with **3D virtual try-on** for fashion items — dresses, jewelry, glasses, and apparel — powered by Three.js / React Three Fiber. Includes a complete shopping flow (cart, checkout, Stripe payments), user authentication, and an admin dashboard for managing products, orders, and users.

---

## ✨ Features

- **Virtual Try-On** — render 3D models (`.glb`) of dresses, necklaces, earrings, sunglasses, and sweaters in real time
- **Full E-Commerce Flow** — browse collections, add to cart, shipping, payment, and order placement
- **Stripe Integration** — secure checkout via Stripe Checkout Sessions
- **Authentication** — JWT-based login/register with protected routes
- **Admin Dashboard** — manage products, orders, and users; track stock levels
- **Order Management** — order history, payment status, delivery status
- **Responsive UI** — built with React, Tailwind CSS, and Framer Motion animations

---

## 🛠️ Tech Stack

**Frontend**
- React (Vite)
- Tailwind CSS
- Framer Motion
- Three.js / React Three Fiber (3D model rendering)
- Axios

**Backend**
- Node.js / Express
- MongoDB with Mongoose
- JWT authentication (`jsonwebtoken`, `bcryptjs`)
- Stripe API
- express-async-handler

**Infrastructure**
- Docker (containerized client & server)
- MongoDB (containerized or Atlas)

---

## 📁 Project Structure

```
├── client/                     # React frontend
│   ├── public/models/          # .glb 3D models (dresses, jewelry, glasses, etc.)
│   ├── src/
│   │   ├── components/3d/      # Three.js model components
│   │   ├── components/         # Shared UI components (Header, ProductCard)
│   │   ├── context/            # AuthContext, CartContext
│   │   ├── pages/               # Route-level pages
│   │   └── utils/api.js        # Axios instance
│   └── Dockerfile
│
└── server/                     # Express backend
    ├── config/db.js            # MongoDB connection
    ├── controllers/            # Route handlers (products, orders, users)
    ├── data/                   # Seed data (products.js, users.js)
    ├── middleware/             # Auth + error handling
    ├── models/                 # Mongoose schemas
    ├── routes/                 # Express routers
    ├── seeder.js                # DB seeding script
    └── index.js                 # App entry point
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (local instance, Docker container, or MongoDB Atlas)
- Stripe account (test mode keys are fine for development)
- Docker & Docker Compose (optional, for containerized setup)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd ar-boutique
```

### 2. Environment Variables

Create a `.env` file inside `server/`:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://mongo:27017/ar-boutique
JWT_SECRET=your_jwt_secret_here
STRIPE_SECRET_KEY=sk_test_your_stripe_key
CLIENT_URL=http://localhost:5173
```

If you're running the client separately, create a `.env` in `client/` (optional, for switching between local/deployed backend):

```env
VITE_API_URL=http://localhost:5000
```

### 3. Install dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 4. Seed the database (creates an admin user + sample products)

```bash

docker exec -it server node seeder.js
```

This creates:
- **Admin login:** `admin@example.com` / `123456`
- Sample products across categories (Dresses, Outerwear, Accessories, etc.)

To wipe all seeded data:

```bash
node seeder.js -d
```

### 5. Run the app

**Without Docker:**

```bash
# Terminal 1 — backend
cd server
npm start

# Terminal 2 — frontend
cd client
npm run dev
```

**With Docker:**

```bash
docker-compose up --build
```

The app should now be running at:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`

---

## 🔑 Admin Access

After seeding, log in with:

| Email | Password |
|---|---|
| `admin@example.com` | `123456` |

Admin users can access `/admin` to manage products, view all orders, and manage user accounts.

> ⚠️ Change the default admin password immediately in any production deployment.

---

## 💳 Payments

Checkout uses **Stripe Checkout Sessions**. On successful payment, Stripe redirects back to the order page with `?success=true`, which triggers the order to be marked paid and reduces stock for each purchased item automatically.

For local testing, use Stripe's test card:

```
Card number: 4242 4242 4242 4242
Expiry: any future date
CVC: any 3 digits
```

---

## 🧵 3D Models

Model files live in `client/public/models/` as `.glb` assets and are rendered via dedicated components in `client/src/components/3d/`:

| Model | Component |
|---|---|
| Dresses | `DressModel.jsx`, `ImageDressModel.jsx` |
| Necklaces | `NecklaceModel.jsx`, `ChainModel.jsx` |
| Earrings | `EarringsModel.jsx` |
| Sunglasses | `GlassesModel.jsx` |
| Sweaters/Tops | `ShirtModel.jsx` |

To add a new try-on item, drop a `.glb` file into `public/models/` and create a matching component following the existing pattern.

---

## 📡 API Overview

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/users` | Public | Register user |
| POST | `/api/users/login` | Public | Authenticate & get token |
| GET/PUT | `/api/users/profile` | Private | Get/update own profile |
| GET | `/api/users` | Admin | List all users |
| GET/PUT/DELETE | `/api/users/:id` | Admin | Manage a specific user |
| GET | `/api/products` | Public | List products |
| POST | `/api/orders` | Private | Create new order |
| GET | `/api/orders/myorders` | Private | Get logged-in user's orders |
| GET | `/api/orders/:id` | Private | Get order details |
| PUT | `/api/orders/:id/pay` | Private | Mark order as paid, reduce stock |
| PUT | `/api/orders/:id/deliver` | Admin | Mark order as delivered |
| GET | `/api/orders` | Admin | List all orders |
| POST | `/api/orders/:id/create-checkout-session` | Private | Create Stripe checkout session |

---

## 🐳 Docker Notes

- CORS is configured in `server/index.js` to allow requests from both the deployed frontend and local dev origins.
- Run `docker ps` to find container names, and `docker exec -it <container> sh` to open a shell inside a running container (useful for running the seeder inside Docker).

---

## 📄 License

This project is provided as-is for development and demonstration purposes.
