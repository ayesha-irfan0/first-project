"use client";
import { useState } from "react";
import Image from "next/image";

interface Post {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

const posts: Post[] = [
  {
    id: 1,
    title: "Top 5 Skincare Tips for Glowing Skin",
    date: "September 10, 2025",
    excerpt:
      "Discover essential skincare routines that will keep your skin fresh, radiant, and youthful all year round.",
    content:
      "Discover essential skincare routines that will keep your skin fresh, radiant, and youthful all year round. Start with cleansing twice daily, followed by hydration using serums and moisturizers. Don’t forget sunscreen every morning, and exfoliate weekly to remove dead skin cells. For glowing skin, consistency is the key!",
    image: "/images/blog/blog1.jpg",
  },
  {
    id: 2,
    title: "Why Self-Care Is the Best Investment",
    date: "October 2, 2025",
    excerpt:
      "Taking time for yourself improves both your mental health and your overall lifestyle. Here’s how.",
    content:
      "Taking time for yourself improves both your mental health and your overall lifestyle. Self-care includes rest, meditation, skincare, and doing what you love. It reduces stress, improves productivity, and builds self-confidence. Investing in self-care means investing in your future well-being.",
    image: "/images/blog/blog2.jpg",
  },
  {
    id: 3,
    title: "Haircare Trends You Need to Know",
    date: "October 15, 2025",
    excerpt:
      "From natural oils to salon treatments, here are the hottest haircare trends of the season.",
    content:
      "From natural oils to salon treatments, here are the hottest haircare trends of the season. Scalp health is the new priority, with scalp serums and massages becoming popular. Natural oils like argan and coconut are making a comeback. Meanwhile, hair glossing treatments and heat-free styling are trending in salons worldwide.",
    image: "/images/blog/blog3.jpg",
  },
];

export default function BlogPage() {
  const [expandedPost, setExpandedPost] = useState<number | null>(null);

  return (
    <main className="pt-24 max-w-6xl mx-auto px-6">
      <h1 className="text-4xl font-bold text-pink-600 mb-10 text-center">
        Beauty Journal
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl transition"
          >
            <Image
              src={post.image}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-52 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {post.title}
              </h3>
              <p className="text-sm text-pink-600 font-medium mb-2">
                {post.date}
              </p>

              {/* Show excerpt or full content */}
              <p className="text-gray-600 mb-4">
                {expandedPost === post.id ? post.content : post.excerpt}
              </p>

              <button
                onClick={() =>
                  setExpandedPost(expandedPost === post.id ? null : post.id)
                }
                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
              >
                {expandedPost === post.id ? "Show Less" : "Read More"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
