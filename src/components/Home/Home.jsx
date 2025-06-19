import React from 'react';
import Bannar from '../Bannar/Bannar';
import Categories from '../Categories/Categories';
import Review from '../../Pages/Review/Review';
import Count from '../../Pages/CountUp/Count';
import TopRatingBooks from '../../Pages/TopRatingBooks/TopRatingBooks';
import { useLoaderData } from 'react-router';
import { Helmet } from 'react-helmet';



const Home = () => {
  const data =useLoaderData() 

    
   
    
    return (
        <div>
            <Helmet>
                <title>Library Management System || Home page</title>
            </Helmet>
            <Bannar></Bannar>
            <Categories></Categories>
            <TopRatingBooks data={data}></TopRatingBooks>
            <Review></Review>
            <Count></Count>
        
        </div>
    );
};

export default Home;