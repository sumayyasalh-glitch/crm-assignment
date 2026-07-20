# CRM Backend

Backend API for the MERN CRM Application

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Update the `.env` file with your MongoDB connection string and JWT secret:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/crm-app
JWT_SECRET=your_jwt_secret_key_change_in_production
NODE_ENV=development
```

### 3. Run the Server
Development mode with nodemon:
```bash
npm run dev
```

Production mode:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires token)

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create a new customer
- `GET /api/customers/:id` - Get a customer by ID
- `PUT /api/customers/:id` - Update a customer
- `DELETE /api/customers/:id` - Delete a customer

## Folder Structure
```
crm-backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── customerController.js
├── middleware/
│   ├── auth.js
│   └── validation.js
├── models/
│   ├── User.js
│   └── Customer.js
├── routes/
│   ├── authRoutes.js
│   └── customerRoutes.js
├── .env
├── server.js
└── package.json
```

## Technologies Used
- Express.js - Web framework
- MongoDB - Database
- Mongoose - MongoDB ORM
- JWT - Authentication
- bcryptjs - Password hashing
