import React from "react";
import { motion } from "framer-motion";

const partners = [
  {
    name: "TechForce Solutions",
    logo: "https://i.ibb.co.com/gwsmnBD/download.png", 
    description: "Specializes in cutting-edge software development and custom technology solutions for startups and enterprises."
  },
  {
    name: "CloudX Innovations",
    logo: "https://i.ibb.co.com/VNrZW0D/download-1.jpg", 
    description: "Provides cloud hosting and scalable infrastructure solutions that enable businesses to grow with reliability and speed."
  },
  {
    name: "DesignMinds Studio",
    logo: "https://i.ibb.co.com/svyfv38/download-2.jpg", 
    description: "Focuses on user-centered design, offering UX/UI design services that enhance user experience and engagement."
  },
  {
    name: "CyberGuard Systems",
    logo: "https://i.ibb.co.com/k8z7CLb/siberguard.png", 
    description: "Delivers cybersecurity solutions, helping businesses protect their data, applications, and networks from digital threats."
  },
  {
    name: "GreenWave Technologies",
    logo: "https://i.ibb.co.com/5KcV2wL/green.png", 
    description: "A leader in sustainable tech solutions, focusing on renewable energy systems and eco-friendly technological innovations."
  },
  {
    name: "MarketReach Digital",
    logo: "https://i.postimg.cc/x8HKCrJ2/download-3.jpg",
    description: "A digital marketing agency that helps brands grow through SEO, PPC, social media, and content marketing strategies."
  }
];

const MeetPartners = () => {
  return (
    <section className="py-16 max-w-5xl mx-auto">
      <div className="container mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, x:900 }}
          animate={{ opacity: 1 , x:0}}
          transition={{ duration: 2 , stiffness:200}}
          whileInView={{x:0}}
          className="text-3xl font-bold mb-8"
        >
          Meet Our Partners
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-24 h-24 mx-auto mb-4 object-contain"
              />
              <h3 className="text-xl font-bold mb-2">{partner.name}</h3>
              <p className="text-gray-600">{partner.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetPartners;
