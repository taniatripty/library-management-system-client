import React from 'react';
import { useLoaderData } from 'react-router';
import NovelCard from './NovelCard';

const Novel = () => {
    const data=useLoaderData();
    const novel=data.filter(item=>item.category=='Novel')
    console.log(novel)
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
            {
                novel.map(single=><NovelCard key={single._id} single={single}></NovelCard>)
            }
        </div>
    );
};

export default Novel;