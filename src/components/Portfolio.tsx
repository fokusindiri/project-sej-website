"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, MapPin, Calendar } from "lucide-react";
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioCategory,
  PortfolioItem,
} from "@/config/siteAssets";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-brand-light border border-slate-200 text-brand-primary text-xs font-bold uppercase tracking-wider">
              Portofolio Proyek
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
              Setiap Proyek Memiliki Cerita.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter kategori portofolio"
            className="flex flex-wrap items-center gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-brand-primary text-white shadow-sm"
                      : "bg-brand-light text-slate-600 hover:text-brand-primary hover:bg-slate-200/70"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-soft hover:shadow-elevated transition-all duration-300"
              >
                {/* Image Wrapper with Consistent Aspect Ratio */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/40 transition-colors duration-300 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-brand-primary text-xs font-bold shadow-lg">
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Lihat Detail</span>
                    </span>
                  </div>

                  {/* Category Pill */}
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-md bg-white/95 backdrop-blur-sm text-brand-primary text-xs font-bold shadow-sm">
                    {project.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-accent" />
                      {project.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-brand-secondary" />
                      {project.year}
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-brand-dark group-hover:text-brand-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-brand-dark/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl overflow-hidden max-w-3xl w-full shadow-2xl border border-slate-200"
            >
              <div className="relative aspect-[16/10] bg-slate-900">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup lightbox"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-brand-dark hover:bg-brand-accent hover:text-white flex items-center justify-center shadow-md transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="px-3 py-1 rounded-md bg-brand-primary text-white">
                    {selectedProject.category}
                  </span>
                  <span className="text-slate-500">
                    {selectedProject.location} &bull; {selectedProject.year}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-extrabold text-brand-dark">
                  {selectedProject.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
