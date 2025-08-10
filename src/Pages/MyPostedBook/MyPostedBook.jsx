import axios from "axios";
import { useContext, useEffect, useState } from "react";

import { Link } from "react-router";
import Swal from "sweetalert2";
import { Authcontex } from "../Contex/Authcontex";

const MyPostedBook = () => {
  const { user } = useContext(Authcontex);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch user's posted books
  useEffect(() => {
    if (!user?.email) return; // safety check

    setLoading(true);
    axios
      .get(
        `https://library-management-system-server-blush.vercel.app/allbooks?email=${user.email}`
      )
      .then((res) => {
        setBooks(res.data);
      })
      .catch((error) => {
        console.error("Error fetching your books:", error);
      })
      .finally(() => setLoading(false));
  }, [user]);

  // Delete book handler
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this book?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(
            `https://library-management-system-server-blush.vercel.app/allbooks/${id}`
          )
          .then(() => {
            setBooks((prev) => prev.filter((book) => book._id !== id));
            Swal.fire("Deleted!", "Your book has been deleted.", "success");
          })
          .catch(() => {
            Swal.fire("Error!", "Failed to delete the book.", "error");
          });
      }
    });
  };

  if (loading)
    return <p className="text-center mt-10">Loading your books...</p>;

  return (
    <section className="max-w-7xl pt-16 mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6 text-center">My Posted Books</h2>
      {books.length === 0 ? (
        <p className="text-center text-gray-500">
          You haven't posted any books yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {books.map((book) => (
            <div
              key={book._id}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
            >
              <img
                src={book.photo}
                alt={book.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-1">{book.name}</h3>
                <p className="text-gray-700 mb-1">Author: {book.author}</p>
                <p className="text-gray-600 mb-3">Category: {book.category}</p>
                <p className="text-gray-600 mb-3">Quantity: {book.quantity}</p>
                <p className="text-gray-600 flex-grow">{book.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <Link to={`/updatedata/${book._id}`}>
                    <button className="btn btn-primary">update</button>
                  </Link>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default MyPostedBook;
