// import React, { use, useState } from 'react';
import { use, useState } from 'react';
import BorrowBookCard from './BorrowBookCard';

const BorrowBookList = ({ Borrowbookpromise }) => {
  const books = use(Borrowbookpromise);
  const [borrowedBooks, setBorrowedBooks] = useState(books);

  const handleReturn = (returnedBookId) => {
    // Filter out the returned book from the UI
    const updatedList = borrowedBooks.filter(book => book._id !== returnedBookId);
    setBorrowedBooks(updatedList);
  };

  if (!borrowedBooks || borrowedBooks.length === 0) {
    return (
      <div className="text-center text-gray-500 mt-10">
        No borrowed books found.
      </div>
    );
  }

  return (
    <div className='grid w-11/12 mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
      {borrowedBooks.map(book => (
        <BorrowBookCard key={book._id} book={book} onReturn={handleReturn} />
      ))}
    </div>
  );
};

export default BorrowBookList;
