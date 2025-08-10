import React from 'react';
import logo from '../../assets/Library Book Store Logo Design.png'

const Logo = () => {
    return (
        <div className=' flex gap-3 bg-gray-100'>
           <img className='size-12 rounded-full'  src={logo} alt="" />
           <p className='text-xs mt-5 font-bold text-gray-500'>library management system</p>
        </div>
    );
};

export default Logo;