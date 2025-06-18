import React from 'react';
import CountUp from 'react-countup';

const Count = () => {
    return (
        <div>
            <div className="text-center flex flex-col bg-blue-100 mb-3 justify-center lg:flex-row gap-10 max-w-11/12 mx-auto p-4">
                <div>
                <h2 className="text-xl font-bold">Books To Read</h2>
             <p className="text-3xl text-blue-600 font-bold">
             <CountUp end={3000} duration={4} />
                </p>
                </div>

                <div>
                <h2 className="text-xl font-bold">Online Users</h2>
                <p className="text-3xl text-blue-600 font-bold">
                    <CountUp end={1000} duration={4} />
                    </p>
                    </div>
                    <div>
                <h2 className="text-xl font-bold">Best Author</h2>
                <p className="text-3xl text-blue-600 font-bold">
                    <CountUp end={500} duration={3} />
                    </p>
                    </div>
                    <div>
                <h2 className="text-xl font-bold">Awards</h2>
                <p className="text-3xl text-blue-600 font-bold">
                    <CountUp end={205} duration={5} />
                    </p>
                    </div>
           
                
     
    </div>
        </div>
    );
};

export default Count;