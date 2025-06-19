import axios from "axios";
import { use, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Swal from "sweetalert2";
import { Authcontex } from "../../Pages/Contex/Authcontex";
import "./Categories.css";

const BookDetails = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const data = useLoaderData();
  const { id } = useParams();
  const { user } = use(Authcontex);
  console.log(id);
  console.log(data);
  const handleBorrow = (e) => {
    e.preventDefault();
    const form = e.target;
    const formdata = new FormData(form);
    const borrowdata = Object.fromEntries(formdata.entries());
    console.log(borrowdata);
    // axios
    //   .post(
    //     "https://library-management-system-server-blush.vercel.app/borrowbooks",
    //     borrowdata
    //   )
    //   .then((res) => {
    //     console.log(res.data);
    //     if (res.data.insertedId) {
    //       e.target.reset("");
    //       Swal.fire({
    //         position: "top-end",
    //         icon: "success",
    //         title: "book is added",
    //         showConfirmButton: false,
    //         timer: 1500,
    //       });
    //     }
    //   })
    //   .catch((error) => {
    //     console.log(error);
    //   });
    axios
  .post(
    "https://library-management-system-server-blush.vercel.app/borrowbooks",
    borrowdata
  )
  .then((res) => {
    console.log(res.data);
    if (res.data.insertedId) {
      e.target.reset("");
      Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Book has been borrowed successfully!",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  })
  .catch((error) => {
    console.log(error);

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
    <div className="flex justify-center items-center mt-4 mb-3">
      <div className="animated-border-card text-gray-700 bg-base-100 lg:w-96 shadow-sm">
        <figure>
          <img src={data.photo} alt="Shoes" />
        </figure>
        <div className="animated-border-card-body">
          <h2 className="animated-border-card-title">
            {data.name}
            <div className="badge badge-secondary">{data.author}</div>
          </h2>
          <p className="text-sm font-semibold">category: {data.category}</p>
          <p>Quantity:{data.quantity}</p>
          <p className="text-gray-600">{data.description}</p>
          <p className="text-gray-600">bookContent: {data.bookContent}</p>
          <div className="animated-border-card-actions justify-end">
            <button
              disabled={data.quantity == 0}
              onClick={() => setModalOpen(true)}
              className="btn btn-primary"
            >
              {}
              {data.quantity === 0 ? "Unavailable" : "Borrow"}
            </button>
          </div>
          {modalOpen && (
            <div className="fixed inset-0  bg-opacity-50  z-50 flex justify-center items-center">
              <div className="bg-white p-6 rounded shadow-lg w-96">
                <h3 className="text-lg font-bold mb-2">Borrow Book</h3>
                <form onSubmit={handleBorrow}>
                  <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <label className="label">Username</label>
                    <input
                      type="text"
                      name="userName"
                      defaultValue={user.displayName}
                      className="input"
                    />

                    <label className="label">Email</label>
                    <input
                      type="email"
                      defaultValue={user.email}
                      name="useremail"
                      className="input"
                    />
                    <label className="label">Return Date</label>
                    <input
                      type="date"
                      required
                      name="returnDate"
                      className="input"
                    />
                    <input type="hidden" name="bookId" value={data._id} />

                    <button className="btn btn-neutral mt-4">submit</button>
                  </fieldset>
                </form>
                <button
                  onClick={() => setModalOpen(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
