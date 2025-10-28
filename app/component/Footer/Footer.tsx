import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-surface text-primary py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left side: Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4 text-foreground">
            Immaculate Heart Hospital
          </h2>
          <p className="text-primary/80 mb-2">
            18 Immaculate Heart Avenue, Nkpor, Idemili North L.G.A, Anambra
            State
          </p>
          <p className="text-primary/80">Email: info@immaculatehospital.org</p>
          <p className="text-primary/80">Phone: +234 800 123 4567</p>

          {/* Social Media Icons */}
          <div className="flex space-x-4 mt-6">
            <Link
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-background rounded-full text-surface hover:bg-secondary hover:text-surface transition"
            >
              <FaFacebookF />
            </Link>
            <Link
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-background rounded-full text-surface hover:bg-secondary hover:text-surface transition"
            >
              <FaTwitter />
            </Link>
            <Link
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-background rounded-full text-surface hover:bg-secondary hover:text-surface transition"
            >
              <FaInstagram />
            </Link>
            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-background rounded-full text-surface hover:bg-secondary hover:text-surface transition"
            >
              <FaLinkedinIn />
            </Link>
          </div>
        </div>

        {/* Right side: Contact Form */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">
            Contact Us
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 rounded-md bg-background text-surface focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 rounded-md bg-background text-surface focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="w-full px-4 py-2 rounded-md bg-background text-surface focus:outline-none focus:ring-2 focus:ring-secondary"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-secondary hover:bg-foreground hover:text-background text-surface font-semibold py-2 px-4 rounded-md transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 border-t border-primary/30 pt-6 text-center text-primary/70 text-sm">
        © {new Date().getFullYear()} Immaculate Heart Hospital. All rights
        reserved.
      </div>
    </footer>
  );
}
