import React from 'react';
import MeetPartners from './MeetPartners';
import Banner from './Banner';
import FeaturedServices from './FeaturedServices';


const Home = () => {

    return (
        <div className='bg-gray-100'>
            <Banner></Banner>
            <FeaturedServices></FeaturedServices>
            <MeetPartners></MeetPartners>
        </div>
    );
};

export default Home;