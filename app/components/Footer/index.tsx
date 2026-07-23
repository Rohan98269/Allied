"use client";
import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react';
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaGooglePlusG
} from "react-icons/fa6";

// Semantic constants for simple maintenance
const COMPANY_LINKS = [
  { label: 'About Us', href: '/contact' },
  { label: 'Our Clients', href: '/company/our-clients' },
  { label: 'Events', href: '/events' },
  { label: 'Career', href: '/career' },
  { label: 'Downloads', href: '/' },
];

const USEFUL_LINKS = [
   { label: "Punch & Die Storage Cabinet (PDC)", href: "/products/punch-die-storage-cabinet" },
      { label: "Material Handling Pallets", href: "/products/material-handling-pallets" },
      { label: "Punch Inspection Kits", href: "/products/punch-inspection-kits" },
      { label: "Punch Polishing Kits", href: "/products/punch-polishing-kits" },
      { label: "Clean Room Furniture", href: "/products/clean-room-furniture" },
      { label: "Process Machinery and Equipments", href: "/products/process-machinery-equipments" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#1a1a1a] text-gray-400 overflow-hidden font-sans select-none">

      {/* Abstract geometric watermark backgrounds exactly like reference image */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]" aria-hidden="true">
        <div className="absolute top-10 left-[10%] w-0 h-0 border-l-[100px] border-l-transparent border-b-[150px] border-b-white border-r-[100px] border-r-transparent" />
        <div className="absolute bottom-10 right-[20%] w-0 h-0 border-l-[150px] border-l-transparent border-t-[200px] border-t-white border-r-[150px] border-r-transparent" />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Column 1: Company Info Links */}
          <div className="lg:col-span-2">
            <h2 className="text-white font-bold text-lg mb-6 tracking-wide">Company</h2>
            <ul className="space-y-3.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sm hover:text-white transition-colors duration-200"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-500 mr-2 transform group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Useful Links */}
          <div className="lg:col-span-2">
            <h2 className="text-white font-bold text-lg mb-6 tracking-wide">Useful Link</h2>
            <ul className="space-y-3.5">
              {USEFUL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center text-sm hover:text-white transition-colors duration-200"
                  >
                    <ChevronRight className="w-3 h-3 text-gray-500 mr-2 transform group-hover:translate-x-1 transition-transform" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-white font-bold text-lg mb-6 tracking-wide">Contact us</h2>

            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-gray-500 shrink-0 mt-1" />
              <div className="text-sm">
                <span className="block text-gray-400 font-semibold uppercase text-xs tracking-wider mb-0.5">Address</span>
                <p className="leading-relaxed text-gray-300">
                  Unit No-17, Param Industrial Estate, Naikpada, Waliv, Vasai, (East) Dist-Palghar Mumbai - 401 208, Maharashtra, India
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-5 h-5 text-gray-500 shrink-0 mt-1" />
              <div className="text-sm">
                <span className="block text-gray-400 font-semibold uppercase text-xs tracking-wider mb-0.5">Phone</span>
                <p className="text-gray-300">+91 - 8446064301 / 7276057444</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-5 h-5 text-gray-500 shrink-0 mt-1" />
              <div className="text-sm">
                <span className="block text-gray-400 font-semibold uppercase text-xs tracking-wider mb-0.5">Email</span>
                <a href="mailto:info@example.com" className="text-gray-300 hover:text-white transition-colors">
                  allied@alliedworld.in / allied.engg@alliedworld.in
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Newsletter Subscription & Socials */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <h2 className="text-white font-bold text-lg mb-5 tracking-wide">Subscribe To Our Newsletter</h2>
              <p className="text-sm leading-relaxed text-gray-400 mb-6">
                We, Allied, have developed core competency in manufacturing pharmaceutical equipment. Incepted in the year 2006, we have been able to gain tremendous reputation among our customers due to the unmatched quality standards of our products & services.
              </p>

              {/* Inline dynamic Form field wrapper */}
              <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row items-stretch gap-3 mb-6">
                <div className="relative flex-grow">
                  <input
                    type="email"
                    placeholder="Your Email Id"
                    required
                    className="w-full bg-transparent text-white placeholder-gray-500 border border-gray-700 rounded-full py-3 px-6 text-sm focus:outline-none focus:border-lime-400 transition-colors"
                    aria-label="Email address for newsletter"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-lime-500 hover:bg-[#e09b2e] text-white font-bold text-sm px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all active:scale-[0.98] shrink-0 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Structured Social Icon Row */}
            <div className="flex items-center gap-2.5">
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#3b5998] text-white rounded-full hover:opacity-90 transition-opacity" aria-label="Facebook">
                <FaFacebookF size={24} color="#000000" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#ea4335] text-white rounded-full hover:opacity-90 transition-opacity" aria-label="Google Plus">
                <span className="text-xs font-bold font-serif -mt-0.5">G+</span>
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#0077b5] text-white rounded-full hover:opacity-90 transition-opacity" aria-label="LinkedIn">
                <FaLinkedinIn size={24} color="#000000" className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#c13584] text-white rounded-full hover:opacity-90 transition-opacity" aria-label="Instagram">
                <FaInstagram size={24} color="#000000" className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 flex items-center justify-center bg-[#1da1f2] text-white rounded-full hover:opacity-90 transition-opacity" aria-label="Twitter">
                <FaXTwitter size={24} color="#000000" className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* ================= Bottom Copyright Bar ================= */}
      <div className="border-t border-gray-800/60 bg-[#151515]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-gray-500">
          <p className="text-center sm:text-left">
            Copyright © 2017 <span className="text-gray-400">Allied World</span> . all rights reserved.
          </p>
          <div className="flex items-center gap-2.5 divide-x divide-gray-800">
            {/* <Link href="/about" className="hover:text-gray-300 transition-colors">About</Link>
            <Link href="/help-desk" className="pl-2.5 hover:text-gray-300 transition-colors">Help Desk</Link>
            <Link href="/privacy" className="pl-2.5 hover:text-gray-300 transition-colors">Privacy Policy</Link> */}
          </div>
        </div>
      </div>

    </footer>
  );
}
