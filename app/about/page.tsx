import Image from "next/image";
import { FiDownload, FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

const experience = [
  {
    title: "PHP Laravel Developer",
    company: "ITshifts Technologies",
    period: "Jan 2026 — Present",
    color: "#00C8FF",
    bullets: [
      "Building scalable web applications, dashboards, and custom business systems using Laravel.",
      "Developing and integrating REST APIs for web applications and third-party services.",
      "Working deeply with Laravel core architecture including controllers, views, routes, middleware, validation, and config files.",
      "Using Git for version control, branch management, and collaboration with development teams.",
      "Managing project packages and dependencies with Composer while following clean coding practices.",
    ],
  },
  {
    title: "PHP Laravel Developer",
    company: "StarCloud Technologies",
    period: "Jan 2023 — Jan 2026",
    color: "#0066FF",
    bullets: [
      "Designed and developed dynamic and responsive web applications using PHP and Laravel.",
      "Integrated third-party APIs to extend application functionality and improve workflows.",
      "Handled MySQL database design, optimisation, and data management for reliable performance.",
      "Resolved technical issues, improved application stability, and supported timely project delivery.",
      "Collaborated with teams and clients for requirement discussion, implementation, and support.",
    ],
  },
  {
    title: "React Developer",
    company: "Expert Tech",
    period: "2 Years — Project-based",
    color: "#00FF9C",
    bullets: [
      "Built responsive user interfaces, reusable components, and API-connected frontends.",
      "Improved user experience and application performance across real-world web projects.",
    ],
  },
];

const education = [
  {
    degree: "BS Computer Science",
    school: "Virtual University of Pakistan",
    period: "2021 — 2025",
  },
  {
    degree: "Web Development Diploma",
    school: "ICP Institute Rawalpindi",
    period: "2023",
  },
  {
    degree: "FSc Pre-Engineering",
    school: "",
    period: "2020 — 2022",
  },
];

const allSkills = [
  "PHP", "Laravel", "React.js", "Next.js", "JavaScript", "TypeScript",
  "HTML5", "CSS3", "Bootstrap", "Tailwind CSS",
  "MySQL", "Database Design & Optimisation",
  "REST API Development", "Third-party API Integration", "Duffel API", "Stripe", "NGenius Payment Gateway",
  "Payment Integration & Security", "MVC Architecture", "Controllers", "Blade Views", "Routes", "Middleware",
  "Authentication", "Role-based Access Control", "CRUD Systems",
  "Form Handling & Validation", "Git", "GitHub", "Composer",
  "Debugging & Problem Solving", "Teamwork & Collaboration",
];

const languages = ["English", "Urdu", "Pashto"];

export default function AboutPage() {
  return (
    <div className="grid-bg pt-24">
      <div className="container-custom py-16">

        {/* HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <div className="section-label mb-4">About Me</div>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-[#E8F4FF] mb-6">
              Crafting the Web,<br />
              <span className="gradient-text">Line by Line</span>
            </h1>
            <p className="text-[#4A6A8A] leading-relaxed mb-4">
              I&apos;m Shafi Ul Hassan, a Full Stack Developer from Kohat, Pakistan, currently based in Islamabad.
              With over 3 years of professional experience, I specialise in building scalable, production-grade
              web applications using <span className="text-[#E8F4FF]">PHP Laravel</span> on the backend and{" "}
              <span className="text-[#E8F4FF]">React.js / Next.js</span> on the frontend.
            </p>
            <p className="text-[#4A6A8A] leading-relaxed mb-8">
              I&apos;ve delivered real-world applications across healthcare, fintech, maritime, automotive,
              travel, and social media industries — each built with clean code, strong architecture, and
              attention to performance. I specialize in secure <span className="text-[#E8F4FF]">Payment Integrations</span> using Stripe and NGenius to handle global transactions.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { label: "Email", value: "shafiulhassan2030@gmail.com", href: "mailto:shafiulhassan2030@gmail.com", icon: <FiMail size={13} /> },
                { label: "Phone", value: "+92 332 8083036", href: "tel:+923328083036", icon: <FiPhone size={13} /> },
                { label: "GitHub", value: "Hassan83036", href: "https://github.com/Hassan83036", icon: <FiGithub size={13} /> },
                { label: "LinkedIn", value: "shafi-ul-hassan-khan", href: "https://www.linkedin.com/in/shafi-ul-hassan-khan/", icon: <FiLinkedin size={13} /> },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="bg-[#111B27] border border-[#1A2A3A] p-3 hover:border-[#00C8FF] transition-all duration-300 group"
                  style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
                >
                  <div className="flex items-center gap-1.5 text-[#4A6A8A] group-hover:text-[#00C8FF] transition-colors mb-1">
                    {c.icon}
                    <span className="text-[10px] font-mono uppercase tracking-widest">{c.label}</span>
                  </div>
                  <p className="text-[#C8D8E8] text-xs truncate">{c.value}</p>
                </a>
              ))}
            </div>

            <a
              href="/Shafi_Ul_Hassan_CV.pdf"
              download
              className="btn-primary inline-flex items-center gap-2"
            >
              <FiDownload size={13} />
              Download CV
            </a>
          </div>

          {/* Profile image */}
          <div className="flex justify-center">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 border border-[#00C8FF] opacity-20 rounded-sm"
                style={{ transform: "rotate(3deg) scale(1.05)" }} />
              <div className="absolute inset-0 border border-[#0066FF] opacity-10 rounded-sm"
                style={{ transform: "rotate(-3deg) scale(1.08)" }} />
              <div className="relative w-full h-full rounded-sm overflow-hidden border border-[#1A2A3A]">
                <Image
                  src="/images/profile.jpg"
                  alt="Shafi Ul Hassan"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-[#0D1621] border border-[#1A2A3A] px-4 py-2">
                <p className="font-mono text-[10px] text-[#00C8FF] uppercase tracking-widest">Available</p>
                <p className="font-mono text-[10px] text-[#4A6A8A]">Full-time Roles</p>
              </div>
            </div>
          </div>
        </div>

        {/* EXPERIENCE */}
        <div className="mb-20">
          <div className="section-label mb-4">Career</div>
          <h2 className="font-display text-4xl font-bold text-[#E8F4FF] mb-10">
            Work <span className="gradient-text">Experience</span>
          </h2>

          <div className="space-y-8">
            {experience.map((job, i) => (
              <div key={i} className="relative pl-8 border-l border-[#1A2A3A]">
                <div
                  className="timeline-dot absolute -left-[5px] top-1"
                  style={{ background: job.color, boxShadow: `0 0 10px ${job.color}` }}
                />
                <div className="bg-[#111B27] border border-[#1A2A3A] p-6 hover:border-[#1A2A3A] transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-display text-[#E8F4FF] font-semibold text-lg">{job.title}</h3>
                      <p style={{ color: job.color }} className="font-mono text-sm">{job.company}</p>
                    </div>
                    <span className="font-mono text-xs text-[#4A6A8A] bg-[#0D1621] px-3 py-1 border border-[#1A2A3A] whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sm text-[#4A6A8A]">
                        <span style={{ color: job.color }} className="mt-1 flex-shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* EDUCATION */}
        <div className="mb-20">
          <div className="section-label mb-4">Academia</div>
          <h2 className="font-display text-4xl font-bold text-[#E8F4FF] mb-10">
            <span className="gradient-text">Education</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {education.map((e, i) => (
              <div key={i} className="bg-[#111B27] border border-[#1A2A3A] p-6 hover:border-[#00C8FF] transition-all duration-300">
                <p className="font-mono text-xs text-[#00C8FF] mb-2">{e.period}</p>
                <h3 className="font-display text-[#E8F4FF] font-semibold mb-1">{e.degree}</h3>
                {e.school && <p className="text-[#4A6A8A] text-sm">{e.school}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* ALL SKILLS */}
        <div className="mb-20">
          <div className="section-label mb-4">Technologies</div>
          <h2 className="font-display text-4xl font-bold text-[#E8F4FF] mb-10">
            Full <span className="gradient-text">Skill Set</span>
          </h2>

          <div className="flex flex-wrap gap-2">
            {allSkills.map((skill) => (
              <span key={skill} className="skill-badge px-3 py-1.5 text-xs font-mono rounded-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* LANGUAGES */}
        <div>
          <div className="section-label mb-4">Languages</div>
          <div className="flex gap-4">
            {languages.map((lang) => (
              <div
                key={lang}
                className="bg-[#111B27] border border-[#1A2A3A] px-5 py-3 font-mono text-sm text-[#C8D8E8]"
                style={{ clipPath: 'polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%)' }}
              >
                {lang}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
