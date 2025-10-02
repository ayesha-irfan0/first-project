import SectionTitle from "@/components/SectionTitle";

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <SectionTitle title="Contact Us" />
      <form className="mt-10 space-y-6">
        <input type="text" placeholder="Name" className="w-full p-3 border rounded" />
        <input type="email" placeholder="Email" className="w-full p-3 border rounded" />
        <textarea placeholder="Message" className="w-full p-3 border rounded h-32"></textarea>
        <button type="submit" className="px-6 py-3 bg-pink-500 text-white rounded">
          Send Message
        </button>
      </form>
    </div>
  );
}
