import SectionTitle from "@/components/SectionTitle";

export default function NewsletterPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <SectionTitle title="Newsletter Signup" />
      <form className="mt-8 flex gap-4">
        <input type="email" placeholder="Your email" className="flex-1 p-3 border rounded" />
        <button className="px-6 py-3 bg-pink-500 text-white rounded">Subscribe</button>
      </form>
    </div>
  );
}
