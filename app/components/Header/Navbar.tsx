"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, useCallback } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

// ─── Nav Data ──────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "/company",
    children: [
      { label: "Our Services", href: "/company/our-services" },
      { label: "Our Clients", href: "/company/our-clients" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Punch & Die Storage Cabinet (PDC)", href: "/products/punch-die-storage-cabinet" },
      { label: "Material Handling Pallets", href: "/products/material-handling-pallets" },
      { label: "Punch Inspection Kits", href: "/products/punch-inspection-kits" },
      { label: "Punch Polishing Kits", href: "/products/punch-polishing-kits" },
      { label: "Clean Room Furniture", href: "/products/clean-room-furniture" },
      { label: "Process Machinery and Equipments", href: "/products/process-machinery-equipments" },
    ],
  },
  { label: "Events", href: "/events" },
  { label: "Career", href: "/career" },
  { label: "Contact Us", href: "/contact" },
];

// ─── Dropdown Item ─────────────────────────────────────────────────────────

function DropdownMenu({ items }: { items: NonNullable<NavItem["children"]> }) {
  return (
    <ul
      role="menu"
      className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-100 shadow-lg rounded-sm z-50 py-1"
    >
      {items.map((item) => (
        <li key={item.href} role="none">
          <Link
            href={item.href}
            role="menuitem"
            className="block px-4 py-2 text-sm text-gray-700 hover:bg-lime-500 hover:text-white transition-colors duration-150"
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ─── Desktop Nav Item ──────────────────────────────────────────────────────

function NavItemDesktop({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  const handleMouseEnter = () => setOpen(true);
  const handleMouseLeave = () => setOpen(false);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const navContent = (
    <>
      {item.label}
      {item.children && (
        <ChevronDown
          size={13}
          strokeWidth={2.5}
          className={`ml-0.5 transition-transform duration-200 ${open ? "rotate-180 text-lime-500" : "text-gray-500"
            }`}
        />
      )}
      <span className="absolute bottom-0 left-3 right-3 h-[3px] bg-lime-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
    </>
  );

  const navClass =
    "flex items-center gap-0.5 px-3 py-7 text-[15px] font-bold text-gray-900 hover:text-lime-500 transition-colors duration-200 whitespace-nowrap group";

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {item.children ? (
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-haspopup="true"
          aria-expanded={open}
          className={navClass}
        >
          {navContent}
        </button>
      ) : (
        <Link href={item.href} className={navClass}>
          {navContent}
        </Link>
      )}

      {item.children && open && <DropdownMenu items={item.children} />}
    </li>
  );
}

// ─── Mobile Nav Item ───────────────────────────────────────────────────────

function NavItemMobile({
  item,
  onClose,
}: {
  item: NavItem;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <li className="border-b border-gray-100 last:border-0">
      {item.children ? (
        <>
          <button
            onClick={() => setOpen((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3 text-[14px] font-medium text-gray-800 hover:text-lime-500 hover:bg-lime-50 transition-colors duration-150"
            aria-expanded={open}
          >
            {item.label}
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${open ? "rotate-180 text-lime-500" : "text-gray-400"
                }`}
            />
          </button>
          {open && (
            <ul className="bg-gray-50 border-t border-gray-100">
              {item.children.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={onClose}
                        className="block px-8 py-2.5 text-[13px] text-gray-600 hover:text-lime-500 hover:bg-lime-50 transition-colors duration-150"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <Link
          href={item.href}
          onClick={onClose}
          className="block px-4 py-3 text-[14px] font-medium text-gray-800 hover:text-lime-500 hover:bg-lime-50 transition-colors duration-150"
        >
          {item.label}
        </Link>
      )}
    </li>
  );
}

// ─── Main Navbar ───────────────────────────────────────────────────────────

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const [isSticky, setIsSticky] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`
    fixed
    left-0
    w-full
    z-50
    transition-all
    duration-300
    ${isSticky
            ? "top-0"
            : "top-8"
          }
  `}
      >
        <div className="max-w-7xl mx-auto bg-white border-2 border-lime-300 rounded-lg shadow-lg px-6 flex items-center justify-between">
          {/* ── Logo ───────────────────────────────────────────────────── */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 py-1"
            aria-label="Industry - Factory & Industrial home"
          >
            {/* Logo image — replace src when actual asset is available */}
            <div className="relative w-40 sm:w-48 md:w-56 lg:w-60 h-14 sm:h-16">
              <Image
                src="/allied-logo.png"
                alt="Allied Engineering Works"
                fill
                priority
                className="object-contain"
              />
            </div>
          </Link>

          {/* ── Desktop Nav ────────────────────────────────────────────── */}
          <ul
            role="menubar"
            aria-label="Site navigation"
            className="hidden lg:flex items-center"
          >
            {NAV_ITEMS.map((item) => (
              <NavItemDesktop key={item.label} item={item} />
            ))}
          </ul>

          {/* ── CTA + Hamburger ────────────────────────────────────────── */}
          <div className="flex items-center gap-3">
            {/* GET A QUOTE — desktop only */}
            <Link
              href="/contact"
              className="hidden lg:inline-flex rounded-md items-center gap-2 bg-lime-500 hover:bg-lime-600 active:bg-lime-700 text-white text-[13px] font-bold uppercase tracking-wider px-5 py-4 transition-colors duration-200 whitespace-nowrap"
            >
              Get A Quote
            </Link>

            {/* Hamburger — mobile/tablet only */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-lime-500 hover:bg-lime-50 transition-colors duration-150"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Menu ──────────────────────────────────────────────── */}
        <div
          id="mobile-menu"
          aria-hidden={!mobileOpen}
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
            } bg-white border-t border-gray-100 shadow-lg`}
        >
          <ul role="menu" className="py-1">
            {NAV_ITEMS.map((item) => (
              <NavItemMobile
                key={item.label}
                item={item}
                onClose={closeMobile}
              />
            ))}
          </ul>

          {/* Mobile CTA */}
          <div className="px-4 pb-4 pt-2">
            <Link
              href="/contact"
              onClick={closeMobile}
              className="block w-full text-center bg-lime-500 hover:bg-lime-600 text-white text-[13px] font-bold uppercase tracking-wider py-3 transition-colors duration-200"
            >
              Get A Quote
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
