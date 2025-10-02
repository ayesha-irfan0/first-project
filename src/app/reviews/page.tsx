"use client";
import { useState } from "react";

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
}

const allReviews: Review[] = [
  { id: 1, name: "Ayesha", rating: 5, comment: "Amazing service, loved the spa session!" },
  { id: 2, name: "Hira", rating: 4, comment: "Great manicure, very professional staff." },
  { id: 3, name: "Sara", rating: 5, comment: "Massage was so relaxing, highly recommend." },
  { id: 4, name: "Amna", rating: 3, comment: "Good service but waiting time was a bit long." },
  { id: 5, name: "Zainab", rating: 5, comment: "Best facial I’ve ever had!" },
  { id: 6, name: "Aliya", rating: 4, comment: "Hair styling was fantastic!" },
  { id: 7, name: "Mehak", rating: 5, comment: "Loved the staff and ambience." },
  { id: 8, name: "Fatima", rating: 5, comment: "Perfect lash extensions, will come again." },
  { id: 9, name: "Iqra", rating: 4, comment: "Nice experience overall." },
  { id: 10, name: "Laiba", rating: 5, comment: "Amazing packages and great offers!" },
];

export default function ReviewsPage() {
  const [visible, setVisible] = useState(4);

  const loadMore = () => {
    setVisible((prev) => prev + 3); // Har click pe 3 aur reviews dikhao
  };

  return (
    <main className="pt-24 max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-8">Client Reviews</h1>

      <div className="space-y-6">
        {allReviews.slice(0, visible).map((review) => (
          <div key={review.id} className="p-6 bg-pink-50 rounded-lg shadow">
            <h2 className="text-xl font-semibold">{review.name}</h2>

            {/* ⭐ Ratings */}
            <div className="flex space-x-1 text-yellow-500 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>{i < review.rating ? "★" : "☆"}</span>
              ))}
            </div>

            <p className="text-gray-700">{review.comment}</p>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      {visible < allReviews.length && (
        <div className="text-center mt-8">
          <button
            onClick={loadMore}
            className="px-6 py-3 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition"
          >
            Load More Reviews
          </button>
        </div>
      )}
    </main>
  );
}
