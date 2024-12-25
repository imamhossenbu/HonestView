import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FaEdit, FaTrashAlt } from 'react-icons/fa';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';
import { toast } from 'react-toastify';


const MyServices = () => {
    const { user } = useContext(AuthContext);
    const [services, setServices] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedService, setSelectedService] = useState(null);
    console.log(user.email);

    useEffect(() => {
        if (user?.email) {
            axios
                .get(`http://localhost:3000/servicesByEmail?email=${user.email}`)
                .then((res) => {
                    console.log(res.data);
                    setServices(res.data);
                })
                .catch((err) => console.error(err));
        }
    }, [user?.email]);



    const handleDelete = (id) => {
        // if (window.confirm('Are you sure you want to delete this service?')) {
        //     axios
        //         .delete(`http://localhost:3000/services/${id}`)
        //         .then(() => {
        //             setServices(services.filter((service) => service._id !== id));
        //         })
        //         .catch((err) => console.error(err));
        // }
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`http://localhost:3000/services/${id}`)
                    .then((data) => {
                        if (data.deletedCount > 0) {
                            Swal.fire({
                                title: "Deleted!",
                                text: "Your favorite has been deleted.",
                                icon: "success",
                            });
                            setServices((prev) => prev.filter((service) => service._id !== _id));
                        } else {
                            toast.error("Failed to delete the favorite movie.");
                        }
                    })
                    .catch((err) => toast.error("An error occurred. Please try again."));
            }
        });
    };


    const filteredServices = services.filter((service) =>
        service.serviceTitle.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-6xl mx-auto p-4 my-10">
            <h2 className="text-3xl font-bold text-center mb-6">My Services</h2>

            {/* Search Input */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
            </div>

            {/* Services Table */}
            <motion.div
                className="overflow-x-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
            >
                <table className="table-auto w-full border-collapse border border-gray-200 shadow-lg">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="px-4 py-2 text-left">Title</th>
                            <th className="px-4 py-2 text-left">Category</th>
                            <th className="px-4 py-2 text-left">Price</th>
                            <th className="px-4 py-2 text-left">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredServices.map((service) => (
                            <tr
                                key={service._id}
                                className="border-t hover:bg-gray-100"
                            >
                                <td className="px-4 py-2">{service.serviceTitle}</td>
                                <td className="px-4 py-2">{service.category}</td>
                                <td className="px-4 py-2">${service.price}</td>
                                <td className="px-4 py-2 flex items-center space-x-3">
                                    {/* Update Button */}
                                    <button
                                        onClick={() => setSelectedService(service)}
                                        className="text-blue-500 hover:text-blue-700"
                                    >
                                        <FaEdit />
                                    </button>
                                    {/* Delete Button */}
                                    <button
                                        onClick={() => handleDelete(service._id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <FaTrashAlt />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </motion.div>

            {/* Update Modal */}
            {selectedService && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        className="bg-white rounded-lg p-6 w-full max-w-md"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                    >
                        <h3 className="text-xl font-bold mb-4">Update Service</h3>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                const formData = new FormData(e.target);
                                const updatedService = {
                                    serviceImage: formData.get('serviceImage'),
                                    serviceTitle: formData.get('serviceTitle'),
                                    description: formData.get('description'),
                                    price: parseFloat(formData.get('price')),
                                };
                                axios
                                    .put(`http://localhost:3000/updateServices/${selectedService._id}`, updatedService)
                                    .then(() => {
                                        setServices((prevServices) =>
                                            prevServices.map((service) =>
                                                service._id === selectedService._id
                                                    ? { ...service, ...updatedService }
                                                    : service
                                            )
                                        );
                                        toast.success('Service Updated Successfully.')
                                        setSelectedService(null);
                                    })
                                    .catch((err) => console.error(err));
                            }}
                        >
                            <div className="mb-4">
                                <label className="block text-gray-700">Service Image</label>
                                <input
                                    type="text"
                                    name="serviceImage"
                                    defaultValue={selectedService.serviceImage}
                                    className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700">Title</label>
                                <input
                                    type="text"
                                    name="serviceTitle"
                                    defaultValue={selectedService.serviceTitle}
                                    className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700">Description</label>
                                <textarea
                                    name="description"
                                    defaultValue={selectedService.description}
                                    className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                ></textarea>
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700">Price</label>
                                <input
                                    type="number"
                                    name="price"
                                    defaultValue={selectedService.price}
                                    className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                />
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button
                                    type="button"
                                    onClick={() => setSelectedService(null)}
                                    className="px-4 py-2 bg-gray-300 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                                >
                                    Update
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}

        </div>
    );
};

export default MyServices;
