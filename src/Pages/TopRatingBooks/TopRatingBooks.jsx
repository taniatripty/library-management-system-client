// import React from 'react';
// import TopRatingCard from './TopRatingCard';

// const TopRatingBooks = ({data}) => {
//     const toprating=data.filter(book=>book.rating>=4)
//     console.log(toprating)
//     return (
//         <div className='w-11/12 mx-auto'>
//             <p className='text-3xl font-bold text-gray-700 mb-5 mt-5'>Our Top Rating Books</p>
//             <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
//              {toprating.map(toprate=><TopRatingCard key={toprate._id} toprate={toprate}></TopRatingCard>)}
//             </div>
           
//         </div>
//     );
// };

// export default TopRatingBooks;

import React from "react";
import TopRatingCard from "./TopRatingCard";

const TopRatingBooks = ({ data  }) => {
  // Filter books with rating 4 or higher
  const topRatedBooks = data.filter((book) => book.rating >= 4);

  return (
    <section className="w-11/12 max-w-7xl mx-auto my-10">
      <h2 className="text-3xl font-bold text-gray-500 mb-6 text-center">
        Our Top Rated Books
      </h2>

      {topRatedBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {topRatedBooks.map((toprate) => (
            <TopRatingCard key={toprate._id} toprate={toprate} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No top rated books found.</p>
      )}
    </section>
  );
};

export default TopRatingBooks;
