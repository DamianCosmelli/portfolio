"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { projects, skillIcons } from "@/lib/data";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, X } from "lucide-react";

function ProjectImages({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const hasCarousel = images.length > 1;

  useEffect(() => {
    if (!hasCarousel || isModalOpen) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [hasCarousel, images.length, isModalOpen]);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsModalOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isModalOpen]);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % images.length);
  };

  if (images.length === 0) return null;

  return (
    <>
      <div className="relative w-full h-40 mb-4 rounded-lg overflow-hidden bg-zinc-800 group">
        <AnimatePresence mode="wait">
          <motion.div
            key={images[activeIndex]}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
          >
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label={`Ver ${title} en tamaño grande`}
              className="absolute inset-0 cursor-zoom-in"
            >
              <Image
                src={images[activeIndex]}
                alt={`${title} - imagen ${activeIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
            </button>
          </motion.div>
        </AnimatePresence>

        {hasCarousel && (
          <>
            <button
              type="button"
              onClick={showPrevious}
              aria-label={`Ver imagen anterior de ${title}`}
              className="absolute left-2 top-1/2 z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950/70 text-zinc-100 flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label={`Ver imagen siguiente de ${title}`}
              className="absolute right-2 top-1/2 z-10 -translate-y-1/2 w-8 h-8 rounded-full bg-zinc-950/70 text-zinc-100 flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 flex gap-1.5">
              {images.map((image, imageIndex) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveIndex(imageIndex)}
                  aria-label={`Ver imagen ${imageIndex + 1} de ${title}`}
                  aria-current={imageIndex === activeIndex}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    imageIndex === activeIndex ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {isModalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada de ${title}`}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 bg-black/90 p-4 md:p-8 flex items-center justify-center"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-6xl h-[80vh]"
            >
              <div className="absolute -top-12 inset-x-0 z-20 flex items-center justify-between gap-4">
                <h3 className="min-w-0 truncate text-lg md:text-xl font-semibold text-zinc-100">
                  {title}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Cerrar vista ampliada"
                  className="shrink-0 w-10 h-10 rounded-full bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={images[activeIndex]}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[activeIndex]}
                    alt={`${title} - imagen ampliada ${activeIndex + 1}`}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              {hasCarousel && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label={`Ver imagen anterior de ${title}`}
                    className="absolute left-2 top-1/2 z-20 -translate-y-1/2 w-11 h-11 rounded-full bg-zinc-950/80 text-zinc-100 flex items-center justify-center hover:bg-zinc-800 transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={`Ver imagen siguiente de ${title}`}
                    className="absolute right-2 top-1/2 z-20 -translate-y-1/2 w-11 h-11 rounded-full bg-zinc-950/80 text-zinc-100 flex items-center justify-center hover:bg-zinc-800 transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 z-20 -translate-x-1/2 flex gap-2 rounded-full bg-zinc-950/70 px-3 py-2">
                    {images.map((image, imageIndex) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setActiveIndex(imageIndex)}
                        aria-label={`Ver imagen ${imageIndex + 1} de ${title}`}
                        aria-current={imageIndex === activeIndex}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          imageIndex === activeIndex ? "bg-white" : "bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </motion.div>,
          document.body
        )}
    </>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-zinc-50 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Proyectos
        </motion.h2>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col">
                <h3 className="text-xl font-semibold text-zinc-100 mb-3">
                  {project.title}
                </h3>
                <p className="text-zinc-400 mb-4 flex-grow">
                  {project.description.split("..").map((sentence, index, sentences) => (
                    <span key={index} className="block">
                      {sentence}
                      {index < sentences.length - 1 && "."}
                    </span>
            ))}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <Badge key={tech} icon={skillIcons[tech]}>
                      {tech}
                    </Badge>
                  ))}
                </div>
                <ProjectImages
                  title={project.title}
                  images={project.images}
                />
                <div className="flex gap-3">
                 {project.demo && (
                  <Button
                    href={project.demo}
                    variant="primary"
                    className="text-sm py-2 px-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    Demo
                  </Button>)}
                  <Button
                    href={project.repo}
                    variant="outline"
                    className="text-sm py-2 px-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Code2 className="w-4 h-4 mr-1" />
                    Código
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}