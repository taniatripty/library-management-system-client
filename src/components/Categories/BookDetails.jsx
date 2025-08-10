// import React, { useState, useContext } from "react";
import axios from "axios";
import { useLoaderData, useParams } from "react-router";
import Swal from "sweetalert2";

import { use, useState } from "react";
import { Authcontex } from "../../Pages/Contex/Authcontex";

const BookDetails = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const data = useLoaderData();
  const { id } = useParams();
  const { user, loading } = use(Authcontex);

  // Show loading state while auth is loading
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  // Prompt user to log in if not authenticated
  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen px-4 text-center">
        <p className="text-lg text-red-600">Please log in first</p>
      </div>
    );
  }

  const handleBorrow = (e) => {
    e.preventDefault();
    const form = e.target;
    const borrowdata = Object.fromEntries(new FormData(form).entries());

    axios
      .post(
        "https://library-management-system-server-blush.vercel.app/borrowbooks",
        borrowdata
      )
      .then((res) => {
        if (res.data.insertedId) {
          form.reset();
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Book has been borrowed successfully!",
            showConfirmButton: false,
            timer: 1500,
          });
          setModalOpen(false);
        }
      })
      .catch((error) => {
        const message = error?.response?.data?.message;

        if (message === "You already borrowed this book") {
          Swal.fire({
            icon: "warning",
            title: "Already Borrowed",
            text: "You have already borrowed this book.",
          });
        } else if (message === "Book out of stock") {
          Swal.fire({
            icon: "error",
            title: "Out of Stock",
            text: "This book is currently not available.",
          });
        } else if (message === "Book not found") {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "Book does not exist in the system.",
          });
        } else {
          Swal.fire({
            icon: "error",
            title: "Something went wrong",
            text: "Please try again later.",
          });
        }
      });
  };

  return (
    <div className="flex justify-center items-center mt-8 mb-8 px-4">
      <div className="animated-border-card text-gray-700 bg-base-100 lg:w-96 shadow-sm rounded-xl overflow-hidden">
        <figure className="w-full h-80 overflow-hidden">
          <img
            src={data.photo}
            alt={data.name}
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
          />
        </figure>
        <div className="animated-border-card-body p-6 space-y-3">
          <h2 className="animated-border-card-title text-2xl font-bold flex justify-between items-center">
            {data.name}
            <div className="badge badge-secondary">{data.author}</div>
          </h2>
          <p className="text-sm font-semibold">Category: {data.category}</p>
          <p>Quantity: {data.quantity}</p>
          <p className="text-gray-600">{data.description}</p>
          <p className="text-gray-600 italic">
            Book Content: {data.bookContent || "No preview available."}
          </p>
          <div className="animated-border-card-actions  flex justify-end">
            <button
              disabled={data.quantity === 0}
              onClick={() => setModalOpen(true)}
              className={`btn ${
                data.quantity === 0
                  ? "btn-disabled cursor-not-allowed"
                  : "btn-primary"
              }`}
            >
              {data.quantity === 0 ? "Unavailable" : "Borrow"}
            </button>
          </div>
        </div>
      </div>

      {/* Borrow Modal */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50 px-4 py-12">
          <div className="bg-white text-gray-600 p-6 rounded-xl shadow-lg w-full max-w-md relative">
            <h3 className="text-xl font-bold mb-4 text-center">Borrow Book</h3>
            <form onSubmit={handleBorrow} className="space-y-4">
              <div>
                <label className="label">Username</label>
                <input
                  type="text"
                  name="userName"
                  defaultValue={user?.displayName || ""}
                  readOnly
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Email</label>
                <input
                  type="email"
                  name="useremail"
                  defaultValue={user?.email || ""}
                  readOnly
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Return Date</label>
                <input
                  type="date"
                  name="returnDate"
                  required
                  className="input input-bordered w-full"
                />
              </div>
              <input type="hidden" name="bookId" value={data._id} />
              <button className="btn btn-neutral w-full">Submit</button>
            </form>
            <button
              onClick={() => setModalOpen(false)}
              className="btn btn-ghost absolute top-2 right-2"
              aria-label="Close modal"
            >
              ✖
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetails;
