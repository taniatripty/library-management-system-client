import React from 'react';
import TopRatingCard from './TopRatingCard';

const TopRatingBooks = ({data}) => {
    const toprating=data.filter(book=>book.rating>=4)
    console.log(toprating)
    return (
        <div className='w-11/12 mx-auto'>
            <p className='text-3xl font-bold text-gray-700 mb-5 mt-5'>Our Top Rating Books</p>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
             {toprating.map(toprate=><TopRatingCard key={toprate._id} toprate={toprate}></TopRatingCard>)}
            </div>
           
        </div>
    );
};

export default TopRatingBooks;