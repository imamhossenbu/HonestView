import React from 'react';
import MeetPartners from './MeetPartners';
import Banner from './Banner';
import FeaturedServices from './FeaturedServices';
import CallToAction from './CallToAction';
import About from './About';


const Home = () => {

    return (
        <div className='bg-gray-100'>
            <Banner></Banner>
            <FeaturedServices></FeaturedServices>
            <MeetPartners></MeetPartners>
            <About></About>
            <CallToAction></CallToAction>
        </div>
    );
};

export default Home;