import React from 'react';
import Navbar from '../Navbar/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';

const Root = () => {
    return (
        <div>
            <Navbar></Navbar>
          
             <main className='min-h-screen'>
                 <Outlet></Outlet>
             </main>
          
            <Footer></Footer>
        </div>
    );
};

export default Root;