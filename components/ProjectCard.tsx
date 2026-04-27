"use client";
import { Project } from "@/lib/projects";
import { FiExternalLink } from "react-icons/fi";
import { useState } from "react";

export default function ProjectCard({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  const categoryColors: Record<string, string> = {
    "Healthcare SaaS": "#FF6B6B",
    "Travel & Booking": "#FFD93D",
    "Maritime Marketplace": "#4ECDC4",
    "CRM / Dashboard": "#9B59B6",
    "AI / Analytics": "#00C8FF",
    "AI / Enterprise": "#0066FF",
    "Fintech": "#00FF9C",
    "Social Media / Marketing": "#FF8C00",
    "Automotive": "#C0C0C0",
    "E-commerce & Logistics": "#FFD700",
  };

  const color = categoryColors[project.category] || "#00C8FF";

  // Initials fallback from project title
  const initials = project.title
    .split("—")[0]
    .trim()
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

  return (
    <div
      className="project-card rounded-sm p-6 h-full flex flex-col group hover:border-[#00C8FF] transition-all duration-300 cursor-pointer"
      onClick={() => window.open(project.url, "_blank")}
    >
      {/* Logo & Category */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          {/* Logo box */}
          <div
            className="w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-sm border transition-colors duration-300"
            style={{
              background: "#0D1621",
              borderColor: imgError ? `${color}30` : "#1A2A3A",
            }}
          >
            {project.image && !imgError ? (
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImgError(true)}
                className="w-7 h-7 object-contain"
              />
            ) : (
              <span
                className="font-display font-bold text-xs"
                style={{ color }}
              >
                {initials}
              </span>
            )}
          </div>

          <div>
            <span
              className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-sm mb-1 inline-block"
              style={{
                color,
                background: `${color}15`,
                border: `1px solid ${color}30`,
              }}
            >
              {project.category}
            </span>
            <h3 className="font-display text-[#E8F4FF] font-semibold text-base leading-tight group-hover:text-white transition-colors">
              {project.title.split("—")[0].trim()}
            </h3>
            {project.title.includes("—") && (
              <p className="text-[10px] font-mono text-[#3A5A7A] mt-0.5">
                {project.title.split("—")[1].trim()}
              </p>
            )}
          </div>
        </div>

        {project.highlight && (
          <div
            className="w-2 h-2 rounded-full mt-1 flex-shrink-0 animate-pulse"
            style={{ background: color, boxShadow: `0 0 8px ${color}` }}
          />
        )}
      </div>

      {/* Description */}
      <p className="text-[#4A6A8A] text-sm leading-relaxed mb-5 flex-1">
        {project.description}
      </p>

      {/* Products (MEFTii special) */}
      {project.products && (
        <div className="mb-5">
          <p className="text-[9px] font-mono uppercase tracking-widest text-[#3A5A7A] mb-2">
            Key Products
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.products.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[9px] px-2 py-0.5 rounded-sm hover:opacity-80 transition-all border"
                style={{
                  color: color === "#FFD700" ? "#FFD700" : "#FF6B6B",
                  background: color === "#FFD700" ? "rgba(255,215,0,0.08)" : "rgba(255,107,107,0.08)",
                  borderColor: color === "#FFD700" ? "rgba(255,215,0,0.2)" : "rgba(255,107,107,0.2)",
                }}
              >
                {p.name}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="skill-badge text-[9px] px-2 py-0.5 rounded-sm font-mono"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Footer — opens in new tab */}
      <div className="mt-auto">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider group/link inline-flex"
          style={{ color }}
        >
          <span className="border-b border-transparent group-hover/link:border-current transition-all">
            Launch Live Project
          </span>
          <FiExternalLink
            size={11}
            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
          />
        </a>
      </div>
    </div>
  );
}
