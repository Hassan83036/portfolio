"use client";
import { useState, useRef } from "react";
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiMapPin, FiSend, FiCheck } from "react-icons/fi";
import emailjs from "@emailjs/browser";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // EmailJS Configuration
    // Replace these strings with your actual EmailJS IDs from dashboard
    const SERVICE_ID = "service_0u3m29u"; // Example ID
    const TEMPLATE_ID = "template_j55f0sq"; // Example ID
    const PUBLIC_KEY = "user_example_key"; // Example ID

    try {
      // If keys are placeholders, we simulate success for the demo
      if (SERVICE_ID.includes("example") || SERVICE_ID.includes("YOUR")) {
        setTimeout(() => {
          setStatus("sent");
          setForm({ name: "", email: "", subject: "", message: "" });
        }, 1500);
        return;
      }

      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          to_email: "shafiulhassan2030@gmail.com",
        },
        PUBLIC_KEY
      );

      if (result.status === 200) {
        setStatus("sent");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }
  };

  return (
    <div className="grid-bg pt-24">
      <div className="container-custom py-16">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">Contact</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#E8F4FF] mb-6">
            Let&apos;s Build<br />
            <span className="gradient-text">Something Great</span>
          </h1>
          <p className="text-[#4A6A8A] text-lg max-w-xl">
            Available for full-time roles and freelance projects. Drop a message and I&apos;ll get back to you within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              {
                icon: <FiMail size={16} />,
                label: "Email",
                value: "shafiulhassan2030@gmail.com",
                href: "mailto:shafiulhassan2030@gmail.com",
                color: "#00C8FF",
              },
              {
                icon: <FiPhone size={16} />,
                label: "Phone / WhatsApp",
                value: "+92 332 8083036",
                href: "tel:+923328083036",
                color: "#00FF9C",
              },
              {
                icon: <FiMapPin size={16} />,
                label: "Location",
                value: "Islamabad, Pakistan",
                href: "#",
                color: "#0066FF",
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex gap-4 bg-[#111B27] border border-[#1A2A3A] p-5 hover:border-[#00C8FF] transition-all duration-300 group"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{
                    color: item.color,
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}30`,
                    clipPath: 'polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)',
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A6A8A] mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-[#C8D8E8] text-sm group-hover:text-[#00C8FF] transition-colors">
                    {item.value}
                  </p>
                </div>
              </a>
            ))}

            {/* Social */}
            <div className="bg-[#111B27] border border-[#1A2A3A] p-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#4A6A8A] mb-4">Social Profiles</p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Hassan83036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#0D1621] border border-[#1A2A3A] text-xs font-mono text-[#4A6A8A] hover:text-[#00C8FF] hover:border-[#00C8FF] transition-all duration-300"
                  style={{ clipPath: 'polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)' }}
                >
                  <FiGithub size={14} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/shafi-ul-hassan-khan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 bg-[#0D1621] border border-[#1A2A3A] text-xs font-mono text-[#4A6A8A] hover:text-[#00C8FF] hover:border-[#00C8FF] transition-all duration-300"
                  style={{ clipPath: 'polygon(5px 0%, 100% 0%, calc(100% - 5px) 100%, 0% 100%)' }}
                >
                  <FiLinkedin size={14} />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Availability badge */}
            <div className="bg-[#111B27] border border-[#1A2A3A] p-5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#00FF9C] animate-pulse" />
                <span className="font-mono text-xs text-[#00FF9C]">Available for Work</span>
              </div>
              <p className="text-[#4A6A8A] text-sm">
                Open to full-time positions and exciting freelance projects globally.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-[#111B27] border border-[#1A2A3A] p-8">
              <p className="font-mono text-xs text-[#00C8FF] uppercase tracking-widest mb-6">Send a Message</p>

              {status === "sent" ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="w-16 h-16 rounded-full bg-[rgba(0,255,156,0.1)] border border-[#00FF9C] flex items-center justify-center mb-4">
                    <FiCheck size={28} className="text-[#00FF9C]" />
                  </div>
                  <h3 className="font-display text-[#E8F4FF] text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-[#4A6A8A] text-sm">
                    Thanks for reaching out. I&apos;ll respond within 24 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-outline mt-6 text-xs"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-[#4A6A8A] mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-widest text-[#4A6A8A] mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="form-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-[#4A6A8A] mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="Project enquiry / Job opportunity"
                      className="form-input"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-[#4A6A8A] mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell me about your project, timeline, and requirements..."
                      className="form-input resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend size={13} />
                        Send Message
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p className="text-red-400 text-sm font-mono text-center">
                      Something went wrong. Please email directly: shafiulhassan2030@gmail.com
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
