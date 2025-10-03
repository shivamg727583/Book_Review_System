
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function AddBook() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    description: "",
    genre: "",
    year: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/books", {
        title: form.title,
        author: form.author,
        description: form.description,
        genre: form.genre,
        year: Number(form.year),
      });
      alert("Book added successfully!");
      navigate("/"); 
    } catch (err) {
      alert(err.response?.data?.message || "Failed to add book");
    }
    setLoading(false);
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white dark:bg-gray-800 p-8 shadow-lg rounded-2xl w-full max-w-lg space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-indigo-600">Add New Book</h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-3 focus:ring focus:ring-indigo-200"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={form.author}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-3 focus:ring focus:ring-indigo-200"
        />

        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={form.genre}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-3 focus:ring focus:ring-indigo-200"
        />

        <input
          type="number"
          name="year"
          placeholder="Published Year"
          value={form.year}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-3 focus:ring focus:ring-indigo-200"
        />

        <textarea
          name="description"
          placeholder="Description"
          rows="4"
          value={form.description}
          onChange={handleChange}
          required
          className="w-full border rounded-lg p-3 focus:ring focus:ring-indigo-200"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          {loading ? "Adding..." : "Add Book"}
        </button>
      </form>
    </div>
  );
}
