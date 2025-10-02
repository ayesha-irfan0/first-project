import Image from "next/image";

export default function ServicesPage() {
  const services = [
    {
      title: "Hair",
      description: "Professional hair styling, coloring, and treatments.",
      image: "/images/hair.jpg",
    },
    {
      title: "Nails",
      description: "Manicure, pedicure, and nail art with premium products.",
      image: "/images/nails.jpg",
    },
    {
      title: "Lashes & Brows",
      description: "Get perfectly shaped brows and voluminous lashes.",
      image: "/images/lashes.jpg",
    },
    {
      title: "Facials",
      description: "Relax with rejuvenating facials tailored for your skin.",
      image: "/images/facials.jpg",
    },
    {
      title: "Massage & Body",
      description: "Therapeutic massages and body care for deep relaxation.",
      image: "/images/massage.jpg",
    },
  ];

  return (
    <main className="pt-24 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-bold mb-8 text-pink-600">Our Services</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition"
          >
            <div className="relative w-full h-48">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {service.title}
              </h2>
              <p className="text-gray-600">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
