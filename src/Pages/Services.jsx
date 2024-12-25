import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Services = () => {
    const [services, setServices] = useState([]);
    const navigate = useNavigate(); // Initialize navigate

    useEffect(() => {
        axios
            .get('http://localhost:3000/servicesAll')
            .then((res) => setServices(res.data))
            .catch((err) => console.error(err));
    }, []);

    return (
        <div className="max-w-5xl mx-auto my-20 px-4">
            <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                {services.map((service) => (
                    <motion.div
                        key={service._id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-white shadow-md rounded-lg overflow-hidden"
                    >
                        <img
                            src={service.serviceImage}
                            alt={service.serviceTitle}
                            className="h-48 w-full object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-2">
                                {service.serviceTitle}
                            </h3>
                            <p className="text-gray-600 mb-4">
                                {service.description.slice(0, 100)}...
                            </p>
                            <div className="flex items-center justify-between">
                                <span className="text-lg font-bold text-green-600">
                                    ${service.price}
                                </span>
                                <button
                                    onClick={() => navigate(`/service-details/${service._id}`)} // Correctly use navigate
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                                >
                                    See Details
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Services;
