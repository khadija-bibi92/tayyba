"use client";
import Image from "next/image";
import Link from "next/link";

export default function TravelExplorer() {
  return (
    <main className="bg-gradient-to-b from-blue-50 to-white text-gray-900">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-extrabold text-blue-600 italic">✈ Travel Explorer</h1>
          <ul className="flex gap-8 text-lg italic">
            <li><Link href="#home" className="hover:text-blue-500">Home</Link></li>
            <li><Link href="#about" className="hover:text-blue-500">About</Link></li>
            <li><Link href="#services" className="hover:text-blue-500">Services</Link></li>
            <li><Link href="#contact" className="hover:text-blue-500">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section (Main Banner) */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image src="/t1.jpg" alt="Travel Banner" layout="fill" objectFit="cover" className="z-[-1] brightness-75" />
        <div className="bg-black/40 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold italic mb-6">Explore The World With Us</h2>
          <p className="text-xl italic">Find your dream destinations and unforgettable journeys.</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-blue-600 mb-8">About Us</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto">
          Travel Explorer is your trusted travel partner. We help you plan amazing trips, 
          book hotels, and explore the world’s most beautiful destinations.  
          Whether you want mountains, beaches, or cities – we’ve got you covered.
        </p>
      </section>

      {/* Services + 2 Pictures */}
      <section id="services" className="container mx-auto py-20">
        <h2 className="text-4xl font-bold italic text-blue-600 text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Pic 1 */}
          <Image src="/t1.jpg" alt="Travel Destination 1" width={600} height={400} className="rounded-2xl shadow-lg" />
          <div className="space-y-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🌍 World Tours</h3>
              <p className="italic text-gray-700">Plan your journey across continents with guided tours.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🏖 Beach Holidays</h3>
              <p className="italic text-gray-700">Relax on sandy beaches with our all-inclusive packages.</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
          <div className="space-y-6">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🏔 Mountain Adventures</h3>
              <p className="italic text-gray-700">Enjoy trekking, hiking, and thrilling mountain experiences.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold italic">🏨 Hotel Booking</h3>
              <p className="italic text-gray-700">Find the best hotels at affordable prices worldwide.</p>
            </div>
          </div>
          {/* Pic 2 */}
          <Image src="/t2.jpg" alt="Travel Destination 2" width={600} height={400} className="rounded-2xl shadow-lg" />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-blue-600 mb-8">Contact Us</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Ready to book your next trip? Reach out to us today and we’ll make it happen.
        </p>
        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-4">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-blue-600 text-white w-full py-3 rounded-full hover:bg-blue-700 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 py-6 text-center text-white">
        <p className="italic">© 2025 Travel Explorer. Discover the World ✈</p>
      </footer>
    </main>
  );
}
