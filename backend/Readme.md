
# 📚 Book Review System - Backend

This is the **backend service** for the Book Review System.  
It provides APIs for authentication, managing books, reviews, and user profiles.  
Built with **Node.js, Express, and MongoDB**.

---

## 🚀 Tech Stack

- **Node.js + Express** → REST API framework
- **MongoDB + Mongoose** → Database and ODM
- **JWT (JSON Web Tokens)** → Authentication
- **bcrypt** → Password hashing
- **dotenv** → Environment variables
- **Nodemon** → Development auto-restart

---

## 📂 Project Structure

```
backend/
│── controllers/       # Route controllers (business logic)
│── models/            # Mongoose schemas & models
│── routes/            # API route definitions
│── middleware/        # Authentication & error handling
│── config/            # DB connection, environment configs
│── server.js          # Entry point
│── .env.example       # Example env variables
│── package.json
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/book-review-system.git
cd book-review-system/backend
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Configure Environment Variables
Create a `.env` file in `backend/` and add:

```env
PORT=5000
MONGO_URI=mongodb+srv://your_mongo_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1h
```

### 4️⃣ Run the Server
Development (with nodemon):
```bash
npm run dev
```

Production:
```bash
npm start
```

The backend will run at:  
👉 `http://localhost:5000`

---

## 📡 API Endpoints

### 🔐 Auth Routes
- `POST /api/auth/register` → Register a new user  
- `POST /api/auth/login` → Login and get JWT token  

### 👤 User Routes
- `GET /api/users/:id` → Get user profile  
- `GET /api/users/:id/books` → Get books added by a user  
- `GET /api/users/:id/reviews` → Get reviews submitted by a user  

### 📚 Book Routes
- `GET /api/books` → Get all books  
- `POST /api/books` → Add a new book (auth required)  
- `GET /api/books/:id` → Get book details  
- `PUT /api/books/:id` → Update a book (auth required)  
- `DELETE /api/books/:id` → Delete a book (auth required)  

### ✍️ Review Routes
- `POST /api/reviews` → Add a review to a book  
- `PUT /api/reviews/:id` → Edit review  
- `DELETE /api/reviews/:id` → Delete review  

---

## 🛠️ Development Tips

- Use **Postman / Thunder Client** to test APIs
- Ensure **MongoDB** is running locally or provide a valid cloud URI
- Use **bcrypt** to hash passwords before saving
- Protect private routes with **JWT middleware**


---

## 👨‍💻 Author

Developed by **Shivam Gupta** 🚀  
MERN Stack Developer | Passionate about scalable web apps

---

## 📜 License

This project is licensed under the **MIT License**.
