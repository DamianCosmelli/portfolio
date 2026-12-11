"use client";

import { motion } from "framer-motion";
import { contactContent } from "@/lib/data";
import Button from "../ui/Button";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-zinc-50 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {contactContent.title}
        </motion.h2>

        <motion.p
          className="text-zinc-400 text-lg mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {contactContent.subtitle}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Button href={personalInfo.linkedin} variant="outline" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="w-5 h-5 mr-2" />
            LinkedIn
          </Button>
          <Button href={personalInfo.github} variant="outline" target="_blank" rel="noopener noreferrer">
            <FaGithub className="w-5 h-5 mr-2" />
            GitHub
          </Button>
        </motion.div>

        <motion.p
          className="text-zinc-500 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          © {new Date().getFullYear()} {personalInfo.name}. Todos los derechos reservados.
        </motion.p>
      </div>
    </section>
  );
}