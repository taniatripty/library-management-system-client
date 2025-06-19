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
          e.target.reset("");
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "book is updated",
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
    <div>
      <div className="flex text-gray-700 items-center justify-center w-11/12 mx-auto">
        <form onSubmit={handleupdate}>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-96  border p-4">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              defaultValue={data.name}
              className="input"
              placeholder="Title of the book"
            />

            <label className="label">Image</label>
            <input
              type="text"
              name="photo"
              defaultValue={data.photo}
              className="input"
              placeholder="Photourl"
            />
            <label className="label">Author</label>
            <input
              type="text"
              name="author"
              defaultValue={data.author}
              className="input"
              placeholder=" Author Name"
            />
            <label className="label">Quantity</label>
            <input
              type="text"
              name="quantity"
              defaultValue={data.quantity}
              className="input"
              placeholder=" Quantity"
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
              defaultValue={data.rating}
              className="input"
              placeholder="Rating"
            />
          </fieldset>
          <input type="submit" className="btn w-96" value="update books" />
        </form>
      </div>
    </div>
  );
};

export default UpdateData;
