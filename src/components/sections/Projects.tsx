"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { projects, skillIcons } from "@/lib/data";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { ArrowUpRight, Code2 } from "lucide-react";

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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <Badge key={tech} icon={skillIcons[tech]}>
                      {tech}
                    </Badge>
                  ))}
                </div>
                {project.image && (
                  <div className="relative w-full h-40 mb-4 rounded-lg overflow-hidden bg-zinc-800">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex gap-3">
                 {project.demo && (
                  <Button
                    href={project.demo}
                    variant="primary"
                    className="text-sm py-2 px-4"
                  >
                    <ArrowUpRight className="w-4 h-4 mr-1" />
                    Demo
                  </Button>)}
                  <Button
                    href={project.repo}
                    variant="outline"
                    className="text-sm py-2 px-4"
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