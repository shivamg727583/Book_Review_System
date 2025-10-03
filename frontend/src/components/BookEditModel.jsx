import React, { useState, useEffect } from "react";
import API from "../api/api";

export default function BookEditModal({ book, onClose, onUpdated }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    description: "",
  });

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title,
        author: book.author,
        genre: book.genre,
        year: book.year,
        description: book.description,
      });
    }
  }, [book]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/books/${book._id}`, form);
      onUpdated(); 
      onClose();   
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="fixed top-0 inset-0 bg-gray-100 dark:bg-gray-800 bg-opacity-50 flex justify-center items-center z-10">
      <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-700 p-6 rounded-xl w-full max-w-md space-y-4 shadow-lg">
        <h2 className="text-xl font-bold text-indigo-600">Edit Book</h2>
        <input type="text" name="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border rounded p-2" placeholder="Title" required />
        <input type="text" name="author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full border rounded p-2" placeholder="Author" required />
        <input type="text" name="genre" value={form.genre} onChange={(e) => setForm({ ...form, genre: e.target.value })} className="w-full border rounded p-2" placeholder="Genre" required />
        <input type="number" name="year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="w-full border rounded p-2" placeholder="Published Year" required />
        <textarea name="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border rounded p-2" placeholder="Description" rows={4} required />
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-500 text-white hover:cursor-pointer rounded">Cancel</button>
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 hover:cursor-pointer">Save</button>
        </div>
      </form>
    </div>
  );
}
