"use client";

import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="pt-24 max-w-7xl mx-auto px-4 space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-6">
        <h1 className="text-4xl font-bold">Welcome to Our Salon & Spa</h1>
        <p className="text-lg text-gray-600">
          Relax, Refresh, and Rejuvenate with our premium beauty and wellness services.
        </p>
        <Link
          href="/services"
          className="inline-block bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition"
        >
          Explore Services
        </Link>
      </section>

      {/* About Section */}
      <section id="about" className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-semibold mb-4">About Us</h2>
          <p className="text-gray-700">
            We provide a wide range of beauty and spa services with professional staff,
            luxurious products, and a relaxing environment.
          </p>
        </div>
        <Image
          src="/images/spa-about.jpg"
          alt="About Salon"
          width={500}
          height={350}
          className="rounded-lg"
        />
      </section>

          {/* Services Section */}
      <section id="services" className="space-y-6">
        <h2 className="text-2xl font-semibold text-center">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { src: "/images/nails.jpg", title: "Nail Care" },
            { src: "/images/massage.jpg", title: "Massage & Body" },
            { src: "/images/facials.jpg", title: "Facials" },
          ].map((service, i) => (
            <div
              key={i}
              className="bg-white shadow rounded-lg p-4 text-center"
            >
              <div className="relative w-full h-56"> {/* 👈 fixed same height for all */}
                <Image
                  src={service.src}
                  alt={service.title}
                  fill
                  className="rounded-md object-cover mx-auto"
                />
              </div>
              <h3 className="mt-3 font-medium">{service.title}</h3>
            </div>
          ))}
        </div>
      </section>


      {/* Shop Section */}
      <section id="shop" className="space-y-6">
        <h2 className="text-2xl font-semibold text-center">Shop Products</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white shadow rounded-lg p-4 text-center">
            <Image
              src="/images/shampoo.jpg"
              alt="Shampoo"
              width={300}
              height={200}
              className="rounded-md mx-auto"
            />
            <h3 className="mt-3 font-medium">Herbal Shampoo</h3>
            <p className="text-pink-600 font-bold">$15</p>
          </div>
          <div className="bg-white shadow rounded-lg p-4 text-center">
            <Image
              src="/images/cream.jpg"
              alt="Cream"
              width={300}
              height={200}
              className="rounded-md mx-auto"
            />
            <h3 className="mt-3 font-medium">Moisturizing Cream</h3>
            <p className="text-pink-600 font-bold">$25</p>
          </div>
          <div className="bg-white shadow rounded-lg p-4 text-center">
            <Image
              src="/images/oil.jpg"
              alt="Massage Oil"
              width={300}
              height={200}
              className="rounded-md mx-auto"
            />
            <h3 className="mt-3 font-medium">Aromatic Massage Oil</h3>
            <p className="text-pink-600 font-bold">$18</p>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="space-y-6">
        <h2 className="text-2xl font-semibold text-center">Client Reviews</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-100 rounded-lg p-6">
            <p>"Amazing service, very relaxing experience!"</p>
            <p className="mt-2 font-semibold">⭐⭐⭐⭐⭐ - Sarah K.</p>
          </div>
          <div className="bg-gray-100 rounded-lg p-6">
            <p>"Loved the facial treatment, my skin feels fresh."</p>
            <p className="mt-2 font-semibold">⭐⭐⭐⭐⭐ - Maria A.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="text-center space-y-6">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <p>Email: contact@salonspa.com | Phone: +123 456 7890</p>
        <Link
          href="/contact"
          className="inline-block bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
        >
          Get in Touch
        </Link>
      </section>
    </main>
  );
}
