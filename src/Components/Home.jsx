import React from 'react';
import MeetPartners from './MeetPartners';
import Banner from './Banner';
import FeaturedServices from './FeaturedServices';
import CallToAction from './CallToAction';
import About from './About';
import { Helmet } from 'react-helmet';
import Testimonials from './Testimonials';
import FAQSection from './FAQSection';


const Home = () => {

    return (
        <div className='bg-gray-100'>
            <Helmet>
            <title>Home - HonestView</title>
            </Helmet>
            <Banner></Banner>
            <FeaturedServices></FeaturedServices>
            <MeetPartners></MeetPartners>
            <About></About>
            <Testimonials></Testimonials>
            <FAQSection></FAQSection>
            <CallToAction></CallToAction>
        </div>
    );
};

export default Home;