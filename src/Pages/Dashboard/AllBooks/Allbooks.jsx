import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const Allbooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all books from backend
  const fetchBooks = async () => {
    try {
      const res = await axios.get("https://library-management-system-server-blush.vercel.app/allbooks");
      setBooks(res.data);
    } catch (error) {
      console.error("Error fetching books:", error);
      Swal.fire("Error", "Failed to load books", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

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
        await axios.delete(`https://library-management-system-server-blush.vercel.app/allbooks/${bookId}`);
        setBooks(books.filter((book) => book._id !== bookId));
        Swal.fire("Deleted!", "Book has been deleted.", "success");
      } catch (error) {
        console.error("Error deleting book:", error);
        Swal.fire("Error", "Failed to delete the book", "error");
      }
    }
  };

  if (loading) {
    return <p>Loading books...</p>;
  }

  if (books.length === 0) {
    return <p>No books found.</p>;
  }

  return (
    <div className="w-11/12 mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">All Books</h2>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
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
                    alt={book.bookName}
                    className="w-20 h-20 object-cover rounded"
                  />
                </td>
                <td>{book.bookName}</td>
                <td>{book.category}</td>
                <td>{book.description.slice(0, 60)}...</td>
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
    </div>
  );
};

export default Allbooks;

