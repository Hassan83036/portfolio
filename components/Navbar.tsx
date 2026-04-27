"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiMenu, FiX, FiDownload } from "react-icons/fi";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[rgba(5,10,15,0.95)] backdrop-blur-xl border-b border-[#1A2A3A]"
          : "bg-transparent"
      }`}
    >
      <div className="container-custom py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-9 h-9 border border-[#00C8FF] flex items-center justify-center text-[#00C8FF] font-display font-bold text-sm clip-hex group-hover:bg-[rgba(0,200,255,0.1)] transition-all duration-300"
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            >
              SH
            </div>
            <div className="absolute inset-0 border border-[#0066FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-110"
              style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
            />
          </div>
          <span className="font-display text-[#E8F4FF] font-semibold text-sm tracking-wider hidden sm:block">
            SHAFI<span className="text-[#00C8FF]">.</span>DEV
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/Shafi_Ul_Hassan_CV.pdf"
            download
            className="btn-outline flex items-center gap-2 text-xs"
          >
            <FiDownload size={12} />
            Download CV
          </a>
          <Link href="/contact" className="btn-primary text-xs">
            Hire Me
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#00C8FF] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0D1621] border-t border-[#1A2A3A] px-6 py-6 flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link text-base ${pathname === link.href ? "active" : ""}`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/Shafi_Ul_Hassan_CV.pdf"
            download
            className="btn-outline flex items-center gap-2 text-xs w-fit"
          >
            <FiDownload size={12} />
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}
