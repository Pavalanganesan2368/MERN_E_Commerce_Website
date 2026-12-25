# 🛒 MERN E-Commerce Website

A full-stack E-Commerce Web Application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js), with Stripe payment gateway integration and modern frontend technologies.

## 🚀 Project Overview

This project is a web-based E-Commerce platform designed to provide an online shopping experience. It follows a client-server architecture, where the React frontend communicates with the Express.js backend to handle application data and business logic.

The application uses MongoDB for data persistence and Stripe for online payment integration.

## 🛠️ Technology Stack

### Frontend
- React.js 19 – User Interface Development
- Vite – Frontend Development and Build Tool
- Tailwind CSS 4 – Styling
- DaisyUI – UI Components
- Zustand – State Management
- React Router DOM – Client-side Routing
- Axios – HTTP Requests
- Framer Motion – Animations
- Lucide React – Icons
- Recharts – Data Visualization
- React Hot Toast – Notifications

### Backend
- Node.js – JavaScript Runtime
- Express.js 5 – Backend Framework
- MongoDB – NoSQL Database
- Mongoose – MongoDB Object Modeling
- JWT – Authentication
- Bcrypt – Password Hashing
- Cookie Parser – Cookie Management
- ioredis – Redis Integration
- Cloudinary – Cloud Image Management
- UUID – Unique ID Generation
- Dotenv – Environment Variables

### 💳 Payment Gateway
- Stripe API
- Stripe.js (@stripe/stripe-js)
- Stripe Node.js SDK

Stripe is included for online payment processing. The actual checkout and payment verification flow should be configured using Stripe API credentials.

## 🏗️ Project Structure

```text
MERN_E_Commerce_Website/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── package.json
│   └── server.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Pavalanganesan2368/MERN_E_Commerce_Website.git

cd MERN_E_Commerce_Website
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../backend
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend directory and configure the credentials required by your application.

Example configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=your_stripe_secret_key

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

REDIS_URL=your_redis_connection_string
```

Use the exact environment variable names expected by your source code. Never commit real API keys or secrets to GitHub.

### 5. Run the Backend

```bash
cd backend
npm run dev
```

### 6. Run the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

## 💳 Stripe Payment Integration

This project includes Stripe's frontend and backend SDK dependencies to support online payment integration.

To enable payments:
1. Create a Stripe account.
2. Obtain the required API credentials.
3. Configure the frontend publishable key and backend secret key.
4. Implement and test the checkout and payment confirmation flow.

## 👨‍💻 Developer

**Pavalan Ganesan**

Final-Year Computer Science and Engineering Student

**GitHub:** [Pavalanganesan2368](https://github.com/Pavalanganesan2368)

---

⭐ If you find this project interesting, feel free to explore the repository!
