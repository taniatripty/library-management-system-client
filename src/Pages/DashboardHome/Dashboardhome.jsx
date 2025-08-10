import React from 'react';
import BooksCategoryPieChart from '../Dashboard/BooksCategoryPieChart/BooksCategoryPieChart';
import BooksAuthorBarChart from '../Dashboard/BooksAuthorBarChart/BooksAuthorBarChart';

const Dashboardhome = () => {
    return (
        <div>
           <BooksCategoryPieChart></BooksCategoryPieChart>
           <BooksAuthorBarChart></BooksAuthorBarChart>
        </div>
    );
};

export default Dashboardhome;