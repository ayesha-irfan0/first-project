"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-pink-600">
          Spa&Salon
        </Link>

        {/* Links */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/events">Events</Link></li>
          <li><Link href="/referral">Referral</Link></li>
          <li><Link href="/loyalty">Loyalty</Link></li>
          <li><Link href="/reviews">Reviews</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/faq">FAQ</Link></li>
        <li><Link href="/contact">Contact</Link></li>
          <li><Link href="/terms">Terms</Link></li>

          <li><Link href="/packages">Packages</Link></li>
        </ul>

        {/* Mobile Menu Button (future toggle if needed) */}
        <button className="md:hidden text-gray-700">
          ☰
        </button>
      </nav>
    </header>
  );
}
