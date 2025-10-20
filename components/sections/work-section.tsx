"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Zap } from "lucide-react"

export interface Project {
  id: string
  title: string
  description: string
  shortDescription: string
  image: string
  tags: string[]
  featured: boolean
}

const WorkSection = () => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  const projects: Project[] = [
    {
      id: "project-1",
      title: "E-Commerce Platform",
      shortDescription: "Full-stack e-commerce solution with real-time inventory management",
      description:
        "A comprehensive e-commerce platform built with Next.js and PostgreSQL. Features include product catalog, shopping cart, payment integration with Stripe, user authentication, and admin dashboard for inventory management.",
      image: "/modern-ecommerce-dashboard.jpg",
      tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Stripe"],
      featured: true,
    },
    {
      id: "project-2",
      title: "Task Management App",
      shortDescription: "Collaborative task management with real-time updates",
      description:
        "A real-time task management application with team collaboration features. Built with React, Firebase, and Tailwind CSS. Includes drag-and-drop functionality, real-time notifications, and team workspace management.",
      image: "/task-management-interface.jpg",
      tags: ["React", "Firebase", "Tailwind CSS", "Real-time"],
      featured: true,
    },
    {
      id: "project-3",
      title: "Analytics Dashboard",
      shortDescription: "Data visualization dashboard with interactive charts",
      description:
        "An interactive analytics dashboard displaying real-time data with beautiful visualizations. Built with React, Recharts, and Node.js backend. Features include custom date ranges, data export, and responsive design.",
      image: "/analytics-dashboard-charts.jpg",
      tags: ["React", "Recharts", "Node.js", "MongoDB"],
      featured: false,
    },
    {
      id: "project-4",
      title: "Content Management System",
      shortDescription: "Headless CMS for managing digital content",
      description:
        "A headless CMS built with Next.js and Sanity. Allows content creators to manage blog posts, media, and structured content with a beautiful admin interface. Includes SEO optimization and multi-language support.",
      image: "/content-management-system.jpg",
      tags: ["Next.js", "Sanity", "TypeScript", "SEO"],
      featured: false,
    },
    {
      id: "project-5",
      title: "Social Media Analytics",
      shortDescription: "Track and analyze social media performance metrics",
      description:
        "A social media analytics tool that aggregates data from multiple platforms. Built with React, Node.js, and PostgreSQL. Features include performance tracking, trend analysis, and automated reporting.",
      image: "/social-media-analytics.jpg",
      tags: ["React", "Node.js", "PostgreSQL", "Charts"],
      featured: true,
    },
    {
      id: "project-6",
      title: "Design System",
      shortDescription: "Comprehensive component library and design system",
      description:
        "A complete design system with reusable React components, documentation, and Storybook integration. Includes accessibility guidelines, theming system, and component variants for consistent UI across projects.",
      image: "/design-system-components.jpg",
      tags: ["React", "Storybook", "TypeScript", "Accessibility"],
      featured: false,
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleItems((prev) => {
              const newVisible = [...prev]
              newVisible[index] = true
              return newVisible
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    const items = sectionRef.current?.querySelectorAll("[data-index]")
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <section id="work" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-primary" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">My Work</h2>
          </div>
          <p className="text-lg text-foreground/60">Projects I've built and contributed to</p>
        </div>

        <div ref={sectionRef}>
          {/* Featured Projects */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-foreground mb-8">Featured Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project, index) => (
                <Link key={project.id} href={`/project/${project.id}`}>
                  <div
                    data-index={index}
                    className={`group h-full rounded-xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-700 hover:shadow-lg cursor-pointer ${
                      visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden bg-secondary">
                      <img
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-foreground/70 text-sm mb-4 line-clamp-2">{project.shortDescription}</p>

                      {/* Tags */}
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

                      {/* CTA */}
                      <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                        View Project
                        <ArrowRight size={18} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">Other Projects</h3>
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
                        <p className="text-foreground/70 text-sm">{project.shortDescription}</p>
                      </div>
                      <ArrowRight
                        size={20}
                        className="text-primary opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                      />
                    </div>

                    {/* Tags */}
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
  )
}

export default WorkSection
