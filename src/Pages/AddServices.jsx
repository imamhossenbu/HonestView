import React, { useContext, useState } from "react";
// Import your AuthProvider context
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import axios from "axios";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet";

const AddServices = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleAddService = async (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);
        const service = {
            serviceImage: formData.get("serviceImage"),
            serviceTitle: formData.get("serviceTitle"),
            companyName: formData.get("companyName"),
            website: formData.get("website"),
            description: formData.get("description"),
            category: formData.get("category"),
            price: parseFloat(formData.get("price")),
            addedDate: new Date().toISOString(),
            userEmail: user?.email,
        };
        axios.post('https://service-review-system-server-drab.vercel.app/services', service)
        .then(res => {
            if(res.data.insertedId){
                toast.success("Service added successfully!");
                formData.reset();
            }
            else{
                toast.error('Failed To add service.Try again.')
            }
        })
        

    }


    return (
        <div className="max-w-2xl mx-auto p-6 bg-white shadow-md rounded-lg my-10">
            <Helmet>
            <title>Add Services - HonestView</title>
            </Helmet>
            <h2 className="text-3xl font-bold text-center mb-6">Add a New Service</h2>
            <form onSubmit={handleAddService} className="space-y-4">
                {/* Service Image */}
                <div>
                    <label className="block text-lg font-medium mb-2">Service Image URL</label>
                    <input
                        type="url"
                        name="serviceImage"
                        required
                        placeholder="Enter image URL"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Service Title */}
                <div>
                    <label className="block text-lg font-medium mb-2">Service Title</label>
                    <input
                        type="text"
                        name="serviceTitle"
                        required
                        placeholder="Enter service title"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Company Name */}
                <div>
                    <label className="block text-lg font-medium mb-2">Company Name</label>
                    <input
                        type="text"
                        name="companyName"
                        required
                        placeholder="Enter company name"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Website */}
                <div>
                    <label className="block text-lg font-medium mb-2">Website</label>
                    <input
                        type="url"
                        name="website"
                        placeholder="Enter company website"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Description */}
                <div>
                    <label className="block text-lg font-medium mb-2">Description</label>
                    <textarea
                        name="description"
                        required
                        placeholder="Enter service description"
                        rows="4"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    ></textarea>
                </div>

                {/* Category */}
                <div>
                    <label className="block text-lg font-medium mb-2">Category</label>
                    <input
                        type="text"
                        name="category"
                        required
                        placeholder="Enter service category"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Price */}
                <div>
                    <label className="block text-lg font-medium mb-2">Price</label>
                    <input
                        type="number"
                        name="price"
                        required
                        placeholder="Enter service price"
                        className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                {/* Added Date */}
                <div>
                    <label className="block text-lg font-medium mb-2">Added Date</label>
                    <input
                        type="text"
                        value={new Date().toLocaleDateString()}
                        readOnly
                        className="w-full px-4 py-2 border rounded-md bg-gray-200 cursor-not-allowed"
                    />
                </div>

                {/* User Email */}
                <div>
                    <label className="block text-lg font-medium mb-2">User Email</label>
                    <input
                        type="email"
                        value={user?.email || ""}
                        readOnly
                        className="w-full px-4 py-2 border rounded-md bg-gray-200 cursor-not-allowed"
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className={`w-full py-3 bg-blue-500 text-white font-semibold rounded-md hover:bg-blue-600`}
                >Add Service
                </button>
            </form>
        </div>
    );
};

export default AddServices;
