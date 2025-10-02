"use client";

import { useState } from "react";

export default function LoyaltyPage() {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <main className="pt-24 max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-8 text-pink-600">
        Loyalty & Rewards Program
      </h1>

      <p className="text-lg text-center mb-6">
        Earn points every time you book a service. Redeem them for exciting
        rewards like spa vouchers, free facials, and more.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="bg-pink-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">💅 Free Manicure</h2>
          <p>Earn 200 points and redeem for a relaxing manicure session.</p>
          <button
            onClick={() => setShowBooking(true)}
            className="mt-4 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
          >
            Book Service & Earn Points
          </button>
        </div>

        <div className="bg-pink-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">💆 Spa Voucher</h2>
          <p>Collect 500 points and enjoy a luxurious spa session.</p>
          <button
            onClick={() => setShowBooking(true)}
            className="mt-4 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
          >
            Book Service & Earn Points
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg w-full max-w-lg p-6 relative">
            <button
              onClick={() => setShowBooking(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              ✖
            </button>

            <h2 className="text-2xl font-bold mb-4 text-pink-600">
              Book a Service & Earn Points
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
