import React from 'react';
import MeetPartners from './MeetPartners';
import Banner from './Banner';


const Home = () => {
    return (
        <div className='bg-gray-100'>
            <Banner></Banner>
            <MeetPartners></MeetPartners>
        </div>
    );
};

export default Home;