"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import Button from "../ui/Button";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 py-20">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-5xl">
        <motion.div
          className="max-w-3xl text-center lg:text-left flex-1"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.p
          className="text-cyan-400 font-mesium mb-4 text-2xl md:text-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Hola, soy
        </motion.p>

        <motion.h1
          className="text-4xl md:text-6xl font-bold text-zinc-50 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {personalInfo.name}
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-zinc-400 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {personalInfo.role}
        </motion.p>

        <motion.p
          className="text-lg text-zinc-500 mb-10 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {/** en el texto de description, si existe dos caracteres de punto (..) al final de la oración, 
           * se debe agregar un salto de línea después del punto para que cada oración aparezca en una línea separada. 
           */}
         {personalInfo.description.split("..").map((sentence, index, sentences) => (
            <span key={index} className="block">
              {sentence}
              {index < sentences.length - 1 && "."}
            </span>
          ))}
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button href="#projects">Ver Proyectos</Button>
          <Button variant="outline" href="#contact">
            Contactar
          </Button>
        </motion.div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          className="hidden lg:flex flex-1 justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          <div className="relative w-80 h-80">
            {/* Círculo de fondo con gradiente */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            
            {/* Círculo principal con borde */}
            <div className="absolute inset-0 rounded-full border-2 border-cyan-400/50 overflow-hidden">
              {personalInfo.image && (
                <Image
                  src={personalInfo.image}
                  alt={personalInfo.name}
                  fill
                  sizes="320px"
                  className="object-cover"
                  priority
                />
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="w-6 h-10 border-2 border-zinc-600 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}