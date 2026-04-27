"use client";
import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

export default function ProjectsPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="grid-bg pt-24">
      <div className="container-custom py-16">
        {/* Header */}
        <div className="mb-16">
          <div className="section-label mb-4">Portfolio</div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#E8F4FF] mb-6">
            All <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-[#4A6A8A] text-lg max-w-2xl">
            A collection of live, production-grade web applications built for real clients across
            healthcare, fintech, maritime, travel, automotive, and social media industries.
          </p>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-300 border rounded-sm ${
                active === cat
                  ? "bg-[#00C8FF] text-[#050A0F] border-[#00C8FF]"
                  : "bg-transparent text-[#4A6A8A] border-[#1A2A3A] hover:border-[#00C8FF] hover:text-[#00C8FF]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="flex gap-6 mb-10">
          <div className="bg-[#111B27] border border-[#1A2A3A] px-4 py-2">
            <p className="font-mono text-xs text-[#4A6A8A]">Showing</p>
            <p className="font-display text-[#00C8FF] font-bold text-xl">{filtered.length}</p>
          </div>
          <div className="bg-[#111B27] border border-[#1A2A3A] px-4 py-2">
            <p className="font-mono text-xs text-[#4A6A8A]">Total</p>
            <p className="font-display text-[#E8F4FF] font-bold text-xl">{projects.length}</p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-[#4A6A8A] font-mono">
            No projects in this category.
          </div>
        )}
      </div>
    </div>
  );
}
