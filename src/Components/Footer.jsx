import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-6 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* About Section */}
        <div>
          <h2 className="text-xl font-bold text-white">HonestView</h2>
          <p className="mt-2 text-sm w-[80%]">
            Your go-to platform for services and reviews. Dedicated to providing the best experience for our users.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="text-lg font-bold text-white">Quick Links</h3>
          <ul className="mt-2 space-y-2">
            <li>
              <Link to="/" className="hover:text-gray-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-gray-400">
                Services
              </Link>
            </li>
            <li>
              <Link to="/add-service" className="hover:text-gray-400">
                Add Service
              </Link>
            </li>
            <li>
              <Link to="/my-reviews" className="hover:text-gray-400">
                My Reviews
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Social Media */}
        <div>
          <h3 className="text-lg font-bold text-white">Connect with Us</h3>
          <p className="mt-2 text-sm">
            Email: <a href="mailto:info@example.com" className="hover:text-gray-400">info@example.com</a>
          </p>
          <p className="text-sm">
            Phone: <a href="tel:+123456789" className="hover:text-gray-400">+123 456 789</a>
          </p>
          <div className="flex space-x-4 mt-4">
            <a
              href="https://www.facebook.com/imamhossainbu/"
              className="text-gray-400 hover:text-white text-2xl"
              aria-label="Facebook"
              target="_blank"
            >
              <FaFacebook />
            </a>
            <a
              href="https://x.com/imamhossenbu"
              className="text-gray-400 hover:text-white text-2xl"
              aria-label="Twitter"
              target="_blank"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.instagram.com/imam62310/"
              className="text-gray-400 hover:text-white text-2xl"
              aria-label="Instagram"
              target="_blank"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.linkedin.com/in/imam-hossen-ub/"
              className="text-gray-400 hover:text-white text-2xl"
              aria-label="LinkedIn"
              target="_blank"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-700 mt-6 pt-4 text-center text-sm">
        © {new Date().getFullYear()} HonestView. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
