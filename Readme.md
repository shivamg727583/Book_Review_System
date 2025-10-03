# Book Review Platform (MERN)

## Features
- User signup/login (JWT + bcrypt)
- Book CRUD (only creator can edit/delete)
- Reviews with ratings (1-5) and text
- Pagination (5 books per page)
- Average rating calculation (cached in Book model)
- Protected API routes

## Tech Stack
- **Backend:** Node.js, Express, MongoDB (Atlas), Mongoose
- **Frontend:** React, React Router, Context API, Axios
- **Authentication:** JWT, bcrypt

## Setup Instructions

### Backend Setup
1. Navigate to backend folder  
   ```bash
   cd backend
   ```
2. Copy environment file and configure variables  
   ```bash
   cp .env.example .env
   ```
   Add your **MONGO_URI** ,**PORT** , **JWT_EXPIRES_IN** and **JWT_SECRET** in `.env`.
3. Install dependencies  
   ```bash
   npm install
   ```
4. Run the backend server  
   ```bash
   npm run dev   # with nodemon
   # or
   node server.js
   ```

### Frontend Setup
1. Navigate to frontend folder  
   ```bash
   cd frontend
   ```
2. Install dependencies  
   ```bash
   npm install
   ```
3. Configure environment variables (optional)  
   Update `.env` with:  
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```
4. Run the frontend  
   ```bash
   npm run dev
   ```

## API Endpoints (Summary)
- **Auth**
  - `POST /api/auth/signup` → Register user
  - `POST /api/auth/login` → Login user

- **Books**
  - `GET /api/books?page=1` → Get paginated books
  - `POST /api/books` → Create book *(protected)*
  - `GET /api/books/:id` → Get book details
  - `PUT /api/books/:id` → Update book *(protected, only owner)*
  - `DELETE /api/books/:id` → Delete book *(protected, only owner)*

- **Reviews**
  - `POST /api/reviews/:bookId` → Add/Update review *(protected)*
  - `DELETE /api/reviews/:id` → Delete review *(protected, only owner)*

- **User Routes**
  - `GET /api/users/:id/books` → Get books added by a user  
  - `GET /api/users/:id/reviews` → Get reviews submitted by a user  

## Screenshots
(./frontend/public/screenshots/home.png)
(./frontend/public/screenshots/book_details.png)
(./frontend/public/screenshots/profile.png)


## Notes
- For production, always use **HTTPS** and secure your **CORS policy**.
- Store environment variables securely and never commit `.env`.
- Possible enhancements: input validation, search/sort filters, better pagination controls, user profiles.
