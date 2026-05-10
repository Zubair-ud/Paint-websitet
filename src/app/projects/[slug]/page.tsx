import { projects } from "@/data/projects";
import { motion } from "framer-motion";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}
import { Calendar, MapPin, Tag, Clock, Package, MessageSquare } from "lucide-react";
import Link from "next/link";
import ClientWrapper from "./ClientWrapper";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} | Prime Coat Expert`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.images.length > 0 ? [project.images[0]] : [],
    },
  };
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return <div className="pt-40 text-center">Project not found</div>;
  }

  return (
    <ClientWrapper project={project} />
  );
}
