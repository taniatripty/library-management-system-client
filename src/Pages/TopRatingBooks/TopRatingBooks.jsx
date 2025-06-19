import React from 'react';
import TopRatingCard from './TopRatingCard';

const TopRatingBooks = ({data}) => {
    const toprating=data.filter(book=>book.rating>=4)
    console.log(toprating)
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {toprating.map(toprate=><TopRatingCard key={toprate._id} toprate={toprate}></TopRatingCard>)}
        </div>
    );
};

export default TopRatingBooks;