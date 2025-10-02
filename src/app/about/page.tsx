import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="pt-24 max-w-6xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-pink-600 mb-8">
        About Us
      </h1>

      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Side - Image */}
        <div className="relative w-full h-[400px] rounded-lg overflow-hidden shadow-lg">
          <Image
            src="/images/spa-about.jpg"
            alt="Spa and Wellness Center"
            fill
            className="object-cover"
          />
        </div>

        {/* Right Side - Content */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Welcome to Our Spa & Wellness Center</h2>
          <p className="text-gray-600 mb-4">
            At our spa, we believe in providing a sanctuary where you can
            disconnect from the stress of everyday life and reconnect with your
            inner self. Our team of professionals is committed to delivering
            personalized care in a serene environment.
          </p>

          <p className="text-gray-600 mb-4">
            From soothing massages and revitalizing facials to luxury hair and
            nail treatments, we offer a complete range of beauty and wellness
            services. Every treatment is designed to relax your body, refresh
            your mind, and uplift your spirit.
          </p>

          <ul className="list-disc pl-6 text-gray-700 space-y-2">
            <li>🌸 Over 10 years of expertise in beauty & wellness</li>
            <li>💆 Certified professionals with personalized care</li>
            <li>🧖 Premium quality organic products</li>
            <li>🏆 Award-winning spa services trusted by our clients</li>
          </ul>
        </div>
      </div>

      {/* Mission & Vision Section */}
      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold text-pink-600 mb-6">Our Mission & Vision</h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
          Our mission is to provide holistic wellness solutions that nurture
          both beauty and well-being. We envision a world where self-care is not
          a luxury but a way of life. Our spa is your escape from the ordinary —
          a space where tranquility meets transformation.
        </p>
      </div>
    </main>
  );
}
