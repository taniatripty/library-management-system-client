import React from 'react';
import { useLoaderData } from 'react-router';
import ScifiCard from './ScifiCard';

const SciFi = () => {
    const data=useLoaderData();
     const scifi=data.filter(item=>item.category=='Sci-Fi')
     console.log(scifi)
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>  
            {
                scifi.map(single=><ScifiCard key={scifi._id} single={single}></ScifiCard>)
            }
        </div>
    );
};

export default SciFi;