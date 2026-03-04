import React from 'react'
import { CiLocationOn } from "react-icons/ci";
import { MdCall } from "react-icons/md";
import { MdOutlineMail } from "react-icons/md";
import Header from '../Components/Header';

function Contact() {
  return (
    <>
    <Header/>
     <section className="max-w-6xl mx-auto px-6 py-16">

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold">Contact Us</h2>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          Have a question, feedback, or just want to say hello? We’re always happy
          to hear from you. Reach out using the details below or send a message directly!
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">

        {/* Address */}
        <div className="flex items-center gap-4 p-6 bg-white shadow rounded-lg">
          <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-full text-xl">
            <CiLocationOn />
          </div>
          <p className="text-gray-700">
            123 Main Street, Apt 4B,<br />
            Kochi, Kerala
          </p>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-4 p-6 bg-white shadow rounded-lg">
          <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-full text-xl">
            <MdCall />
          </div>
          <p className="text-gray-700">+91 98765 43210</p>
        </div>

        {/* Email */}
        <div className="flex items-center gap-4 p-6 bg-white shadow rounded-lg">
          <div className="w-12 h-12 flex items-center justify-center bg-red-100 rounded-full text-xl">
            <MdOutlineMail />
          </div>
          <p className="text-gray-700">bookstore@gmail.com</p>
        </div>

      </div>

      {/* Form + Map */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

        {/* Contact Form */}
        <div className="bg-white p-8 shadow rounded-lg">
          <h3 className="text-xl font-semibold mb-6">Send a Message</h3>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full mb-4 p-3 rounded bg-gray-100 outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full mb-4 p-3 rounded bg-gray-100 outline-none"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full mb-4 p-3 rounded bg-gray-100 outline-none"
          ></textarea>

          <button className="bg-amber-700 text-white px-6 py-2 rounded hover:bg-amber-900 transition">
            Send Message
          </button>
        </div>

        {/* Map */}
        <div className="w-full h-107 rounded-lg overflow-hidden shadow">
          <iframe
            title="map"
            className="w-full h-full border-0"
            src="https://www.google.com/maps?q=kochi&output=embed"
            loading="lazy"
          ></iframe>
        </div>

      </div>

    </section>

    </>
  )
}

export default Contact