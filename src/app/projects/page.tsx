"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ArrowRight } from "lucide-react";

const categories = ["All", "Wall Paint", "Furniture Polish", "House Renovation", "Interior Work"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-white dark:bg-bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our <span className="text-gold">Portfolio</span></h1>
          <p className="text-gray-500 max-w-2xl">
            Explore our collection of successfully completed projects across various categories.
            Quality and precision in every stroke.
          </p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all border ${
                filter === cat
                ? "bg-gold border-gold text-primary"
                : "border-gray-200 dark:border-white/10 hover:border-gold/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="group"
            >
              <Link href={`/projects/${project.slug}`}>
                <div className="relative aspect-[4/3] bg-gray-100 dark:bg-primary/10 rounded-2xl overflow-hidden mb-4 border border-gray-100 dark:border-white/5">
                  {project.images[0] && (
                    <img src={project.images[0]} alt={project.title} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110" />
                  )}
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center text-white font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.category}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                     <span className="text-white font-bold flex items-center">
                        View Details <ArrowRight size={16} className="ml-2" />
                     </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold group-hover:text-gold transition-colors">{project.title}</h3>
                <p className="text-gray-500 text-sm">{project.location}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
