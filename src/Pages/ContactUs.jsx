import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import contactImg from "../../src/assets/contactImg.jpg";

const ContactUs = () => {
  const form = useRef();
  const [isLoading, setIsLoading] = useState(false);
  const [messageSent, setMessageSent] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Using sendForm method of EmailJS with public key
    emailjs
      .sendForm(
        "service_pn3gwi3",      // Replace with your service ID
        "template_otb47qo",      // Replace with your template ID
        form.current,            // Reference to the form
        "8gjdjgqWd_2T9xPZI"        // Replace with your public key
      )
      .then(
        (result) => {
          console.log("Message sent successfully:", result.text);
          setIsLoading(false);
          setMessageSent(true);
        },
        (error) => {
          console.error("Error sending message:", error.text);
          setIsLoading(false);
          setMessageSent(false);
        }
      );
  };

  return (
    <div className="bg-gray-100 my-20 flex items-center justify-center px-4">
      <div className="max-w-6xl w-full bg-white shadow-lg rounded-lg p-8 flex flex-col lg:flex-row">
        {/* Contact Form */}
        <div className="lg:w-1/2 p-4">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">Contact Us</h1>
          <form ref={form} onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                id="name"
                required
                name="name"  // Name attribute is required for the form
                placeholder="Your Name"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                id="email"
                required
                name="email"  // Name attribute is required for the form
                placeholder="Your Email"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                id="message"
                required
                name="message"  // Name attribute is required for the form
                rows="4"
                placeholder="Your Message"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>
            <div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200"
              >
                {isLoading ? "Sending..." : "Send Message"}
              </button>
            </div>
            {messageSent !== null && (
              <div
                className={`mt-4 text-center ${messageSent ? "text-green-500" : "text-red-500"}`}
              >
                {messageSent ? "Message sent successfully!" : "Something went wrong. Please try again."}
              </div>
            )}
          </form>
        </div>

        {/* Contact Information */}
        <div className="lg:w-1/2 rounded-lg flex flex-col justify-center">
          <img src={contactImg} alt="Contact" />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
