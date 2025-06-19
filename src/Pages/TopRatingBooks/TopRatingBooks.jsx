import React from 'react';
import TopRatingCard from './TopRatingCard';

const TopRatingBooks = ({data}) => {
    const toprating=data.filter(book=>book.rating>=4)
    console.log(toprating)
    return (
        <div>
            {toprating.map(toprate=><TopRatingCard key={toprate._id} toprate={toprate}></TopRatingCard>)}
        </div>
    );
};

export default TopRatingBooks;