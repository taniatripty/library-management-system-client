import axios from "axios";
import Swal from "sweetalert2";

const AddBooks = () => {
  const handlesubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formdata = new FormData(form);
    const booksdata = Object.fromEntries(formdata.entries());
    console.log(booksdata);
    axios
      .post(
        "https://library-management-system-server-blush.vercel.app/allbooks",
        booksdata
      )
      .then((res) => {
        console.log(res.data);
        if (res.data.insertedId) {
          e.target.reset("");
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "book is added",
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
    <div className="flex items-center text-gray-700 justify-center w-11/12 mx-auto">
      <form onSubmit={handlesubmit}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-96  border p-4">
          <label className="label">Name</label>
          <input
            type="text"
            name="name"
            className="input"
            placeholder="Title of the book"
          />

          <label className="label">Image</label>
          <input
            type="text"
            name="photo"
            className="input"
            placeholder="Photourl"
          />
          <label className="label">Author</label>
          <input
            type="text"
            name="author"
            className="input"
            placeholder=" Author Name"
          />
          <label className="label">Quantity</label>
          <input
            type="number"
            name="quantity"
            className="input"
            placeholder=" Quantity"
          />
          <label className="label">Description</label>
          <input
            type="text"
            name="description"
            className="input"
            placeholder=" Short description"
          />
          <label className="label">Category</label>
          <select
            defaultValue="books category"
            name="category"
            className="select"
          >
            <option disabled={true}>books category</option>
            <option>Novel</option>
            <option>Thriller</option>
            <option>History</option>
            <option>Drama</option>
            <option>Sci-Fi</option>
          </select>
          <label className="label">Rating</label>
          <input
            type="text"
            name="rating"
            className="input"
            placeholder="Rating"
          />
          <label className="label"> Book content</label>
          <input
            type="text"
            name="bookContent"
            className="input"
            placeholder="Book Content"
          />
        </fieldset>
        <input type="submit" className="btn w-96" value="Add books" />
      </form>
    </div>
  );
};

export default AddBooks;
