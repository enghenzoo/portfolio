"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { projectsData } from "@/Data/projects";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

const ProjectDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const project = projectsData[projectId];

  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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

          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-foreground/70 mb-6">
            {project.shortDescription}
          </p>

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
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Project Gallery
              </h2>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {project.gallery.map((image, index) => (
                  <div
                    key={index}
                    className="rounded-xl overflow-hidden cursor-pointer group"
                    onClick={() => setSelectedImage(image)}
                  >
                    <Image
                      src={image}
                      alt={`Gallery ${index + 1}`}
                      width={800}
                      height={600}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                ))}
              </div>

              <h2 className="text-3xl font-bold text-foreground mb-6">
                About This Project
              </h2>
              <div className="space-y-4 text-foreground/70 leading-relaxed">
                {project.fullDescription.split("\n\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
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

      <Dialog
        open={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent
          className="
      !w-[75vw] !max-w-none !h-auto !max-h-[85vh]
      bg-transparent border-0 shadow-none p-0
      flex justify-center items-center
      [&>button]:text-red-500 [&>button]:hover:text-red-600 [&>button]:scale-125
    "
        >
          <VisuallyHidden>
            <DialogTitle>Image Preview</DialogTitle>
          </VisuallyHidden>

          {selectedImage && (
            <Image
              src={selectedImage}
              alt="Expanded project image"
              width={0}
              height={0}
              className="!w-[100vw] !max-h-[100vh] object-contain rounded-lg shadow-2xl"
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProjectDetailPage;
