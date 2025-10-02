"use client";

import { useState } from "react";

export default function ReferralPage() {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <main className="pt-24 max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Referral Program</h1>

      <p className="text-lg text-center mb-6">
        Invite your friends to our salon & wellness center and earn exclusive
        rewards! The more friends you refer, the more benefits you unlock.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <div className="bg-pink-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">🎁 Welcome Reward</h2>
          <p>When your friend books their first service, both of you get 10% off.</p>
        </div>
        <div className="bg-pink-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">💎 Loyalty Points</h2>
          <p>Earn 50 bonus points for every successful referral.</p>
        </div>
        <div className="bg-pink-100 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">🌸 Exclusive Gifts</h2>
          <p>Refer 5 friends and get a FREE spa facial or massage voucher.</p>
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-4 text-center">How It Works</h2>
      <ol className="list-decimal list-inside space-y-2 mb-8">
        <li>Share your unique referral link with friends.</li>
        <li>Your friend signs up and books their first service.</li>
        <li>You both enjoy discounts and rewards instantly!</li>
      </ol>

      <div className="text-center space-x-4">
        <button className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600">
          Get My Referral Link
        </button>

        <button
          onClick={() => setShowBooking(true)}
          className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
        >
          Book Service Now
        </button>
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
              Book a Service & Earn Referral Rewards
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
