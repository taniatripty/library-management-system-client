import { useState } from "react";
import { useLoaderData } from "react-router";
import BooksCard from "./BooksCard";
import Table from "./Table";

const AllBooks = () => {
  const data = useLoaderData();
  const [viewType, setViewType] = useState("card");

  const handleViewChange = (e) => {
    setViewType(e.target.value);
  };
  return (
    <div className="w-11/12 mx-auto">
      <div className="flex justify-center items-center mt-3  mb-4">
        <select
          onChange={handleViewChange}
          value={viewType}
          className="border px-3 py-1 rounded"
        >
          <option value="card">Card View</option>
          <option value="table">Table View</option>
        </select>
      </div>
      {viewType == "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.map((books) => (
            <BooksCard key={books._id} books={books}></BooksCard>
          ))}
        </div>
      ) : (
        <div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th></th>
                  <th>Book cover image</th>
                  <th>Title</th>
                  <th>Autor</th>
                  <th>Category</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map((book, index) => (
                  <Table key={index} index={index} book={book}></Table>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>

    
  );
};

export default AllBooks;
