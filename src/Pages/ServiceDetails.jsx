import React, { useState, useEffect, useContext } from 'react';
import { useLoaderData, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../Provider/AuthProvider';
import Rating from 'react-rating';
import axios from 'axios';
import { toast } from 'react-toastify';
import Swal from 'sweetalert2';
import { Helmet } from 'react-helmet';

const ServiceDetails = () => {
  const service = useLoaderData();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [rating, setRating] = useState(0);

  useEffect(() => {
    axios
      .get(`${import.meta.env.VITE_url}/reviews/${service._id}`)
      .then((res) => setReviews(res.data))
      .catch((err) => console.error(err));
  }, [service._id]);

  const handleAddReview = () => {
    if (!reviewText || rating === 0) {
      Swal.fire('Please provide a rating and a review text.');
      return;
    }

    const newReview = {
      serviceId: service._id,
      email: user.email,
      userName: user.displayName,
      userPhoto: user.photoURL,
      reviewText,
      rating,
      reviewDate: new Date(),
    };

    axios
      .post(`${import.meta.env.VITE_url}/reviews`, newReview)
      .then((res) => {
        if (res.data.insertedId) {
          setReviews((prev) => [...prev, newReview]);
          setReviewText('');
          setRating(0);
        }
        toast.success('Review Added Successfully.')
        navigate('/services')

      })
      .catch((err) => console.error(err));
  };

  return (
    <>
      <Helmet>
        <title>Service Details- HonestView</title>
      </Helmet>
      <motion.div
        className="max-w-6xl my-10 mx-auto p-6 bg-white shadow-lg rounded-lg"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-4xl font-bold mb-6 text-center">{service.serviceTitle}</h1>
        <img
          src={service.serviceImage}
          alt={service.serviceTitle}
          className="w-full h-72 object-cover rounded-lg mb-6"
        />
        <div className="text-lg text-gray-700 space-y-4">
          <p>
            <span className="font-semibold">Company Name:</span> {service.companyName}
          </p>
          <p>
            <span className="font-semibold">Website:</span>{" "}
            <a
              href={service.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline"
            >
              {service.website}
            </a>
          </p>
          <p>
            <span className="font-semibold">Description:</span> {service.description}
          </p>
          <p>
            <span className="font-semibold">Category:</span> {service.category}
          </p>
          <p>
            <span className="font-semibold">Price:</span> ${service.price}
          </p>
          <p>
            <span className="font-semibold">Added Date:</span>{" "}
            {new Date(service.addedDate).toLocaleDateString()}
          </p>
        </div>

        {/* Add Review Section */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">Add a Review</h2>
          <div className="space-y-4">
            <textarea
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-400"
              placeholder="Write your review here..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            ></textarea>
            <div className="flex items-center">
              <span className="mr-4 font-semibold">Rating:</span>
              <Rating
                initialRating={rating}
                emptySymbol="far fa-star text-yellow-500"
                fullSymbol="fas fa-star text-yellow-500"
                onChange={(rate) => setRating(rate)}
              />
            </div>
            <button
              onClick={handleAddReview}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Add Review
            </button>
          </div>
        </div>

        {/* Display Reviews */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">Reviews</h2>
          {reviews.length > 0 ? (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div
                  key={review._id}
                  className="p-4 bg-gray-100 rounded-lg shadow-sm flex items-start space-x-4"
                >
                  <img
                    src={review.userPhoto}
                    alt={review.userName}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold">{review.userName}</h3>
                    <p className="text-sm text-gray-500">
                      {new Date(review.reviewDate).toLocaleDateString()}
                    </p>
                    <p className="mt-2">{review.reviewText}</p>
                    <Rating
                      readonly
                      initialRating={review.rating}
                      emptySymbol="far fa-star text-yellow-500"
                      fullSymbol="fas fa-star text-yellow-500"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No reviews yet. Be the first to review!</p>
          )}
        </div>
      </motion.div>
    </>
  );

};

export default ServiceDetails;
