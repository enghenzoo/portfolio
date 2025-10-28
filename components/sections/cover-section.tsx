"use client"

import { useEffect, useState } from "react"
import { Github, Linkedin, Mail, ExternalLink } from "lucide-react"

const CoverSection = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com",
      label: "GitHub",
      color: "hover:text-foreground",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com",
      label: "LinkedIn",
      color: "hover:text-primary",
    },
    {
      icon: Mail,
      href: "noda.mohanad22@gmail.com",
      label: "Email",
      color: "hover:text-accent",
    },
  ]

  return (
    <section id="about" className="min-h-screen flex items-center justify-center pt-20 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-2 text-balance">Hi, I'm Mohanad Refaye</h1>
              <p className="text-2xl md:text-3xl text-primary font-semibold">Fullstack Developer</p>
            </div>

            <p className="text-lg text-foreground/70 leading-relaxed text-balance">
              I'm passionate about creating beautiful, accessible, and performant web experiences. With expertise in
              modern web technologies, I transform ideas into elegant digital solutions that users love.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 rounded-lg bg-secondary/50 text-foreground transition-all duration-300 ${social.color} hover:bg-secondary`}
                    aria-label={social.label}
                  >
                    <Icon size={24} />
                  </a>
                )
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                View My Work
                <ExternalLink size={18} />
              </a>
            </div>
          </div>

          {/* Right - Profile Picture */}
          <div
            className={`flex justify-center transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Circular frame with gradient border */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 p-1">
                <div className="w-full h-full rounded-full bg-background overflow-hidden border-2 border-primary/30">
                  <img src="/professional-portrait-headshot.jpg" alt="Profile" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CoverSection
