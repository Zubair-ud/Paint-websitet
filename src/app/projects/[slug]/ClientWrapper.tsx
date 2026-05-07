"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Tag, Clock, Package, MessageSquare } from "lucide-react";
import Link from "next/link";
import { Project } from "@/data/projects";

export default function ClientWrapper({ project }: { project: Project }) {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <Link href="/projects" className="text-gold mb-8 inline-block hover:underline font-bold">
          ← Back to Portfolio
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{project.title}</h1>
            <p className="text-gray-500 text-lg mb-10 leading-relaxed">{project.description}</p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="flex items-start space-x-3">
                <Tag className="text-gold mt-1" size={20} />
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold">Category</div>
                  <div className="font-bold">{project.category}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="text-gold mt-1" size={20} />
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold">Location</div>
                  <div className="font-bold">{project.location}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Calendar className="text-gold mt-1" size={20} />
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold">Completion Date</div>
                  <div className="font-bold">{project.completionDate}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="text-gold mt-1" size={20} />
                <div>
                  <div className="text-xs text-gray-400 uppercase font-bold">Time Taken</div>
                  <div className="font-bold">{project.timeTaken}</div>
                </div>
              </div>
            </div>

            <div className="mb-12">
               <div className="flex items-center space-x-2 mb-4">
                  <Package className="text-gold" size={20} />
                  <h3 className="text-xl font-bold">Materials Used</h3>
               </div>
               <div className="flex flex-wrap gap-2">
                  {project.materialsUsed.map((m, i) => (
                    <span key={i} className="bg-gray-100 dark:bg-primary/10 px-4 py-2 rounded-lg text-sm">
                      {m}
                    </span>
                  ))}
               </div>
            </div>

            {project.clientFeedback && (
              <div className="bg-gold/5 border-l-4 border-gold p-6 rounded-r-xl">
                 <div className="flex items-center space-x-2 mb-2">
                    <MessageSquare className="text-gold" size={20} />
                    <span className="font-bold">Client Feedback</span>
                 </div>
                 <p className="italic text-gray-600 dark:text-gray-300">
                    &quot;{project.clientFeedback}&quot;
                 </p>
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {project.images.map((img, i) => (
              <div key={i} className="aspect-[4/5] relative rounded-2xl overflow-hidden border border-gray-100 dark:border-white/5">
                <img src={img} alt={`${project.title} ${i + 1}`} className="object-cover w-full h-full" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
