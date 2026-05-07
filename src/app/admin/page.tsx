"use client";

import { useState } from "react";
import { projects as initialProjects, Project } from "@/data/projects";
import { Plus, Edit2, Trash2, LayoutDashboard, Briefcase, Settings, LogOut } from "lucide-react";

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);

  const deleteProject = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-bg-dark flex">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white p-6 hidden md:block">
        <div className="text-xl font-bold text-gold mb-12">Prime Admin</div>
        <nav className="space-y-4">
          <div className="flex items-center space-x-3 text-gold bg-white/5 p-3 rounded-lg">
             <LayoutDashboard size={20} />
             <span>Dashboard</span>
          </div>
          <div className="flex items-center space-x-3 text-gray-400 p-3 hover:text-white transition-colors">
             <Briefcase size={20} />
             <span>Projects</span>
          </div>
          <div className="flex items-center space-x-3 text-gray-400 p-3 hover:text-white transition-colors">
             <Settings size={20} />
             <span>Settings</span>
          </div>
        </nav>
        <div className="mt-auto pt-12">
           <button className="flex items-center space-x-3 text-red-400 p-3 hover:text-red-300">
              <LogOut size={20} />
              <span>Logout</span>
           </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8 pt-24 md:pt-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-bold">Project Management</h1>
            <p className="text-gray-500">Add, edit or remove projects from your portfolio.</p>
          </div>
          <button className="bg-gold text-primary font-bold px-6 py-3 rounded-xl flex items-center space-x-2">
            <Plus size={20} />
            <span>Add New Project</span>
          </button>
        </div>

        <div className="bg-white dark:bg-primary/5 rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
           <table className="w-full text-left">
              <thead className="bg-gray-50 dark:bg-white/5 text-xs font-bold uppercase text-gray-500">
                 <tr>
                    <th className="px-6 py-4">Title</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                 {projects.map((project) => (
                   <tr key={project.id} className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-bold">{project.title}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{project.category}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{project.location}</td>
                      <td className="px-6 py-4">
                         <span className="bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-[10px] font-black uppercase px-2 py-1 rounded">Published</span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                         <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 size={18} /></button>
                         <button onClick={() => deleteProject(project.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={18} /></button>
                      </td>
                   </tr>
                 ))}
              </tbody>
           </table>
        </div>
      </main>
    </div>
  );
}
