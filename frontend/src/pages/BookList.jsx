import React, { useEffect, useState } from "react";
import API from "../api/api";
import Loader from "../components/Loading";
import BookCard from "../components/BookCard";
import Pagination from "../components/pagination/Pagination";

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    API.get(`/books?page=${page}`).then((res) => {
      setBooks(res.data.data);
      setPages(res.data.pages);
      setLoading(false);
    });
  }, [page]);

  

  return (
    <div className="container mx-auto p-6 flex flex-col min-h-screen">
      
      <h2 className="text-3xl font-bold text-indigo-600 mb-6 text-center sm:text-left">
        All Books
      </h2>

      
      {loading ? (
        <Loader text="Books are loading..." />
      ) : (
        <div className="flex-grow">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {books.length > 0 ? (
              books.map((book) => <BookCard key={book._id} book={book} />)
            ) : (
              <p className="text-gray-500 text-center">No books found.</p>
            )}
          </div>
        </div>
      )}

      <Pagination page={page} pages={pages} setPage={setPage} />
    </div>
  );
}
