import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../Provider/AuthProvider';
import Swal from 'sweetalert2';
import { motion } from 'framer-motion';
import useAxios from '../Hooks/useAxios';
import { Helmet } from 'react-helmet';

const MyReviews = () => {
    const axiosSecure= useAxios();
    const { user } = useContext(AuthContext);
    const [reviews, setReviews] = useState([]);
    const [selectedReview, setSelectedReview] = useState(null);

    // Fetch Reviews
    useEffect(() => {
        if (user?.email) {
            axiosSecure
                .get(`/reviewsByEmail?email=${user.email}`)
                .then((res) => setReviews(res.data))
                .catch((err) => console.error(err));
        }
    }, [user?.email]);

    // Handle Delete
    const handleDelete = (id) => {
        Swal.fire({
            title: 'Are you sure?',
            text: 'You won’t be able to revert this!',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                axios
                    .delete(`https://service-review-system-server-drab.vercel.app/reviews/${id}`)
                    .then(() => {
                        setReviews(reviews.filter((review) => review._id !== id));
                        Swal.fire('Deleted!', 'Your review has been deleted.', 'success');
                    })
                    .catch((err) => Swal.fire('Error!', 'Could not delete review.', 'error'));
            }
        });
    };

    // Handle Update Submission
    const handleUpdate = (e) => {
        e.preventDefault();
        const updatedReview = {
            reviewText: e.target.reviewText.value,
            rating: parseFloat(e.target.rating.value),
        };
        axios
            .put(`https://service-review-system-server-drab.vercel.app/updateReviews/${selectedReview._id}`, updatedReview)
            .then(() => {
                setReviews((prev) =>
                    prev.map((review) =>
                        review._id === selectedReview._id
                            ? { ...review, ...updatedReview }
                            : review
                    )
                );
                setSelectedReview(null);
                Swal.fire('Updated!', 'Your review has been updated.', 'success');
            })
            .catch((err) => Swal.fire('Error!', 'Could not update review.', 'error'));
    };

    return (
        <div className="max-w-6xl mx-auto p-4 my-10">
            <Helmet>
            <title>My Reviews - HonestView</title>
            </Helmet>
            <h2 className="text-3xl font-bold text-center mb-6">My Reviews</h2>
            
            {reviews.length > 0 ? (
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    {reviews.map((review) => (
                        <motion.div
                            key={review._id}
                            className="p-4 bg-white shadow-md rounded-lg"
                            whileHover={{ scale: 1.05 }}
                        >
                            <h3 className="text-xl font-semibold mb-2">{review.serviceDetails.serviceTitle}</h3>
                            <p className="text-gray-700 mb-4">{review.reviewText}</p>
                            <p className="text-yellow-500">Rating: {review.rating} / 5</p>
                            <div className="flex space-x-4 mt-4">
                                <button
                                    onClick={() => setSelectedReview(review)}
                                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                                >
                                    Update
                                </button>
                                <button
                                    onClick={() => handleDelete(review._id)}
                                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                                >
                                    Delete
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <div className="text-center mt-10">
                    <motion.div
                        className="inline-block"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h3 className="text-2xl font-semibold text-gray-600">
                            No reviews available!
                        </h3>
                        <p className="text-gray-500 mt-2">
                            You haven’t added any reviews yet. Start exploring and sharing your thoughts!
                        </p>
                        <div className="mt-4">
                            <button
                                onClick={() => window.location.replace('/services')} // Replace with your route
                                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                            >
                                Explore Services
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Update Modal */}
            {selectedReview && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        className="bg-white rounded-lg p-6 w-full max-w-md"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                    >
                        <h3 className="text-xl font-bold mb-4">Update Review</h3>
                        <form onSubmit={handleUpdate}>
                            <div className="mb-4">
                                <label className="block text-gray-700">Service Title</label>
                                <input
                                    type="text"
                                    value={selectedReview.serviceDetails.serviceTitle}
                                    readOnly
                                    className="w-full px-3 py-2 border rounded-lg shadow-sm bg-gray-100 cursor-not-allowed"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700">Text Review</label>
                                <textarea
                                    name="reviewText"
                                    defaultValue={selectedReview.reviewText}
                                    className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700">Rating</label>
                                <input
                                    type="number"
                                    name="rating"
                                    defaultValue={selectedReview.rating}
                                    className="w-full px-3 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                                    min="1"
                                    max="5"
                                    step="0.1"
                                    required
                                />
                            </div>
                            <div className="flex justify-end space-x-4">
                                <button
                                    type="button"
                                    onClick={() => setSelectedReview(null)}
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

export default MyReviews;
