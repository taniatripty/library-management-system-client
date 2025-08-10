

import React from "react";
import ReactStars from "react-stars";

const TopRatingCard = ({ toprate }) => {
  const { _id, photo, description, name, category, rating, author, quantity } = toprate;

  const ratingChanged = (newRating) => {
    console.log(`New rating for "${name}":`, newRating);
  };

  return (
    <article
      key={_id}
      className="card bg-base-100 shadow-md rounded-lg w-full max-w-xs mx-auto lg:h-96 flex flex-col overflow-hidden transition-shadow hover:shadow-lg"
      tabIndex={0}
      aria-label={`Book: ${name} by ${author}, rated ${rating} stars`}
    >
      <figure className="bg-base-300 overflow-hidden rounded-t-lg h-48">
        <img
          src={photo}
          alt={`Cover of ${name}`}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
      </figure>

      <div className="card-body flex flex-col flex-grow px-5 py-4">
        <h3 className="card-title flex justify-between items-center text-lg font-semibold text-gray-900 mb-1">
          {name}
          <span className="badge badge-secondary text-xs px-2 py-2">{author}</span>
        </h3>

        <p className="text-sm text-gray-600 mb-1">
          <strong>Category:</strong> {category}
        </p>

        <p className="text-sm text-gray-600 mb-3">
          <strong>Quantity:</strong> {quantity}
        </p>

        <p className="text-sm text-gray-700 flex-grow mb-4 line-clamp-3" title={description}>
          {description}
        </p>

        <ReactStars
          count={5}
          onChange={ratingChanged}
          size={24}
          half={true}
          color1="#ccc"
          color2="#ef4444" 
          value={rating || 0}
        />
      </div>
    </article>
  );
};

export default TopRatingCard;
