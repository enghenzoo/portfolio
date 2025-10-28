"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase } from "lucide-react";

interface ExperienceEntry {
  company: string;
  position: string;
  duration: string;
  description: string;
  responsibilities: string[];
}

const ExperienceSection = () => {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const experience: ExperienceEntry[] = [
    {
      company: "FreeLancer.",
      position: "Full-Stack Developer",
      duration: "2024-Present",
      description:
        "Working independently to deliver tailored web solutions for various clients.",
      responsibilities: [
        "Designed and developed full-stack web applications using MERN stack",
        "Collaborated with clients to gather requirements and provide technical solutions",
        "Implemented responsive designs and ensured cross-browser compatibility",
        "Managed deployment and maintenance of client applications",
      ],
    },
    {
      company: "Open Source Community.",
      position: "Vice Head of Frontend Department",
      duration: "2025 - present",
      description:
        "Leading the frontend team to contribute to open-source projects and enhance community engagement.",
      responsibilities: [
        "Coordinated frontend development efforts for multiple open-source projects",
        "Mentored junior developers and organized coding workshops",
        "Reviewed code contributions and ensured adherence to best practices",
        "Fostered a collaborative environment to encourage innovation and knowledge sharing",
      ],
    },
    // {
    //   company: "Web Development Studio",
    //   position: "Junior Frontend Developer",
    //   duration: "2021 - 2022",
    //   description:
    //     "Started career building web applications and learning modern development practices.",
    //   responsibilities: [
    //     "Developed interactive web pages using HTML, CSS, and JavaScript",
    //     "Assisted in building React components for internal projects",
    //     "Participated in daily standups and sprint planning",
    //     "Learned best practices in version control and team collaboration",
    //   ],
    // },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(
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
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="text-primary" size={32} />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Experience
            </h2>
          </div>
          <p className="text-lg text-foreground/60">
            My professional journey and career highlights
          </p>
        </div>

        <div ref={sectionRef} className="space-y-8">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary/20 to-accent/20 hidden md:block" />

          {experience.map((entry, index) => (
            <div
              key={index}
              data-index={index}
              className={`group transition-all duration-700 ${
                visibleItems[index]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="p-6 md:p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-1">
                      {entry.position}
                    </h3>
                    <p className="text-lg text-primary font-semibold">
                      {entry.company}
                    </p>
                  </div>
                  <div className="text-sm font-semibold text-accent bg-accent/10 px-4 py-2 rounded-lg whitespace-nowrap">
                    {entry.duration}
                  </div>
                </div>

                <p className="text-foreground/70 mb-4 leading-relaxed">
                  {entry.description}
                </p>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground/80">
                    Key Responsibilities:
                  </p>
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
  );
};

export default ExperienceSection;
