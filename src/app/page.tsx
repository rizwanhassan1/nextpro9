"use client";
import React, { useEffect, useState } from "react";

const HomePage = () => {
  const [activeSection, setActiveSection] = useState("home");

  // Scroll spy for active section highlight
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "products", "about", "contact"];
      const scrollPosition = window.scrollY + 150; // offset for navbar height

      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sections[i]);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="scroll-smooth">
      {/* Navbar */}
      <header className="bg-white shadow sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-blue-600">RIZWAN STORE</h1>
          <div className="space-x-6">
            {["home", "products", "about", "contact"].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`${
                  activeSection === id
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700"
                } hover:text-blue-600`}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        </nav>
      </header>

      {/* Hero Section (Home) */}
      <section id="home" className="bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-4 text-blue-500">Welcome to My Online Store I AM RIZWAN HASSAN</h2>
          <p className="text-lg text-gray-600 mb-6">
            Shop the best products at unbeatable prices
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700">
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h3 className="text-2xl font-bold mb-8 text-center">Featured Products</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="bg-gray-50 shadow rounded-lg p-4 hover:shadow-lg transition"
              >
                <img
                  src={`https://picsum.photos/300/200?random=${item}`}
                  alt="Product"
                  className="rounded mb-4 w-full h-40 object-cover"
                />
                <h4 className="font-semibold text-lg">Product {item}</h4>
                <p className="text-gray-600">$ {(item * 10).toFixed(2)}</p>
                <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-6">About Us</h3>
          <p className="text-gray-700 leading-relaxed">
            MyStore is your one-stop destination for all your shopping needs. We
            provide top-quality products at affordable prices with fast delivery.
            Our mission is to make online shopping easy, secure, and enjoyable
            for everyone.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <h3 className="text-3xl font-bold mb-6 text-center">Contact Us</h3>
          <form className="max-w-2xl mx-auto space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded"
            />
            <textarea
              placeholder="Your Message"
              className="w-full p-3 border rounded h-32"
            />
            <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center">
        <p>© {new Date().getFullYear()} MyStore. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
