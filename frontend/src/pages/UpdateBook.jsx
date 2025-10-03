import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function UpdateBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    description: ""
  });

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await API.get(`/books/${id}`);
        const book = res.data.book;
        setForm({
          title: book.title,
          author: book.author,
          genre: book.genre,
          year: book.year,
          description: book.description
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchBook();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/books/${id}`, form);
      alert("Book updated!");
      navigate("/profile");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow-lg rounded-2xl w-full max-w-lg space-y-4">
        <h2 className="text-2xl font-bold text-center text-indigo-600">Update Book</h2>
        <input type="text" name="title" value={form.title} onChange={handleChange} className="w-full border rounded p-3" required placeholder="Title"/>
        <input type="text" name="author" value={form.author} onChange={handleChange} className="w-full border rounded p-3" required placeholder="Author"/>
        <input type="text" name="genre" value={form.genre} onChange={handleChange} className="w-full border rounded p-3" required placeholder="Genre"/>
        <input type="number" name="year" value={form.year} onChange={handleChange} className="w-full border rounded p-3" required placeholder="Published Year"/>
        <textarea name="description" value={form.description} onChange={handleChange} className="w-full border rounded p-3" rows="4" placeholder="Description" required/>
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition">Update Book</button>
      </form>
    </div>
  );
}
