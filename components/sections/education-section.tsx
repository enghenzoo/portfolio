"use client"

import { useEffect, useRef, useState } from "react"
import { BookOpen } from "lucide-react"

interface EducationEntry {
  school: string
  degree: string
  field: string
  years: string
  description: string
}

const EducationSection = () => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  const education: EducationEntry[] = [
    {
      school: "University of Technology",
      degree: "Bachelor of Science",
      field: "Computer Science",
      years: "2018 - 2022",
      description:
        "Focused on web development, software engineering, and computer science fundamentals. Graduated with honors.",
    },
    {
      school: "Online Learning Platform",
      degree: "Professional Certificate",
      field: "Full Stack Web Development",
      years: "2022 - 2023",
      description: "Completed comprehensive bootcamp covering React, Node.js, databases, and deployment strategies.",
    },
    {
      school: "Tech Academy",
      degree: "Advanced Certification",
      field: "UI/UX Design & Frontend",
      years: "2023 - Present",
      description: "Specializing in modern frontend frameworks, accessibility standards, and design systems.",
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
    <section id="education" className="py-20 bg-secondary/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="text-primary" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Education</h2>
          </div>
          <p className="text-lg text-foreground/60">My academic background and professional certifications</p>
        </div>

        <div ref={sectionRef} className="space-y-6">
          {education.map((entry, index) => (
            <div
              key={index}
              data-index={index}
              className={`group p-6 md:p-8 rounded-xl bg-card border border-border transition-all duration-700 hover:border-primary/50 hover:shadow-lg ${
                visibleItems[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-1">{entry.degree}</h3>
                  <p className="text-lg text-primary font-semibold">{entry.school}</p>
                  <p className="text-sm text-foreground/60 mt-1">{entry.field}</p>
                </div>
                <div className="text-sm font-semibold text-accent bg-accent/10 px-4 py-2 rounded-lg whitespace-nowrap">
                  {entry.years}
                </div>
              </div>
              <p className="text-foreground/70 leading-relaxed">{entry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default EducationSection
