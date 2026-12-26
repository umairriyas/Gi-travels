"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Facebook,
  Instagram,
  Youtube,
} from "lucide-react";
import logo from "../logo.jpeg";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Umrah Packages", href: "/umrah" },
  { name: "Hajj Packages", href: "/hajj" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const services = [
  "Visa Processing",
  "Air Ticket Booking",
  "Makkah & Madinah Hotels",
  "Ziyarat Tours",
  "Religious Guidance",
  "24/7 Group Assistance",
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-gradient-to-b from-emerald-950 to-slate-950 text-slate-300">
      {/* Top Newsletter & Brand Strip */}
      <div className="border-b border-emerald-900/60">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-white">
                Stay Updated on Upcoming Hajj & Umrah Departures
              </h2>
              <p className="mt-1 text-sm text-emerald-200/80">
                Get notified when new group dates and limited-seat packages are
                announced.
              </p>
            </div>

            <div className="w-full md:w-auto">
              {subscribed ? (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-900/60 px-4 py-3 text-sm font-medium text-emerald-200">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  Thank you! You&apos;ll hear from us soon.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full min-w-[240px] rounded-lg border border-emerald-800 bg-emerald-950/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-amber-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-amber-300"
                  >
                    Subscribe
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block rounded-lg bg-white p-2">
              <Image
                src={logo}
                alt="G.I. Travels"
                width={180}
                height={70}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Your trusted Hajj &amp; Umrah travel partner from Sri Lanka. We
              provide complete facilities, hotels near Haram in Makkah and
              Masjid an-Nabawi in Madinah, and caring guidance from start to
              finish.
            </p>
            <p className="text-xs font-medium text-amber-300">
              Experience Comfortable &amp; Quality Worship
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-amber-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {services.map((service) => (
                <li key={service} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-400">
              {/* CONFIRM phone number with client before publishing */}
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-slate-200">Phone / WhatsApp</p>
                  <a
                    href="tel:+94 77 621 8703"
                    className="transition-colors hover:text-amber-300"
                  >
                    +94 77 621 8703
                  </a>
                </div>
              </li>

              {/* CONFIRM email with client */}
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-slate-200">Email</p>
                  <a
                    href="mailto:info@gitravels.lk"
                    className="transition-colors hover:text-amber-300"
                  >
                    info@gitravels.lk
                  </a>
                </div>
              </li>

              {/* CONFIRM physical office address */}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-slate-200">Office</p>
                  <p>Sri Lanka</p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-slate-200">Office Hours</p>
                  <p>Mon – Sat: 9:00 AM – 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-emerald-900/60">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} G.I. Travels. All rights reserved.
            </p>

            <div className="flex items-center gap-4">
              <Link
                href="/privacy"
                className="text-xs text-slate-500 hover:text-slate-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-slate-500 hover:text-slate-300"
              >
                Terms &amp; Conditions
              </Link>

              {/* Social placeholders — replace href="#" with real profiles */}
              <div className="flex items-center gap-3 border-l border-slate-700 pl-4">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="text-slate-400 transition hover:text-amber-300"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  className="text-slate-400 transition hover:text-amber-300"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="YouTube"
                  className="text-slate-400 transition hover:text-amber-300"
                >
                  <Youtube className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
