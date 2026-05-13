# 🛍 ShopStack — Full Stack E-Commerce Platform

A production-ready e-commerce web application built with **Django REST Framework** (backend) and **React + TypeScript** (frontend), featuring JWT authentication, cart management, order processing, and Docker deployment.

![Tech Stack](https://img.shields.io/badge/Django-4.2-green) ![React](https://img.shields.io/badge/React-18-blue) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue) ![Docker](https://img.shields.io/badge/Docker-ready-blue)

---

## 🚀 Features

- **User Authentication** — JWT-based register/login with token refresh
- **Product Catalog** — Browse, search, and filter by category and price
- **Shopping Cart** — Add/remove items, real-time total calculation
- **Order Management** — Checkout, order history with status tracking
- **REST API** — Fully documented endpoints with pagination
- **Docker Ready** — One-command setup with Docker Compose
- **Responsive UI** — Works on mobile and desktop

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios, CSS3 |
| Backend | Python, Django 4.2, Django REST Framework |
| Auth | JWT (SimpleJWT) |
| Database | PostgreSQL 15 |
| DevOps | Docker, Docker Compose, Gunicorn |

---

## ⚡ Quick Start

### Option 1: Docker (Recommended)

```bash
git clone https://github.com/YOUR_USERNAME/shopstack.git
cd shopstack
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api
- Admin: http://localhost:8000/admin

### Option 2: Local Setup

**Backend**
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py loaddata fixtures/sample_data.json
python manage.py createsuperuser
python manage.py runserver
```

**Frontend**
```bash
cd frontend
npm install
npm start
```

---

## 📡 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/auth/register/` | Register new user | No |
| POST | `/api/auth/login/` | Login, get JWT tokens | No |
| GET | `/api/products/` | List products (filter/search) | No |
| GET | `/api/products/:id/` | Product detail | No |
| GET | `/api/categories/` | List categories | No |
| GET | `/api/cart/` | View cart | Yes |
| POST | `/api/cart/add_item/` | Add item to cart | Yes |
| DELETE | `/api/cart/remove_item/` | Remove item from cart | Yes |
| POST | `/api/cart/checkout/` | Place order | Yes |
| GET | `/api/orders/` | Order history | Yes |

### Query Parameters for Products
```
GET /api/products/?search=headphones&category=1&min_price=50&max_price=200
```

---

## 🗂 Project Structure

```
shopstack/
├── backend/
│   ├── models.py          # Product, Order, Cart models
│   ├── serializers.py     # DRF serializers
│   ├── views.py           # ViewSets and API logic
│   ├── urls.py            # URL routing
│   ├── settings.py        # Django configuration
│   ├── fixtures/          # Sample data
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/         # Products, Cart, Orders, Auth
│   │   ├── context/       # Auth & Cart React context
│   │   ├── services/      # Axios API service
│   │   ├── App.js
│   │   └── App.css
│   ├── package.json
│   └── Dockerfile
└── docker-compose.yml
```

---

## 🔒 Environment Variables

Create a `.env` file in `/backend`:

```env
SECRET_KEY=your-secret-key
DEBUG=False
DB_NAME=ecommerce_db
DB_USER=postgres
DB_PASSWORD=yourpassword
DB_HOST=localhost
DB_PORT=5432
```

---

## 👤 Author

**Sarvesh Patil**  
Full Stack Developer | Python · Django · React · TypeScript · AWS  
📧 sarvesh8388@gmail.com  
🔗 [linkedin.com/in/sarveshpatil838](https://linkedin.com/in/sarveshpatil838)
