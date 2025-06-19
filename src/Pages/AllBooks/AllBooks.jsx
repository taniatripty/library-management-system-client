

import { useState } from "react";
import { useLoaderData } from "react-router";
import BooksCard from "./BooksCard";
import Table from "./Table";
import { Helmet } from 'react-helmet';
const AllBooks = () => {
  const data = useLoaderData();
  const [viewType, setViewType] = useState("card");
  const [showAvailable, setShowAvailable] = useState(false);

  const handleViewChange = (e) => {
    setViewType(e.target.value);
    
    if (e.target.value === "table") {
      setShowAvailable(false);
    }
  };

  const handleShowAvailable = () => {
    setShowAvailable(!showAvailable);
  };

  
  const cardBooks = showAvailable
    ? data.filter((item) => item.quantity > 0)
    : data;

  return (
    <div className="w-11/12 mx-auto">
      <Helmet>
        <title>Library Management System || AllBooks page</title>
      </Helmet>
      <div className="flex justify-center items-center mt-3 mb-4">
        <select
          onChange={handleViewChange}
          value={viewType}
          className="border px-3 py-1 rounded"
        >
          <option value="card">Card View</option>
          <option value="table">Table View</option>
        </select>
      </div>

      {viewType === "card" && (
        <div className="flex justify-end mb-4">
          <button onClick={handleShowAvailable} className="btn btn-primary">
            {showAvailable ? "Show All Books" : "Show Available Books"}
          </button>
        </div>
      )}

      {viewType === "card" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cardBooks.map((books) => (
            <BooksCard key={books._id} books={books}></BooksCard>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th></th>
                <th>Book cover image</th>
                <th>Title</th>
                <th>Author</th>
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
      )}
    </div>
  );
};

export default AllBooks;
