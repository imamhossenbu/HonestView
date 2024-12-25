import React from 'react';
import { useLoaderData } from 'react-router-dom';
import { motion } from 'framer-motion';

const ServiceDetails = () => {
  const service = useLoaderData();

  return (
    <motion.div
      className="max-w-3xl my-10 mx-auto p-6 bg-white shadow-lg rounded-lg"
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
          <span className="font-semibold">Added Date:</span> {new Date(service.addedDate).toLocaleDateString()}
        </p>
      </div>
    </motion.div>
  );
};

export default ServiceDetails;
