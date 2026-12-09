"use client";

import { motion } from "framer-motion";
import { aboutContent } from "@/lib/data";
import Card from "../ui/Card";

export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-zinc-50 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {aboutContent.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              {/** en el texto de content, si existe dos caracteres de punto (..) al final de la oración, 
               * se debe agregar un salto de línea después del punto para que cada oración aparezca en una línea separada. 
               */}
              {aboutContent.content.split("..").map((sentence, index, sentences) => (
            <span key={index} className="block p-2">
              {sentence}
              {index < sentences.length - 1 && "."}
            </span>
          ))}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            {aboutContent.timeline.map((item, index) => (
              <Card key={index} hover={false} className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-cyan-400 text-sm font-medium">
                    {item.year}
                  </span>
                </div>
                <h3 className="text-zinc-100 font-semibold">{item.title}</h3>
                <p className="text-zinc-500 text-sm">{item.company}</p>
                <p className="text-zinc-400 text-sm mt-2">{item.description.split("..").map((sentence, index, sentences) => (
                    <span key={index} className="block">
                    {sentence}
                    {index < sentences.length - 1 && "."}
                    </span>
                  ))}</p>
              </Card>
            ))}
          </motion.div>
        </div> 
      </div>
    </section>
  );
}