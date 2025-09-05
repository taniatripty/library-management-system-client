import React, { useEffect, useState } from "react";
import axios from "axios";

const BorrowStatistics = () => {
  const [borrowData, setBorrowData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBorrowData = async () => {
    try {
      const res = await axios.get("http://localhost:3000/borrow");
      setBorrowData(res.data);
    } catch (error) {
      console.error("Failed to fetch borrow data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBorrowData();
  }, []);

  if (loading)
    return (
      <p className="text-center mt-12 text-lg text-gray-500">
        Loading statistics...
      </p>
    );
  if (borrowData.length === 0)
    return (
      <p className="text-center mt-12 text-lg text-gray-500">
        No borrowed books yet.
      </p>
    );

  // Total borrowed books
  const totalBorrowedBooks = borrowData.length;

  // Group by book
  const borrowByBook = borrowData.reduce((acc, curr) => {
    if (!acc[curr.bookName])
      acc[curr.bookName] = { count: 0, borrowers: [], records: [] };
    acc[curr.bookName].count += parseInt(curr.quantityAtBorrowTime || 1);
    acc[curr.bookName].borrowers.push(curr.userName);
    acc[curr.bookName].records.push(curr);
    return acc;
  }, {});

  return (
    <div className="p-6 max-w-full">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-700">
        Borrow Statistics Dashboard
      </h2>

      <div className="mb-6 text-center">
        <span className="text-xl font-semibold text-gray-800">
          Total Borrowed Books:{" "}
          <span className="text-primary">{totalBorrowedBooks}</span>
        </span>
      </div>

      <div className="overflow-x-auto border rounded-lg shadow-md">
        <table className="table-auto w-full min-w-[900px] divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-700">Book</th>
              <th className="px-4 py-2 text-left text-gray-700">Category</th>
              <th className="px-4 py-2 text-left text-gray-700">Quantity</th>
              <th className="px-4 py-2 text-left text-gray-700">Borrowers</th>
              <th className="px-4 py-2 text-left text-gray-700">Return Dates</th>
              <th className="px-4 py-2 text-left text-gray-700">Borrow Dates</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {Object.keys(borrowByBook).map((bookName) => {
              const book = borrowByBook[bookName];
              return (
                <tr key={bookName} className="hover:bg-gray-50">
                  <td className="px-4 py-3 flex items-center gap-2">
                    <img
                      src={book.records[0].photo}
                      alt={bookName}
                      className="w-12 h-12 object-cover rounded-md"
                    />
                    <span className="font-medium">{bookName}</span>
                  </td>
                  <td className="px-4 py-3">{book.records[0].category}</td>
                  <td className="px-4 py-3 font-semibold">{book.count}</td>
                  <td className="px-4 py-3">{book.borrowers.join(", ")}</td>
                  <td className="px-4 py-3">
                    {book.records.map((r) => r.returnDate).join(", ")}
                  </td>
                  <td className="px-4 py-3">
                    {book.records.map((r) => r.borrowDate).join(", ")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BorrowStatistics;
