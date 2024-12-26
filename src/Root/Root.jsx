import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from '../Components/Footer';

const Root = () => {
    return (
        <div className="min-h-screen flex flex-col">
            <section className='mb-16'>
                <Navbar />
            </section>
            <section className="flex-1 bg-gray-100">
                <Outlet />
            </section>
            <section>
                <Footer />
            </section>
        </div>
    );
};

export default Root;
