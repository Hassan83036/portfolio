import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="border-t border-[#1A2A3A] bg-[#050A0F]">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display text-[#E8F4FF] font-bold text-xl mb-3">
              SHAFI<span className="text-[#00C8FF]">.</span>DEV
            </div>
            <p className="text-[#4A6A8A] text-sm leading-relaxed">
              Full Stack Developer specialising in PHP Laravel &amp; React.js. Building scalable web applications from Islamabad, Pakistan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-mono text-[#00C8FF] text-xs uppercase tracking-widest mb-4">Navigation</p>
            <div className="flex flex-col gap-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Me" },
                { href: "/projects", label: "Projects" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[#4A6A8A] hover:text-[#00C8FF] transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[#00C8FF] text-xs uppercase tracking-widest mb-4">Get in Touch</p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:shafiulhassan2030@gmail.com"
                className="flex items-center gap-2 text-[#4A6A8A] hover:text-[#00C8FF] transition-colors text-sm"
              >
                <FiMail size={14} />
                shafiulhassan2030@gmail.com
              </a>
              <a
                href="tel:+923328083036"
                className="flex items-center gap-2 text-[#4A6A8A] hover:text-[#00C8FF] transition-colors text-sm"
              >
                <FiPhone size={14} />
                +92 332 8083036
              </a>
              <div className="flex gap-3 mt-2">
                <a
                  href="https://github.com/Hassan83036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-[#1A2A3A] flex items-center justify-center text-[#4A6A8A] hover:text-[#00C8FF] hover:border-[#00C8FF] transition-all duration-300"
                  style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
                >
                  <FiGithub size={15} />
                </a>
                <a
                  href="https://www.linkedin.com/in/shafi-ul-hassan-khan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 border border-[#1A2A3A] flex items-center justify-center text-[#4A6A8A] hover:text-[#00C8FF] hover:border-[#00C8FF] transition-all duration-300"
                  style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
                >
                  <FiLinkedin size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="hr-glow mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[#4A6A8A] text-xs font-mono">
            © {new Date().getFullYear()} Shafi Ul Hassan. All rights reserved.
          </p>
          <p className="text-[#4A6A8A] text-xs font-mono">
            Islamabad, Pakistan 🇵🇰
          </p>
        </div>
      </div>
    </footer>
  );
}
