import React from 'react';
import Bannar from '../Bannar/Bannar';
import Categories from '../Categories/Categories';
import Review from '../../Pages/Review/Review';
import Count from '../../Pages/CountUp/Count';
import TopRatingBooks from '../../Pages/TopRatingBooks/TopRatingBooks';
import { useLoaderData } from 'react-router';
import Features from '../Features/Features';
import PopularAuthors from '../PopularAuthors/PopularAuthors';




const Home = () => {
  const data =useLoaderData() 

    
   
    
    return (
        <div>
          
            <Bannar></Bannar>
            <Categories></Categories>
            <TopRatingBooks data={data}></TopRatingBooks>
            <PopularAuthors></PopularAuthors>
            <Review></Review>
            <Features></Features>
            <Count></Count>
        
        </div>
    );
};

export default Home;