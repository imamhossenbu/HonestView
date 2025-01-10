import React from "react";
import { motion } from "framer-motion";

const testimonials = [
    {
      id: 1,
      name: "John Doe",
      role: "CEO, TechCorp",
      message: "This service is absolutely fantastic! It has transformed our business operations.",
      image: "https://i.ibb.co.com/Fgdc7nf/img1.jpg",
    },
    {
      id: 2,
      name: "Jane Smith",
      role: "Marketing Manager, MarketEase",
      message: "Highly recommend this to anyone looking for a reliable solution!",
      image: "https://i.ibb.co.com/bH8zhfj/img2.jpg",
    },
    {
      id: 3,
      name: "Alex Johnson",
      role: "Freelancer",
      message: "Simple, intuitive, and effective. Couldn't ask for more!",
      image: "https://i.ibb.co.com/qYQbvpv/img3.jpg",
    },
  ];
  

const Testimonials = () => {
  return (
    <div className="py-16 max-w-6xl mx-auto bg-gray-100">
      <div>
        <motion.h2
          className="text-4xl font-bold text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          What Our Clients Say
        </motion.h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(({ id, name, role, message, image }) => (
            <motion.div
              key={id}
              className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: id * 0.2 }}
            >
              <img
                src={image}
                alt={name}
                className="w-24 h-24 rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className="text-gray-500 mb-4">{role}</p>
              <p className="text-gray-700">{message}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
