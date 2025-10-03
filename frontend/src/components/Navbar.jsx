import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import ThemeToggle from "./ThemeToggle";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const NavLinks = () => (
    <>
      {user ? (
        <>
          <Link
            to="/profile"
            className="block px-3 py-2 text-gray-600 dark:text-white hover:text-indigo-600"
            onClick={() => setMenuOpen(false)}
          >
            Hi, {user.name}
          </Link>
          <Link
            to="/add-book"
            className="block px-3 py-2 bg-indigo-500 text-white dark:text-white rounded-lg hover:bg-indigo-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            Add Book
          </Link>
          <button
            onClick={() => {
              logout();
              setMenuOpen(false);
            }}
            className="block px-3 py-2 border rounded-lg  text-gray-600 dark:text-white hover:bg-red-500 hover:text-white hover:cursor-pointer transition-all"
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <Link
            to="/login"
            className="block px-3 py-2 text-gray-600 dark:text-white hover:text-indigo-600"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="block px-3 py-2 bg-indigo-500 text-white  rounded-lg hover:bg-indigo-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            Sign Up
          </Link>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-white p-4 dark:bg-gray-800 dark:text-white shadow sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center py-3 px-4">
        <Link to="/" className="text-xl font-bold text-indigo-600 flex items-center gap-2">
        <div className="w-[20px] h-">
          <img src="./logo_bg.png" alt="" className="w-full h-full object-cover" />
        </div>
         <h1 className="text-lg md:text-2xl">BookReview</h1>
        </Link>

        <div className="hidden sm:flex gap-4 items-center">
          <NavLinks />
          <ThemeToggle />
        </div>

        <div className="sm:hidden flex items-center">
          <ThemeToggle />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-3 text-gray-600 dark:text-white hover:text-indigo-600 hover:cursor-pointer focus:outline-none"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="sm:hidden bg-white dark:bg-gray-800 shadow-md px-4 pb-4 space-y-2">
          <NavLinks />
        </div>
      )}
    </nav>
  );
}
