"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import type { Project } from "@/components/sections/work-section";

const ProjectDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;

  // Project data - in a real app, this would come from a database or API
  const projectsData: Record<
    string,
    Project & {
      fullDescription: string;
      gallery: string[];
      links: {
        github?: string;
        live?: string;
        other?: Array<{ label: string; url: string }>;
      };
    }
  > = {
    "project-1": {
      id: "project-1",
      title: "E-Commerce Platform",
      shortDescription:
        "Full-stack e-commerce solution with real-time inventory management",
      description:
        "A comprehensive e-commerce platform built with Next.js and PostgreSQL. Features include product catalog, shopping cart, payment integration with Stripe, user authentication, and admin dashboard for inventory management.",
      fullDescription: `This e-commerce platform was built from the ground up to handle high-traffic retail operations. The project involved designing a scalable architecture that could handle thousands of concurrent users while maintaining fast load times and smooth user experience.

Key achievements include:
- Implemented a responsive product catalog with advanced filtering and search capabilities
- Integrated Stripe payment processing with support for multiple payment methods
- Built a comprehensive admin dashboard for inventory management and order tracking
- Optimized database queries resulting in 60% faster page load times
- Implemented real-time inventory updates using WebSockets
- Added comprehensive error handling and logging for production reliability

The platform has processed over 50,000 transactions and maintains a 99.9% uptime record.`,
      image: "/modern-ecommerce-dashboard.jpg",
      gallery: [
        "/modern-ecommerce-dashboard.jpg",
        "/task-management-interface.jpg",
        "/analytics-dashboard-charts.jpg",
      ],
      tags: ["Next.js", "React", "TypeScript", "PostgreSQL", "Stripe"],
      featured: true,
      links: {
        github: "https://github.com",
        live: "https://example.com",
        other: [
          { label: "Case Study", url: "https://example.com/case-study" },
          { label: "Documentation", url: "https://example.com/docs" },
        ],
      },
    },
    "project-2": {
      id: "project-2",
      title: "Task Management App",
      shortDescription: "Collaborative task management with real-time updates",
      description:
        "A real-time task management application with team collaboration features. Built with React, Firebase, and Tailwind CSS. Includes drag-and-drop functionality, real-time notifications, and team workspace management.",
      fullDescription: `This task management application was designed to streamline team collaboration and project tracking. The app provides real-time synchronization across all team members, ensuring everyone stays updated on project progress.

Features implemented:
- Real-time task updates using Firebase Realtime Database
- Drag-and-drop interface for intuitive task organization
- Team workspace management with role-based access control
- Automated notifications for task assignments and updates
- Time tracking and productivity analytics
- Mobile-responsive design for on-the-go task management

The app has been adopted by over 100 teams and has a 4.8-star rating on app stores.`,
      image: "/task-management-interface.jpg",
      gallery: [
        "/task-management-interface.jpg",
        "/analytics-dashboard-charts.jpg",
        "/modern-ecommerce-dashboard.jpg",
      ],
      tags: ["React", "Firebase", "Tailwind CSS", "Real-time"],
      featured: true,
      links: {
        github: "https://github.com",
        live: "https://example.com",
      },
    },
    "project-3": {
      id: "project-3",
      title: "Analytics Dashboard",
      shortDescription: "Data visualization dashboard with interactive charts",
      description:
        "An interactive analytics dashboard displaying real-time data with beautiful visualizations. Built with React, Recharts, and Node.js backend. Features include custom date ranges, data export, and responsive design.",
      fullDescription: `This analytics dashboard provides comprehensive insights into business metrics and user behavior. The platform aggregates data from multiple sources and presents it in an intuitive, interactive format.

Key features:
- Real-time data visualization with interactive charts
- Custom date range selection and filtering
- Data export functionality (CSV, PDF)
- Customizable dashboards for different user roles
- Performance metrics and KPI tracking
- Automated report generation and scheduling

The dashboard processes over 1 million data points daily and provides insights to 500+ active users.`,
      image: "/analytics-dashboard-charts.jpg",
      gallery: [
        "/analytics-dashboard-charts.jpg",
        "/content-management-system.jpg",
        "/social-media-analytics.jpg",
      ],
      tags: ["React", "Recharts", "Node.js", "MongoDB"],
      featured: false,
      links: {
        github: "https://github.com",
        live: "https://example.com",
      },
    },
    "project-4": {
      id: "project-4",
      title: "Content Management System",
      shortDescription: "Headless CMS for managing digital content",
      description:
        "A headless CMS built with Next.js and Sanity. Allows content creators to manage blog posts, media, and structured content with a beautiful admin interface. Includes SEO optimization and multi-language support.",
      fullDescription: `This headless CMS provides content creators with a powerful yet intuitive interface for managing digital content. The system is designed to be flexible and scalable, supporting multiple content types and languages.

Implemented features:
- Intuitive content editor with rich text formatting
- Media library with image optimization
- SEO optimization tools and meta tag management
- Multi-language content support
- Version control and content scheduling
- API-first architecture for flexible content delivery

The CMS powers content for 50+ websites and manages over 10,000 content pieces.`,
      image: "/content-management-system.jpg",
      gallery: [
        "/content-management-system.jpg",
        "/design-system-components.jpg",
        "/modern-ecommerce-dashboard.jpg",
      ],
      tags: ["Next.js", "Sanity", "TypeScript", "SEO"],
      featured: false,
      links: {
        github: "https://github.com",
        live: "https://example.com",
      },
    },
    "project-5": {
      id: "project-5",
      title: "Social Media Analytics",
      shortDescription: "Track and analyze social media performance metrics",
      description:
        "A social media analytics tool that aggregates data from multiple platforms. Built with React, Node.js, and PostgreSQL. Features include performance tracking, trend analysis, and automated reporting.",
      fullDescription: `This social media analytics platform helps businesses understand their social media performance across multiple channels. The tool aggregates data from various platforms and provides actionable insights.

Key capabilities:
- Multi-platform data aggregation (Twitter, Instagram, LinkedIn, Facebook)
- Real-time performance tracking and metrics
- Trend analysis and competitor benchmarking
- Automated report generation
- Audience insights and engagement analysis
- Content performance optimization recommendations

The platform analyzes data for 200+ brands and processes millions of social media interactions daily.`,
      image: "/social-media-analytics.jpg",
      gallery: [
        "/social-media-analytics.jpg",
        "/analytics-dashboard-charts.jpg",
        "/task-management-interface.jpg",
      ],
      tags: ["React", "Node.js", "PostgreSQL", "Charts"],
      featured: true,
      links: {
        github: "https://github.com",
        live: "https://example.com",
      },
    },
    "project-6": {
      id: "project-6",
      title: "Design System",
      shortDescription: "Comprehensive component library and design system",
      description:
        "A complete design system with reusable React components, documentation, and Storybook integration. Includes accessibility guidelines, theming system, and component variants for consistent UI across projects.",
      fullDescription: `This design system provides a comprehensive foundation for building consistent, accessible user interfaces. It includes a library of reusable components, design tokens, and documentation.

Components and features:
- 50+ reusable React components
- Comprehensive Storybook documentation
- Accessibility guidelines (WCAG 2.1 AA compliant)
- Dark mode support with theming system
- TypeScript support for type safety
- Responsive design patterns

The design system is used across 15+ internal projects and has reduced development time by 40%.`,
      image: "/design-system-components.jpg",
      gallery: [
        "/design-system-components.jpg",
        "/modern-ecommerce-dashboard.jpg",
        "/content-management-system.jpg",
      ],
      tags: ["React", "Storybook", "TypeScript", "Accessibility"],
      featured: false,
      links: {
        github: "https://github.com",
        live: "https://example.com",
      },
    },
  };

  const project = projectsData[projectId];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Project Not Found
          </h1>
          <Link href="/" className="text-primary hover:underline">
            Back to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Header */}
      <div className="bg-secondary/30 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-6"
          >
            <ArrowLeft size={20} />
            Back
          </button>

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            {project.title}
          </h1>
          <p className="text-xl text-foreground/70 mb-6">
            {project.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Gallery */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Project Gallery
              </h2>
              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {project.gallery.map((image, index) => (
                  <div key={index} className="rounded-xl overflow-hidden">
                    <img
                      src={image || "/placeholder.svg"}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-64 object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Description */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  About This Project
                </h2>
                <div className="space-y-4 text-foreground/70 leading-relaxed">
                  {project.fullDescription
                    .split("\n\n")
                    .map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Project Links */}
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Project Links
              </h3>
              <div className="space-y-3">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-foreground"
                  >
                    <Github size={20} />
                    <span>View on GitHub</span>
                  </a>
                )}
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                  >
                    <ExternalLink size={20} />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.links.other?.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors text-foreground"
                  >
                    <ExternalLink size={20} />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Technologies */}
            <div className="p-6 rounded-xl bg-card border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">
                Technologies Used
              </h3>
              <div className="space-y-2">
                {project.tags.map((tag) => (
                  <div
                    key={tag}
                    className="flex items-center gap-2 text-foreground/70"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    {tag}
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <Link href="/#work" className="block">
              <button className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                View More Projects
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;
