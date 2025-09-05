
// import axios from "axios";
// import { useLoaderData } from "react-router";
// import Swal from "sweetalert2";

// const UpdateData = () => {
//   const data = useLoaderData();
//   console.log(data);
//   const handleupdate = (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const formdata = new FormData(form);
//     const updatedata = Object.fromEntries(formdata.entries());
//     console.log(updatedata);
//     axios
//       .put(`http://localhost:3000/allbooks/${data._id}`, updatedata)
//       .then((res) => {
//         console.log(res.data);
//         if (res.data.modifiedCount) {
//           e.target.reset();
//           Swal.fire({
//             position: "top-end",
//             icon: "success",
//             title: "Book updated successfully",
//             showConfirmButton: false,
//             timer: 1500,
//           });
//         }
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };

//   return (
//     <div className="max-w-4xl pt-16 mx-auto px-4 py-8">
//       <h2 className="text-2xl mb-6 font-semibold text-gray-600 text-center ">
//         Update Books
//       </h2>
//       <form
//         onSubmit={handleupdate}
//         className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-base-200 border border-base-300 rounded-lg p-6"
//       >
//         {/* Name */}
//         <div className="flex flex-col">
//           <label className="label">Name</label>
//           <input
//             type="text"
//             name="name"
//             defaultValue={data.name}
//             className="input input-bordered w-full"
//             placeholder="Title of the book"
//             required
//           />
//         </div>

//         {/* Photo */}
//         <div className="flex flex-col">
//           <label className="label">Image URL</label>
//           <input
//             type="text"
//             name="photo"
//             defaultValue={data.photo}
//             className="input input-bordered w-full"
//             placeholder="Photo URL"
//             required
//           />
//         </div>

//         {/* Author */}
//         <div className="flex flex-col">
//           <label className="label">Author</label>
//           <input
//             type="text"
//             name="author"
//             defaultValue={data.author}
//             className="input input-bordered w-full"
//             placeholder="Author Name"
//             required
//           />
//         </div>

//         {/* Quantity */}
//         <div className="flex flex-col">
//           <label className="label">Quantity</label>
//           <input
//             type="number"
//             name="quantity"
//             defaultValue={data.quantity}
//             className="input input-bordered w-full"
//             placeholder="Quantity"
//             min={0}
//             required
//           />
//         </div>

//         {/* Category */}
//         <div className="flex flex-col">
//           <label className="label">Category</label>
//           <select
//             name="category"
//             defaultValue={data.category || "books category"}
//             className="select select-bordered w-full"
//             required
//           >
//             <option disabled>books category</option>
//             <option>Novel</option>
//             <option>Thriller</option>
//             <option>History</option>
//             <option>Drama</option>
//             <option>Sci-Fi</option>
//           </select>
//         </div>

//         {/* Rating */}
//         <div className="flex flex-col">
//           <label className="label">Rating</label>
//           <input
//             type="text"
//             name="rating"
//             defaultValue={data.rating}
//             className="input input-bordered w-full"
//             placeholder="Rating"
//           />
//         </div>

//         {/* Submit button spans both columns */}
//         <div className="lg:col-span-2">
//           <input
//             type="submit"
//             className="btn btn-primary w-full"
//             value="Update Book"
//           />
//         </div>
//       </form>
//     </div>
//   );
// };

// export default UpdateData;

import axios from "axios";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";
import { useState } from "react";

const UpdateData = () => {
  const data = useLoaderData();
  const [uploading, setUploading] = useState(false);
  const imgbbApiKey = import.meta.env.VITE_IMAGE_API; // store your API key in .env

  const handleupdate = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formdata = new FormData(form);

    const updatedata = {
      name: formdata.get("name"),
      author: formdata.get("author"),
      quantity: formdata.get("quantity"),
      category: formdata.get("category"),
      rating: formdata.get("rating"),
    };

    try {
      // check if new image selected
      const file = formdata.get("photo");
      if (file && file.size > 0) {
        setUploading(true);
        const imgForm = new FormData();
        imgForm.append("image", file);

        const imgRes = await axios.post(
          `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
          imgForm
        );

        if (imgRes.data.success) {
          updatedata.photo = imgRes.data.data.url;
        }
        setUploading(false);
      } else {
        // keep existing image if not replaced
        updatedata.photo = data.photo;
      }

      // send update request
      const res = await axios.put(
        `http://localhost:3000/allbooks/${data._id}`,
        updatedata
      );

      if (res.data.modifiedCount) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Book updated successfully",
          showConfirmButton: false,
          timer: 1500,
        });
      }
    } catch (error) {
      console.error(error);
      setUploading(false);
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Could not update book. Try again later.",
      });
    }
  };

  return (
    <div className="max-w-4xl pt-16 mx-auto px-4 py-8">
      <h2 className="text-2xl mb-6 font-semibold text-gray-600 text-center">
        Update Books
      </h2>
      <form
        onSubmit={handleupdate}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 bg-base-200 border border-base-300 rounded-lg p-6"
      >
        {/* Name */}
        <div className="flex flex-col">
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            defaultValue={data.name}
            className="input input-bordered w-full"
            placeholder="Title of the book"
            required
          />
        </div>

        {/* Image Upload */}
        <div className="flex flex-col">
          <label className="label">Upload New Image</label>
          <input
            type="file"
            name="photo"
            accept="image/*"
            className="file-input file-input-bordered w-full"
          />
          <small className="text-gray-500 mt-1">
            Leave empty to keep current image.
          </small>
        </div>

        {/* Author */}
        <div className="flex flex-col">
          <label className="label">Author</label>
          <input
            type="text"
            name="author"
            defaultValue={data.author}
            className="input input-bordered w-full"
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
            defaultValue={data.quantity}
            className="input input-bordered w-full"
            placeholder="Quantity"
            min={0}
            required
          />
        </div>

        {/* Category */}
        <div className="flex flex-col">
          <label className="label">Category</label>
          <select
            name="category"
            defaultValue={data.category || "books category"}
            className="select select-bordered w-full"
            required
          >
            <option disabled>books category</option>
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
            defaultValue={data.rating}
            className="input input-bordered w-full"
            placeholder="Rating"
          />
        </div>

        {/* Submit */}
        <div className="lg:col-span-2">
          <button
            type="submit"
            className="btn btn-primary w-full"
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Update Book"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateData;
