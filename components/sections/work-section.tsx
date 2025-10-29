"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { projectsData } from "@/Data/projects";

export interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  image: string;
  tags: string[];
  featured: boolean;
}

const WorkSection = () => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const projects: Project[] = Object.values(projectsData);
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(
              entry.target.getAttribute("data-index") || "0"
            );
            setVisibleItems((prev) => {
              const newVisible = [...prev];
              newVisible[index] = true;
              return newVisible;
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    const items = sectionRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-primary" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              My Work
            </h2>
          </div>
          <p className="text-lg text-foreground/60">
            Projects I've built and contributed to
          </p>
        </div>

        <div ref={sectionRef}>
          {/* Featured Projects */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-foreground mb-8">
              Featured Projects
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, index) => (
                <Link key={project.id} href={`/project/${project.id}`}>
                  <div
                    data-index={index}
                    className={`group h-full rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-700 hover:shadow-lg cursor-pointer ${
                      visibleItems[index]
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                  >
                    <div className="relative h-48 overflow-hidden bg-secondary">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-foreground/70 text-sm mb-4 line-clamp-2">
                        {project.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                        View Project <ArrowRight size={18} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">
              Other Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((project, index) => (
                <Link key={project.id} href={`/project/${project.id}`}>
                  <div
                    data-index={featuredProjects.length + index}
                    className={`group p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-700 hover:shadow-lg cursor-pointer ${
                      visibleItems[featuredProjects.length + index]
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-8"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-foreground/70 text-sm">
                          {project.shortDescription}
                        </p>
                      </div>
                      <ArrowRight
                        size={20}
                        className="text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
