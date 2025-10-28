// components/Nav.tsx (or .jsx)
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

type NavItem = {
  title: string;
  url: string;
};

const navItems: Array<NavItem> = [
  { title: "Home", url: "/" },
  { title: "About", url: "/about" },
  { title: "Services", url: "/services" },
  { title: "Event", url: "/events" },
  { title: "Careers", url: "/careers" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-100 text-black sticky top-0 w-full z-50 drop-shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 w-13 h-12">
          <Image src="/logo.f070bcd462fd23c7477a_1.jpg" alt="Logo" width={80} height={20} priority />
        </Link>

        {/* Hamburger button (mobile) */}
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {isOpen ? (
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>

        {/* Menu Items */}
        <ul
          className={`
            absolute top-full inset-x-0 bg-gray-100 border-t border-gray-200
            transition-max-h duration-300 ease-in-out overflow-hidden
            ${isOpen ? "max-h-60" : "max-h-0"}
            md:static md:max-h-full md:flex md:space-x-6 md:border-0 md:bg-transparent md:overflow-visible
          `}
        >
          {navItems.map(({ title, url }) => {
            const isActive = url === pathname;
            return (
              <li key={url} className="md:my-0 my-2">
                <Link
                  href={isActive ? "#" : url}
                  className={`
                    block px-4 py-2 rounded-md font-medium
                    ${
                      isActive
                        ? "bg-[rgb(115,171,199)] text-white"
                        : "text-gray-700 hover:bg-gray-200"
                    }
                  `}
                  onClick={() => setIsOpen(false)}
                >
                  {title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
