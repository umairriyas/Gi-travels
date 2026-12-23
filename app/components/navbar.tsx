// app/components/navbar.tsx
"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import logo from "../logo.jpeg"; // logo.jpeg is in app/

// Static links
const links = [
  { name: "Home", href: "/" },
  { name: "Umrah", href: "/umrah" },
  { name: "Hajj", href: "/hajj" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="mb-8 border-b bg-white sticky top-0 z-50 shadow-sm">
      <div className="flex items-center justify-between mx-auto max-w-2xl px-4 sm:px-6 lg:max-w-7xl py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={logo}
            alt="G.I. Travels"
            width={240}
            height={200} // ← change 96 back to 200
            className="h-14 w-auto sm:h-16 md:h-20 object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden gap-6 lg:flex xl:gap-8 2xl:ml-16">
          {links.map((link) => (
            <div key={link.href}>
              {pathname === link.href ? (
                <Link
                  className="text-base xl:text-lg font-semibold text-primary border-b-2 border-primary pb-1"
                  href={link.href}
                >
                  {link.name}
                </Link>
              ) : (
                <Link
                  href={link.href}
                  className="text-base xl:text-lg font-semibold text-gray-600 transition duration-200 hover:text-primary hover:border-b-2 hover:border-primary pb-1"
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Right Side (CTA + Mobile Menu) */}
        <div className="flex items-center gap-4">
          {/* Contact CTA — replaces the old cart button */}
          <Link href="/contact" className="hidden sm:block">
            <Button variant="outline" size="icon" aria-label="Contact us">
              <Phone size={20} />
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <button onClick={toggleMobileMenu} className="lg:hidden p-2">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden px-4 pb-4">
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-base font-semibold ${
                  pathname === link.href ? "text-primary" : "text-gray-600"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
