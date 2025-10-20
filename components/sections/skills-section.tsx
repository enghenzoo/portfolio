"use client"

import { useEffect, useRef, useState } from "react"
import { Zap } from "lucide-react"

interface Skill {
  name: string
  level: number
}

interface SkillCategory {
  title: string
  skills: Skill[]
}

const SkillsSection = () => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  const skillCategories: SkillCategory[] = [
    {
      title: "Technical Skills",
      skills: [
        { name: "React & Next.js", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Tailwind CSS", level: 95 },
        { name: "JavaScript", level: 95 },
        { name: "HTML & CSS", level: 98 },
        { name: "Node.js", level: 85 },
        { name: "PostgreSQL", level: 80 },
        { name: "Git & GitHub", level: 90 },
      ],
    },
    {
      title: "Non-Technical Skills",
      skills: [
        { name: "Communication", level: 90 },
        { name: "Problem Solving", level: 95 },
        { name: "Team Collaboration", level: 92 },
        { name: "Project Management", level: 85 },
        { name: "Attention to Detail", level: 93 },
        { name: "Adaptability", level: 88 },
        { name: "Leadership", level: 82 },
        { name: "Time Management", level: 90 },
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
    <section id="skills" className="py-20 bg-secondary/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-primary" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Skills</h2>
          </div>
          <p className="text-lg text-foreground/60">Technologies and abilities I've developed</p>
        </div>

        <div ref={sectionRef} className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              data-index={categoryIndex}
              className={`transition-all duration-700 ${
                visibleItems[categoryIndex] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <h3 className="text-2xl font-bold text-foreground mb-8">{category.title}</h3>

              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-foreground">{skill.name}</span>
                      <span className="text-sm text-foreground/60">{skill.level}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: visibleItems[categoryIndex] ? `${skill.level}%` : "0%",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Badges Alternative View */}
        <div className="mt-16 pt-16 border-t border-border">
          <h3 className="text-2xl font-bold text-foreground mb-8">Technologies & Tools</h3>
          <div className="flex flex-wrap gap-3">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "JavaScript",
              "Tailwind CSS",
              "Node.js",
              "PostgreSQL",
              "MongoDB",
              "Git",
              "Docker",
              "AWS",
              "Figma",
              "Vercel",
              "GraphQL",
              "REST APIs",
              "Testing",
            ].map((tech, index) => (
              <div
                key={index}
                className="px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm border border-primary/20 hover:border-primary/50 transition-colors"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
