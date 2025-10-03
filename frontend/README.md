# 📚 Book Review System - Frontend

This is the **frontend** of the Book Review System, built with **React.js + TailwindCSS**.  
It allows users to manage their books, write/edit/delete reviews, and view other users' contributions with a clean UI.

---

## 🚀 Features

- 🔐 **Authentication**
  - Login / Signup using AuthContext
  - User-specific data fetching

- 📖 **Books**
  - Add, edit, and delete your own books
  - Responsive `BookCard` UI with edit/delete options
  - Gradient card styling with Tailwind

- ✍️ **Reviews**
  - Write reviews for books
  - Edit and delete reviews
  - Star rating system with custom `RatingStars` component
  - User profile shows all submitted reviews

- 👤 **Profile**
  - View your books and reviews
  - Edit/delete from profile page
  - Fully responsive layout

- 🎨 **UI**
  - TailwindCSS 4 + Lucide Icons
  - Dark mode support
  - Fully responsive (mobile → desktop)

---

## 🛠️ Tech Stack

- **Frontend Framework:** [React.js](https://react.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **State Management:** React Context API
- **API Calls:** Axios (via custom `API.js` file)
- **Authentication:** AuthContext

---

## 📂 Folder Structure

```
frontend/
│── public/
│── src/
│   ├── api/              # Axios API configuration
│   ├── components/       # Reusable components (BookCard, RatingStars, Loader, etc.)
│   ├── context/          # AuthContext
│   ├── pages/
│   │   ├── Profile/      # Profile page + Review components
│   │   ├── BookDetails/  # Book details + ReviewList
│   │   ├── login-register/         # Login / Signup
│   └── App.jsx           # App routes
│── package.json
│── tailwind.config.js
│── README.md
```

---

## ⚡ Installation & Setup

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/book-review-frontend.git
   cd book-review-frontend
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Start development server
   ```bash
   npm run dev
   ```

4. Build for production
   ```bash
   npm run build
   ```

---

## 🔗 API Integration

This frontend connects to the backend via REST APIs.  
Set the backend URL inside `src/api/api.js`:

```js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", 
});

export default API;
```

---

## 📸 Screenshots

(./screenshots/home.png)
(./screenshots/book_details.png)
(./screenshots/profile.png)



---



---

## 📜 License

This project is licensed under the MIT License.

---

### 👨‍💻 Author
**Shivam Gupta**  
MERN Stack Developer | Final Year Engineering Student  
