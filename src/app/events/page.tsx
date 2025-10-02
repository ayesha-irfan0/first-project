import Image from "next/image";

interface Event {
  id: number;
  title: string;
  date: string;
  description: string;
  image: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "Bridal Makeup Workshop",
    date: "October 20, 2025",
    description:
      "Learn professional bridal makeup techniques from our top artists.",
    image: "/images/events/event1.jpg",
  },
  {
    id: 2,
    title: "Spa & Wellness Open Day",
    date: "November 5, 2025",
    description:
      "Experience free mini spa treatments and explore our wellness offers.",
    image: "/images/events/event2.jpg",
  },
  {
    id: 3,
    title: "Holiday Glow Party",
    date: "December 15, 2025",
    description:
      "Celebrate the festive season with beauty packages, discounts, and fun activities.",
    image: "/images/events/event3.jpg",
  },
];

export default function EventsPage() {
  return (
    <main className="pt-24 max-w-6xl mx-auto px-6">
      <h1 className="text-4xl font-bold text-pink-600 mb-10 text-center">
        Upcoming Events
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white shadow-lg rounded-lg overflow-hidden border border-gray-200"
          >
            <Image
              src={event.image}
              alt={event.title}
              width={400}
              height={250}
              className="w-full h-52 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {event.title}
              </h3>
              <p className="text-sm text-pink-600 font-medium mb-2">
                {event.date}
              </p>
              <p className="text-gray-600">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
