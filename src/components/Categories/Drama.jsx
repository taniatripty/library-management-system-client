import React from 'react';
import { useLoaderData } from 'react-router';
import DramaCard from './DramaCard';

const Drama = () => {
    const data=useLoaderData();
    const drama=data.filter(item=>item.category=='Drama')
    console.log(drama)
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
           {
            drama.map(single=><DramaCard key={single._id} single={single}></DramaCard>)
           } 
        </div>
    );
};

export default Drama;