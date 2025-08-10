import React from 'react';
import { Link } from 'react-router';
import ReactStars from 'react-stars';

const BooksCard = ({books}) => {
   const{_id,name,photo,author ,rating,quantity,category,bookContent}=books
   const ratingChanged = (newRating) => {
    console.log(`New rating for "${rating}":`, newRating);
  };
    return (
        <div className=''>
            <div className="card  pt-16 text-gray-700 bg-base-100 lg:h-[500px] lg:w-96 shadow-sm">
  <figure>
    <img  className='mt-2'
      src={photo}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {name}
      <div className="badge badge-secondary">{author}</div>
    </h2>
    <p>Category:{category}</p>
    <p>Quantity:{quantity}</p>
     <ReactStars
          count={5}
          onChange={ratingChanged}
          size={24}
          half={true}
          color1="black"
          value={rating || 0}
          color2="#ffb703"
          
        />
    <p>{bookContent}</p>
    <div className="card-actions justify-end">
    <Link to={`/updatedata/${_id}`}>
      <button className="btn btn-primary">Update</button>
    </Link>
      
    </div>
  </div>
</div>
        </div>
    );
};

export default BooksCard;