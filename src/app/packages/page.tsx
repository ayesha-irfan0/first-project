"use client";

import { useState } from "react";
import Image from "next/image";

const packages = [
  {
    id: 1,
    title: "Basic Glow Package",
    description: "Includes facial, manicure & pedicure for a refreshing look.",
    image: "/images/packages/package1.jpg",
    price: "$50",
  },
  {
    id: 2,
    title: "Luxury Spa Package",
    description: "Relaxing body massage + aromatherapy + skin treatment.",
    image: "/images/packages/package2.jpg",
    price: "$120",
  },
  {
    id: 3,
    title: "Bridal Special Package",
    description: "Full bridal makeover with spa, hair, and nail services.",
    image: "/images/packages/package3.jpg",
    price: "$200",
  },
];

export default function PackagesPage() {
  const [selectedPackage, setSelectedPackage] = useState<null | number>(null);

  return (
    <main className="pt-24 max-w-6xl mx-auto px-6">
      <h1 className="text-4xl font-bold text-center text-pink-600 mb-12">
        Our Service Packages
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 hover:shadow-2xl transition"
          >
            <Image
              src={pkg.image}
              alt={pkg.title}
              width={400}
              height={250}
              className="w-full h-56 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-2">
                {pkg.title}
              </h2>
              <p className="text-gray-600 mb-4">{pkg.description}</p>
              <p className="text-pink-600 font-semibold mb-4">{pkg.price}</p>
              <button
                onClick={() => setSelectedPackage(pkg.id)}
                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedPackage !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
            <button
              onClick={() => setSelectedPackage(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-4 text-pink-600">
              Book {packages.find((p) => p.id === selectedPackage)?.title}
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <input
                type="date"
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
              <button
                type="submit"
                className="w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700"
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
