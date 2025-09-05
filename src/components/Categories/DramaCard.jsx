import React from 'react';
import { Link } from 'react-router';
import ReactStars from 'react-stars';


const DramaCard = ({single}) => {
    const {_id, photo, name, category, rating, author, quantity } = single;
    const ratingChanged = (newRating) => {
    console.log(`New rating for "${rating}":`, newRating);
  };
    return (
       <div className="card pt-20 text-gray-700 bg-base-100 w-96 shadow-sm">
      <figure className="bg-base-300">
        <img className="size-36 mt-4 mb-3 w-full rounded-md" src={photo} alt={name} />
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

        <div className="card-actions justify-end">
          <Link to={`/details/${_id}`}>
          <button className="btn btn-primary">Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

   


export default DramaCard;