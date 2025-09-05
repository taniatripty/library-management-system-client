

import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const Allbooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const booksPerPage = 5; // can adjust per page

  // Fetch books from backend with pagination
  const fetchBooks = async (page = 1) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3000/allbook?page=${page}&limit=${booksPerPage}`
      );
      setBooks(res.data.books);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.currentPage);
    } catch (error) {
      console.error("Error fetching books:", error);
      Swal.fire("Error", "Failed to load books", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks(currentPage);
  }, [currentPage]);

  // Handle delete book
  const handleDelete = async (bookId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this book?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:3000/allbooks/${bookId}`);
        Swal.fire("Deleted!", "Book has been deleted.", "success");
        fetchBooks(currentPage); // refresh current page
      } catch (error) {
        console.error("Error deleting book:", error);
        Swal.fire("Error", "Failed to delete the book", "error");
      }
    }
  };

  if (loading) return <p className="text-center mt-6">Loading books...</p>;

  if (books.length === 0) return <p className="text-center mt-6">No books found.</p>;

  // Pagination handlers
  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="w-11/12 mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">All Books</h2>
      <div className="overflow-x-auto">
        <table className="table overflow-hidden w-full">
          <thead>
            <tr className="text-gray-500">
              <th>Cover</th>
              <th>Title</th>
              <th>Category</th>
              <th>Description</th>
              <th>Author</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td>
                  <img
                    src={book.photo}
                    alt={book.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                </td>
                <td>{book.name}</td>
                <td>{book.category}</td>
                <td>{book.description?.slice(0, 60)}...</td>
                <td>{book.author || "Unknown"}</td>
                <td>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                  {/* Add more buttons like Edit if needed */}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center mt-4 space-x-2">
        <button
          onClick={() => goToPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="btn btn-sm"
        >
          Prev
        </button>

        {[...Array(totalPages).keys()].map((num) => (
          <button
            key={num + 1}
            onClick={() => goToPage(num + 1)}
            className={`btn btn-sm ${
              currentPage === num + 1 ? "btn-primary" : "btn-ghost"
            }`}
          >
            {num + 1}
          </button>
        ))}

        <button
          onClick={() => goToPage(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="btn btn-sm"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Allbooks;
