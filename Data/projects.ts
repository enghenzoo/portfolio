// data/projects.ts
import type { Project } from "@/components/sections/work-section";

export interface ProjectExtended extends Project {
  fullDescription: string;
  gallery: string[];
  links: {
    github?: string;
    live?: string;
    other?: Array<{ label: string; url: string }>;
  };
}

export const projectsData: Record<string, ProjectExtended> = {
  "project-1": {
    id: "project-1",
    title: "Talagtna | Food E-Commerce Website",
    shortDescription:
      "Full-stack food e-commerce website built with React and Node.js",
    description:
      "Talagtna is a complete e-commerce platform for selling food products online. It includes product browsing, shopping cart, secure checkout, and an admin dashboard for managing products and users.",
    fullDescription: `Talagatna is a full-stack e-commerce project developed to provide a smooth and responsive online shopping experience for food products. 
The platform allows users to browse items, add them to the cart, and complete purchases securely. It includes a powerful admin panel for product and user management, as well as real-time updates for inventory.

Key features include:
- Fully responsive UI built with React.js and Tailwind CSS
- RESTful APIs built using Node.js and Express
- Secure authentication and authorization with JWT
- Product catalog with filtering, sorting, and search
- Shopping cart and order management system
- MongoDB database integration for efficient data storage
- Admin dashboard for full control over users and products

Important Notice:
The website is fully live and operational — please do not make any test purchases unless you are making a real order, as the system processes actual transactions.`,

    image: "/talagtna-cover.png",
    gallery: [
      "/talagtna1.png",
      "/talagtna2.png",
      "/talagtna3.png",
      "/talagtna4.png",
      "/talagtna5.png",
      "/talagtna6.png",
      "/talagtna7.png",
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
    featured: true,
    links: {
      github: "",
      live: "https://talagtna.webmadeeasy.online/",
    },
  },
  "project-2": {
    id: "project-2",
    title: "Task Management App",
    shortDescription: "Collaborative task management with real-time updates",
    description:
      "A real-time task management application with team collaboration features. Built with React, Firebase, and Tailwind CSS. Includes drag-and-drop functionality, real-time notifications, and team workspace management.",
    fullDescription: `This task management application was designed to streamline team collaboration and project tracking. The app provides real-time synchronization across all team members, ensuring everyone stays updated on project progress.`,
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
      "An interactive analytics dashboard displaying real-time data with beautiful visualizations. Built with React, Recharts, and Node.js backend.",
    fullDescription: `This analytics dashboard provides comprehensive insights into business metrics and user behavior. The platform aggregates data from multiple sources and presents it in an intuitive, interactive format.`,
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
      "A headless CMS built with Next.js and Sanity. Allows content creators to manage blog posts, media, and structured content with a beautiful admin interface.",
    fullDescription: `This headless CMS provides content creators with a powerful yet intuitive interface for managing digital content.`,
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
      "A social media analytics tool that aggregates data from multiple platforms.",
    fullDescription: `This social media analytics platform helps businesses understand their social media performance across multiple channels.`,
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
      "A complete design system with reusable React components, documentation, and Storybook integration.",
    fullDescription: `This design system provides a comprehensive foundation for building consistent, accessible user interfaces.`,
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
