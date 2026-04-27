"use client";

import Link from "next/link";
import Image from "next/image";
import { FiGithub, FiLinkedin, FiArrowRight, FiDownload } from "react-icons/fi";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

const skills = [
  { name: "PHP", level: 95 },
  { name: "Laravel", level: 95 },
  { name: "React.js", level: 88 },
  { name: "Next.js", level: 82 },
  { name: "JavaScript", level: 90 },
  { name: "MySQL", level: 88 },
  { name: "REST API", level: 92 },
  { name: "Git / GitHub", level: 85 },
  { name: "Stripe", level: 90 },
  { name: "NGenius", level: 88 },
];

const techBadges = [
  "PHP", "Laravel", "React.js", "Next.js", "JavaScript",
  "HTML5", "CSS3", "Bootstrap", "Tailwind CSS",
  "MySQL", "REST API", "Duffel API", "Xml Agency API", "Stripe", "NGenius",
  "Git", "GitHub", "Composer", "MVC Architecture",
  "CRUD Systems", "Authentication", "Role-based Access",
  "Middleware", "Blade Views", "Controllers", "Routes",
  "Form Validation", "Debugging", "API Integration",
];

export default function Home() {
  const featuredProjects = projects.slice(0, 6);

  return (
    <div className="grid-bg">
      {/* ─── HERO ─── */}
      <section className="min-h-screen flex items-center relative overflow-hidden pt-20">
        {/* Background orbs */}
        <div
          className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{
            background: "radial-gradient(circle, #0066FF 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full opacity-[0.04]"
          style={{
            background: "radial-gradient(circle, #00C8FF 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="container-custom w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <div className="section-label mb-6">
                <span>Full Stack Developer</span>
              </div>

              <h1 className="font-display text-5xl md:text-6xl xl:text-7xl font-bold leading-[1.05] mb-6">
                <span className="text-[#E8F4FF]">Shafi</span>
                <br />
                <span className="gradient-text">Ul Hassan</span>
              </h1>

              <p className="text-[#4A6A8A] text-lg leading-relaxed mb-4 max-w-lg">
                Results-driven Full Stack Developer with{" "}
                <span className="text-[#00C8FF]">3+ years</span> of professional experience building scalable web applications using{" "}
                <span className="text-[#E8F4FF]">PHP Laravel</span> for backend and{" "}
                <span className="text-[#E8F4FF]">Next.js, React.js</span> for frontend.
              </p>
              <p className="text-[#4A6A8A] text-sm mb-8 font-mono">
                📍 Islamabad, Pakistan — Available for Full-time Roles
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                <Link href="/projects" className="btn-primary flex items-center gap-2">
                  View Projects
                  <FiArrowRight size={13} />
                </Link>
                <Link href="/contact" className="btn-outline">
                  Hire Me
                </Link>
                <a
                  href="/Shafi_Ul_Hassan_CV.pdf"
                  download
                  className="btn-outline flex items-center gap-2"
                >
                  <FiDownload size={12} />
                  CV
                </a>
              </div>

              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Hassan83036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#4A6A8A] hover:text-[#00C8FF] transition-colors text-sm font-mono"
                >
                  <FiGithub size={16} />
                  GitHub
                </a>
                <span className="text-[#1A2A3A]">|</span>
                <a
                  href="https://www.linkedin.com/in/shafi-ul-hassan-khan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#4A6A8A] hover:text-[#00C8FF] transition-colors text-sm font-mono"
                >
                  <FiLinkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Profile image + orbiting stats */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px]">
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border border-dashed border-[#1A2A3A] animate-[spin_20s_linear_infinite]" />
                {/* Inner ring */}
                <div className="absolute inset-6 rounded-full border border-[#1A2A3A]" />

                {/* Floating stat pills */}
                {[
                  { label: "3+ Years Exp.", top: "0%", left: "50%", transform: "-50%, -50%" },
                  { label: "10+ Projects", top: "50%", left: "100%", transform: "-50%, -50%" },
                  { label: "Laravel Expert", top: "100%", left: "50%", transform: "-50%, -50%" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="absolute px-3 py-1.5 bg-[#0D1621] border border-[#1A2A3A] font-mono text-[10px] text-[#00C8FF] whitespace-nowrap rounded-sm"
                    style={{ top: s.top, left: s.left, transform: `translate(${s.transform})` }}
                  >
                    {s.label}
                  </div>
                ))}

                {/* Profile image */}
                <div className="absolute inset-10 rounded-full overflow-hidden border-2 border-[#0066FF] glow-blue">
                  <Image
                    src="/images/profile.jpg"
                    alt="Shafi Ul Hassan"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                </div>

                {/* Dot decoration */}
                <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-[#00FF9C]"
                  style={{ boxShadow: "0 0 10px #00FF9C" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SKILLS BELT ─── */}
      <section className="py-6 border-y border-[#1A2A3A] overflow-hidden relative">
        <div className="flex gap-6 animate-[marquee_30s_linear_infinite] whitespace-nowrap">
          {[...techBadges, ...techBadges].map((badge, i) => (
            <span
              key={i}
              className="skill-badge px-4 py-1.5 text-xs font-mono rounded-sm flex-shrink-0"
            >
              {badge}
            </span>
          ))}
        </div>
        <style jsx>{`
          @keyframes marquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ─── FEATURED PROJECTS ─── */}
      <section className="py-24 container-custom">
        <div className="flex items-end justify-between mb-12">
          <div>
            <div className="section-label mb-3">Portfolio</div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-[#E8F4FF]">
              Featured<br />
              <span className="gradient-text">Projects</span>
            </h2>
          </div>
          <Link
            href="/projects"
            className="hidden md:flex items-center gap-2 text-sm font-mono text-[#4A6A8A] hover:text-[#00C8FF] transition-colors"
          >
            All Projects <FiArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div className="flex justify-center mt-10 md:hidden">
          <Link href="/projects" className="btn-outline flex items-center gap-2">
            All Projects <FiArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* ─── SKILL BARS ─── */}
      <section className="py-24 bg-[#0D1621] border-y border-[#1A2A3A]">
        <div className="container-custom">
          <div className="section-label mb-3">Expertise</div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#E8F4FF] mb-12">
            Core <span className="gradient-text">Skills</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-mono text-sm text-[#C8D8E8]">{skill.name}</span>
                  <span className="font-mono text-xs text-[#00C8FF]">{skill.level}%</span>
                </div>
                <div className="h-[2px] bg-[#1A2A3A] rounded-full overflow-hidden">
                  <div
                    className="progress-bar h-full rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 container-custom text-center">
        <div className="section-label justify-center mb-4">Let&apos;s Work Together</div>
        <h2 className="font-display text-4xl md:text-6xl font-bold text-[#E8F4FF] mb-6">
          Have a project in mind?
        </h2>
        <p className="text-[#4A6A8A] text-lg max-w-xl mx-auto mb-10">
          I&apos;m currently available for full-time roles and freelance projects. Let&apos;s build something great together.
        </p>
        <Link href="/contact" className="btn-primary inline-flex items-center gap-2">
          Get in Touch <FiArrowRight size={13} />
        </Link>
      </section>
    </div>
  );
}
