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
//       .put(`https://library-management-system-server-blush.vercel.app/allbooks/${data._id}`, updatedata)
//       .then((res) => {
//         console.log(res.data);
//         if (res.data.modifiedCount) {
//           e.target.reset("");
//           Swal.fire({
//             position: "top-end",
//             icon: "success",
//             title: "book is updated",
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
//     <div>
//       <div className="flex text-gray-700 items-center justify-center w-11/12 mx-auto">
//         <form onSubmit={handleupdate}>
//           <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-96  border p-4">
//             <label className="label">Name</label>
//             <input
//               type="text"
//               name="name"
//               defaultValue={data.name}
//               className="input"
//               placeholder="Title of the book"
//             />

//             <label className="label">Image</label>
//             <input
//               type="text"
//               name="photo"
//               defaultValue={data.photo}
//               className="input"
//               placeholder="Photourl"
//             />
//             <label className="label">Author</label>
//             <input
//               type="text"
//               name="author"
//               defaultValue={data.author}
//               className="input"
//               placeholder=" Author Name"
//             />
//             <label className="label">Quantity</label>
//             <input
//               type="text"
//               name="quantity"
//               defaultValue={data.quantity}
//               className="input"
//               placeholder=" Quantity"
//             />

//             <label className="label">Category</label>
//             <select
//               defaultValue="books category"
//               name="category"
//               className="select"
//             >
//               <option disabled={true}>books category</option>
//               <option>Novel</option>
//               <option>Thriller</option>
//               <option>History</option>
//               <option>Drama</option>
//               <option>Sci-Fi</option>
//             </select>
//             <label className="label">Rating</label>
//             <input
//               type="text"
//               name="rating"
//               defaultValue={data.rating}
//               className="input"
//               placeholder="Rating"
//             />
//           </fieldset>
//           <input type="submit" className="btn w-96" value="update books" />
//         </form>
//       </div>
//     </div>
//   );
// };

// export default UpdateData;
import axios from "axios";
import { useLoaderData } from "react-router";
import Swal from "sweetalert2";

const UpdateData = () => {
  const data = useLoaderData();
  console.log(data);
  const handleupdate = (e) => {
    e.preventDefault();
    const form = e.target;
    const formdata = new FormData(form);
    const updatedata = Object.fromEntries(formdata.entries());
    console.log(updatedata);
    axios
      .put(
        `https://library-management-system-server-blush.vercel.app/allbooks/${data._id}`,
        updatedata
      )
      .then((res) => {
        console.log(res.data);
        if (res.data.modifiedCount) {
          e.target.reset();
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Book updated successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="max-w-4xl pt-16 mx-auto px-4 py-8">
      <h2 className="text-2xl mb-6 font-semibold text-gray-600 text-center ">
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

        {/* Photo */}
        <div className="flex flex-col">
          <label className="label">Image URL</label>
          <input
            type="text"
            name="photo"
            defaultValue={data.photo}
            className="input input-bordered w-full"
            placeholder="Photo URL"
            required
          />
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

        {/* Submit button spans both columns */}
        <div className="lg:col-span-2">
          <input
            type="submit"
            className="btn btn-primary w-full"
            value="Update Book"
          />
        </div>
      </form>
    </div>
  );
};

export default UpdateData;
