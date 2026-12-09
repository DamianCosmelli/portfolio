"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  onClick?: () => void;
  className?: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
}

export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  target,
  rel,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300";

  const variants = {
    primary:
      "bg-[#22d3ee] text-zinc-950 hover:bg-[#67e8f9] hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]",
    secondary:
      "bg-zinc-800 text-zinc-100 hover:bg-zinc-700",
    outline:
      "border border-zinc-700 text-zinc-300 hover:border-[#22d3ee] hover:text-[#22d3ee]",
  };

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
}