// import axios from "axios";
// import { useContext } from "react";
// import Swal from "sweetalert2";
// import { Authcontex } from "../../Pages/Contex/Authcontex"; // adjust path as needed

// const AddBooks = () => {
//   const { user } = useContext(Authcontex);

//   const handlesubmit = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const formdata = new FormData(form);
//     const booksdata = Object.fromEntries(formdata.entries());

//     // Add logged in user's email to the data
//     booksdata.email = user?.email || "";

//     axios
//       .post("http://localhost:3000/allbooks", booksdata)
//       .then((res) => {
//         if (res.data.insertedId) {
//           form.reset();
//           Swal.fire({
//             position: "top-end",
//             icon: "success",
//             title: "Book has been added!",
//             showConfirmButton: false,
//             timer: 1500,
//           });
//         }
//       })
//       .catch((error) => {
//         console.error(error);
//         Swal.fire({
//           icon: "error",
//           title: "Error",
//           text: "Failed to add book. Please try again later.",
//         });
//       });
//   };

//   return (
//     <div className="pt-16">
//       <h2 className="text-center text-2xl font-semibold text-gray-700 mb-4 mt-4">
//         Add Books
//       </h2>
//       <div className="flex  justify-center text-gray-700 w-full px-4">
//         <form onSubmit={handlesubmit} className="w-full max-w-4xl">
//           <fieldset className="bg-base-200 border-base-300 rounded-box border p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {/* Name */}
//             <div className="flex flex-col">
//               <label className="label">Name</label>
//               <input
//                 type="text"
//                 name="name"
//                 className="input w-full"
//                 placeholder="Title of the book"
//                 required
//               />
//             </div>

//             {/* Image URL */}
//             <div className="flex flex-col">
//               <label className="label">Image URL</label>
//               <input
//                 type="text"
//                 name="photo"
//                 className="input w-full"
//                 placeholder="Photo URL"
//                 required
//               />
//             </div>

//             {/* Author */}
//             <div className="flex flex-col">
//               <label className="label">Author</label>
//               <input
//                 type="text"
//                 name="author"
//                 className="input w-full"
//                 placeholder="Author Name"
//                 required
//               />
//             </div>

//             {/* Quantity */}
//             <div className="flex flex-col">
//               <label className="label">Quantity</label>
//               <input
//                 type="number"
//                 name="quantity"
//                 className="input w-full"
//                 placeholder="Quantity"
//                 min={1}
//                 required
//               />
//             </div>

//             {/* Description */}
//             <div className="flex flex-col">
//               <label className="label">Description</label>
//               <input
//                 type="text"
//                 name="description"
//                 className="input w-full"
//                 placeholder="Short description"
//                 required
//               />
//             </div>

//             {/* Category */}
//             <div className="flex flex-col">
//               <label className="label">Category</label>
//               <select
//                 defaultValue=""
//                 name="category"
//                 className="select w-full"
//                 required
//               >
//                 <option value="" disabled>
//                   Select book category
//                 </option>
//                 <option>Novel</option>
//                 <option>Thriller</option>
//                 <option>History</option>
//                 <option>Drama</option>
//                 <option>Sci-Fi</option>
//               </select>
//             </div>

//             {/* Rating */}
//             <div className="flex flex-col">
//               <label className="label">Rating</label>
//               <input
//                 type="text"
//                 name="rating"
//                 className="input w-full"
//                 placeholder="Rating (e.g. 4.5)"
//                 required
//               />
//             </div>

//             {/* Book Content */}
//             <div className="flex flex-col">
//               <label className="label">Book Content</label>
//               <input
//                 type="text"
//                 name="bookContent"
//                 className="input w-full"
//                 placeholder="Brief book content"
//                 required
//               />
//             </div>
//           </fieldset>

//           <input
//             type="submit"
//             className="btn w-full mb-3  mt-6"
//             value="Add Book"
//           />
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddBooks;

import axios from "axios";
import { useContext, useState } from "react";
import Swal from "sweetalert2";
import { Authcontex } from "../../Pages/Contex/Authcontex"; // adjust path as needed



const AddBooks = () => {
  const { user } = useContext(Authcontex);
  const [loading, setLoading] = useState(false);

  const handlesubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    const formdata = new FormData(form);
    const file = formdata.get("photo"); // the file input
    const bookData = Object.fromEntries(formdata.entries());
    delete bookData.photo; // we’ll replace with image URL

    // add logged in user's email
    bookData.email = user?.email || "";

    try {
      setLoading(true);

      // 1) Upload to imgbb
      const imgForm = new FormData();
      imgForm.append("image", file);

      const imgRes = await axios.post(
        `https://api.imgbb.com/1/upload?key=${ import.meta.env.VITE_IMAGE_API}`,
        imgForm
      );

      const imageUrl = imgRes.data.data.display_url;
      bookData.photo = imageUrl;

      // 2) Save to backend
      const res = await axios.post("http://localhost:3000/allbooks", bookData);

      if (res.data.insertedId) {
        form.reset();
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Book has been added!",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to add book. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-16">
      <h2 className="text-center text-2xl font-semibold text-gray-700 mb-4 mt-4">
        Add Books
      </h2>
      <div className="flex justify-center text-gray-700 w-full px-4">
        <form onSubmit={handlesubmit} className="w-full max-w-4xl">
          <fieldset className="bg-base-200 border-base-300 rounded-box border p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Name */}
            <div className="flex flex-col">
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input w-full"
                placeholder="Title of the book"
                required
              />
            </div>

            {/* Image Upload */}
            <div className="flex flex-col">
              <label className="label">Upload Image</label>
              <input
                type="file"
                name="photo"
                accept="image/*"
                className="file-input w-full"
                required
              />
            </div>

            {/* Author */}
            <div className="flex flex-col">
              <label className="label">Author</label>
              <input
                type="text"
                name="author"
                className="input w-full"
                placeholder="Author Name"
                required
              />
            </div>

            {/* Quantity */}
            <div className="flex flex-col">
              <label className="label">Quantity</label>
              <input
                type="number"
                name="quantity"
                className="input w-full"
                placeholder="Quantity"
                min={1}
                required
              />
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <label className="label">Description</label>
              <input
                type="text"
                name="description"
                className="input w-full"
                placeholder="Short description"
                required
              />
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label className="label">Category</label>
              <select
                defaultValue=""
                name="category"
                className="select w-full"
                required
              >
                <option value="" disabled>
                  Select book category
                </option>
                <option>Novel</option>
                <option>Thriller</option>
                <option>History</option>
                <option>Drama</option>
                <option>Sci-Fi</option>
              </select>
            </div>

            {/* Rating */}
            <div className="flex flex-col">
              <label className="label">Rating</label>
              <input
                type="text"
                name="rating"
                className="input w-full"
                placeholder="Rating (e.g. 4.5)"
                required
              />
            </div>

            {/* Book Content */}
            <div className="flex flex-col">
              <label className="label">Book Content</label>
              <input
                type="text"
                name="bookContent"
                className="input w-full"
                placeholder="Brief book content"
                required
              />
            </div>
          </fieldset>

          <input
            type="submit"
            disabled={loading}
            className="btn w-full mb-3 mt-6"
            value={loading ? "Uploading..." : "Add Book"}
          />
        </form>
      </div>
    </div>
  );
};

export default AddBooks;
