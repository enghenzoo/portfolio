"use client"

import { useEffect, useRef, useState } from "react"
import { Briefcase } from "lucide-react"

interface ExperienceEntry {
  company: string
  position: string
  duration: string
  description: string
  responsibilities: string[]
}

const ExperienceSection = () => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  const experience: ExperienceEntry[] = [
    {
      company: "Tech Startup Inc.",
      position: "Senior Frontend Developer",
      duration: "2023 - Present",
      description: "Leading frontend development for a SaaS platform serving 10,000+ users.",
      responsibilities: [
        "Architected and implemented responsive React components with TypeScript",
        "Improved application performance by 40% through code optimization",
        "Mentored junior developers and conducted code reviews",
        "Collaborated with design team to implement accessible UI/UX",
      ],
    },
    {
      company: "Digital Agency Co.",
      position: "Frontend Developer",
      duration: "2022 - 2023",
      description: "Developed custom web solutions for diverse clients across various industries.",
      responsibilities: [
        "Built responsive websites using React, Next.js, and Tailwind CSS",
        "Implemented pixel-perfect designs from Figma mockups",
        "Optimized SEO and Core Web Vitals for client websites",
        "Managed client relationships and delivered projects on schedule",
      ],
    },
    {
      company: "Web Development Studio",
      position: "Junior Frontend Developer",
      duration: "2021 - 2022",
      description: "Started career building web applications and learning modern development practices.",
      responsibilities: [
        "Developed interactive web pages using HTML, CSS, and JavaScript",
        "Assisted in building React components for internal projects",
        "Participated in daily standups and sprint planning",
        "Learned best practices in version control and team collaboration",
      ],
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

  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="text-primary" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Experience</h2>
          </div>
          <p className="text-lg text-foreground/60">My professional journey and career highlights</p>
        </div>

        <div ref={sectionRef} className="space-y-8">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary/20 to-accent/20 hidden md:block" />

          {experience.map((entry, index) => (
            <div
              key={index}
              data-index={index}
              className={`group transition-all duration-700 ${
                visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="p-6 md:p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">{entry.position}</h3>
                    <p className="text-lg text-primary font-semibold">{entry.company}</p>
                  </div>
                  <div className="text-sm font-semibold text-accent bg-accent/10 px-4 py-2 rounded-lg whitespace-nowrap">
                    {entry.duration}
                  </div>
                </div>

                <p className="text-foreground/70 mb-4 leading-relaxed">{entry.description}</p>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground/80">Key Responsibilities:</p>
                  <ul className="space-y-2">
                    {entry.responsibilities.map((responsibility, idx) => (
                      <li key={idx} className="flex gap-3 text-foreground/70">
                        <span className="text-primary font-bold mt-1">•</span>
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
