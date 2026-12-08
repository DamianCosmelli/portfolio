"use client";

import { motion } from "framer-motion";
import { skills, skillIcons } from "@/lib/data";
import Badge from "../ui/Badge";

interface SkillCategoryProps {
  title: string;
  items: string[];
  index: number;
}

function SkillCategory({ title, items, index }: SkillCategoryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <h3 className="text-lg font-semibold text-zinc-100 mb-4">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <Badge key={skill} icon={skillIcons[skill] as React.ReactNode}>
            {skill}
          </Badge>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const categories = [
    { title: "Frontend", items: skills.frontend },
    { title: "Backend", items: skills.backend },
    { title: "Herramientas", items: skills.tools },
    { title: "IA", items: skills.ia },
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-zinc-50 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Habilidades
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <SkillCategory
              key={category.title}
              title={category.title}
              items={category.items}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}