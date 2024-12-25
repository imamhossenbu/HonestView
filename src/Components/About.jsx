import { motion } from "framer-motion";
import { FaUsers, FaHandshake, FaChartLine } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            About Us
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Discover who we are and why we stand out in providing the best service review platform.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white shadow-lg rounded-lg p-6 text-center"
          >
            <FaUsers className="text-blue-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Our Community</h3>
            <p className="text-gray-600">
              We’re building a vibrant community where users connect, share experiences, and help each other make informed decisions.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white shadow-lg rounded-lg p-6 text-center"
          >
            <FaHandshake className="text-green-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Trust & Transparency</h3>
            <p className="text-gray-600">
              Our platform emphasizes trust by ensuring honest reviews and genuine feedback for every service listed.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white shadow-lg rounded-lg p-6 text-center"
          >
            <FaChartLine className="text-purple-500 text-4xl mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Our Mission</h3>
            <p className="text-gray-600">
              Dedicated to connecting users with reliable services while fostering a transparent environment for all.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
