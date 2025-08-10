import React from "react";
import jhon from '../../assets/jhon.jpg'
import tripty from '../../assets/tripty.jpeg'
import jane from '../../assets/writting1.jpeg'

const AboutUs = () => {
  return (
    <div className="max-w-7xl pt-16
     mx-auto px-4 py-20">
      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-6">About Us</h1>
      <p className="text-lg text-gray-600 text-center max-w-3xl mx-auto mb-12">
        Welcome to <span className="font-semibold text-primary">Book store website</span>,
         go-to platform for exploring, reviewing, and discovering books from
        every genre. Our mission is to connect readers with stories that inspire,
        educate, and entertain.
      </p>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition">
          <h2 className="text-2xl text-gray-600 font-semibold mb-4">📚 Our Mission</h2>
          <p className="text-gray-600">
            To create a vibrant community of book lovers by offering curated book
            collections, top-rated reviews, and a seamless reading discovery
            experience.
          </p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition">
          <h2 className="text-2xl text-gray-600 font-semibold mb-4">🌟 Our Vision</h2>
          <p className="text-gray-600">
            To be the most trusted and loved platform for book discovery,
            connecting millions of readers with authors worldwide.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div>
        <h2 className="text-3xl font-bold text-center mb-10">Meet Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Tania Tripty", img:tripty, role: "Founder & CEO" },
            { name: "John Doe", img:jhon,role: "Content Manager" },
            { name: "Jane Smith",img:jane, role: "Community Manager" },
          ].map((member, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition text-center"
            >
              <div className="w-24 h-24 mx-auto rounded-full bg-gray-200 mb-4">
                <img className="rounded-full h-full w-full" src={member.img} alt="" />
              </div>
              <h3 className="text-lg text-gray-500 font-semibold">{member.name}</h3>
              <p className="text-gray-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
