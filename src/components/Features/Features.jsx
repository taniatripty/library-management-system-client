import React from "react";

const Features = () => (
  <section className="max-w-7xl mx-auto px-4 py-16">
    <h2 className="text-4xl font-bold text-center text-gray-500 mb-12">
      Why Choose Our Library System?
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-xl text-gray-800 font-semibold mb-4">Real-Time Inventory</h3>
        <p className="text-gray-500">
          Instantly track book availability to prevent double bookings and confusion.
        </p>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-xl text-gray-800 font-semibold mb-4">User-Friendly Interface</h3>
        <p className="text-gray-500">
          Intuitive design ensures smooth borrowing, returning, and searching for books.
        </p>
      </div>
      <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-xl text-gray-800 font-semibold mb-4">Automated Notifications</h3>
        <p className="text-gray-600">
          Automated reminders help users keep track of due dates and avoid overdue books.
        </p>
      </div>
    </div>
  </section>
);

export default Features;
