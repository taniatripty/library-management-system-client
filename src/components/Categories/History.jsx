import React from 'react';
import { useLoaderData } from 'react-router';
import Hiscard from './Hiscard';

const History = () => {
    const data=useLoaderData();
    const history=data.filter(item=>item.category=='History')
    console.log(history)
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
           {history.map(single=><Hiscard key={history._id} single={single}></Hiscard>)} 
        </div>
    );
};

export default History;