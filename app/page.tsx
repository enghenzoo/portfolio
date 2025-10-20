"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import CoverSection from "@/components/sections/cover-section"
import EducationSection from "@/components/sections/education-section"
import ExperienceSection from "@/components/sections/experience-section"
import SkillsSection from "@/components/sections/skills-section"
import WorkSection from "@/components/sections/work-section"
import Footer from "@/components/footer"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <CoverSection />
        <EducationSection />
        <ExperienceSection />
        <SkillsSection />
        <WorkSection />
      </main>
      <Footer />
    </div>
  )
}
