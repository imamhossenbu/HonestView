import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import CountUp from 'react-countup'; // Ensure to import CountUp here
import { AuthContext } from '../Provider/AuthProvider';

const Services = () => {
    const [stats, setStats] = useState({
        servicesCount: 0,
        reviewsCount: 0,
        emailCount: 0,
    });
    const { user } = useContext(AuthContext)
    const [services, setServices] = useState([]);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('');
    const navigate = useNavigate();
    const categories = [
        'Technology',
        'Photography',
        'Events',
        'Fitness',
        'Cleaning',
        'Gardening',
        'Legal',
        'Finance',
        'Marketing',
    ];

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_url}/count`);
                setStats(data);
                console.log(data);
            } catch (error) {
                console.error('Error fetching stats:', error);
            }
        };
        fetchStats();
    }, []);

    

   
    useEffect(() => {
        const fetchAllJobs = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_url}/servicesAll?filter=${filter}&search=${search}`);
                setServices(data);
            } catch (error) {
                console.error('Error fetching services:', error);
            }
        };
        fetchAllJobs(); 
    }, [filter, search]);

    return (
        <div className="max-w-6xl mx-auto my-20 px-4">

            <div className="stats-container max-w-6xl mx-auto my-20 ">
                <h2 className="text-3xl font-bold text-center mb-8">Platform Statistics</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {/* Services Count */}
                    <div className="stat-item text-center p-6 bg-white shadow-md rounded-lg">
                        <h3 className="text-xl font-semibold mb-2">Services</h3>
                        <p className="text-2xl font-bold">
                            <CountUp end={stats?.servicesCount} duration={2} />
                        </p>
                    </div>

                    {/* Reviews Count */}
                    <div className="stat-item text-center p-6 bg-white shadow-md rounded-lg">
                        <h3 className="text-xl font-semibold mb-2">Reviews</h3>
                        <p className="text-2xl font-bold">
                            <CountUp end={stats?.reviewsCount} duration={2} />
                        </p>
                    </div>

                    {/* User count */}
                    <div className="stat-item text-center p-6 bg-white shadow-md rounded-lg">
                        <h3 className="text-xl font-semibold mb-2">Users</h3>
                        <p className="text-2xl font-bold">
                            <CountUp end={stats.emailCount} duration={2} />
                        </p>
                    </div>
                </div>
            </div>
            <h2 className="text-3xl font-bold text-center mb-8">Our Services</h2>

            {/* Search and Filter Section */}
            <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
                <input
                    type="text"
                    placeholder="Search services..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    aria-label="Search services"
                />
                <select
                    value={filter}
                    onChange={(e) => {
                        setFilter(e.target.value);
                    }}
                    className="flex-1 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                    aria-label="Filter by category"
                >
                    <option value="">All Categories</option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>

            {/* Displaying services */}
            {services.length === 0 ? (
                <p className="text-center text-gray-500">No services found.</p>
            ) : (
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
                                        onClick={() =>
                                            navigate(`/service-details/${service._id}`)
                                        }
                                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                                    >
                                        See Details
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Services;
