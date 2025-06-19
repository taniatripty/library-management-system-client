import React from 'react';
import ReactStars from 'react-stars';

const TopRatingCard = ({toprate}) => {
     const {_id, photo, name, category, rating, author, quantity } = toprate;

  const ratingChanged = (newRating) => {
    console.log(`New rating for "${rating}":`, newRating);
  };
    return (
        <div>
            <p className='text-gray-700 text-3xl font-bold text-center mt-5 mb-5'>Our Top rating Books</p>
            <div className="card text-gray-700 bg-base-100 w-96 mb-3 shadow-sm">
      <figure className="bg-base-300">
        <img className="size-36 mt-4 mb-3 rounded-md" src={photo} alt={name} />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {name}
          <div className="badge badge-secondary">{author}</div>
        </h2>

        <p className="text-sm font-semibold flex gap-2">
          Category:
          <span className="font-normal">{category}</span>
        </p>

        <p>Quantity: {quantity}</p>

        <ReactStars
          count={5}
          onChange={ratingChanged}
          size={24}
          half={true}
          color1="black"
          value={rating || 0}
          color2="red"
          
        />
        </div>
        </div>
        </div>
    );
};

export default TopRatingCard;