"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface AnimatedAvatarProps {
  alt: string;
  size?: "md" | "sm";
}

export function AnimatedAvatar({ alt, size = "md" }: AnimatedAvatarProps) {
  const dim = size === "md" ? "w-16 h-16" : "w-9 h-9";
  const px = size === "md" ? 64 : 36;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.78 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`relative ${dim} shrink-0`}
    >
      {/* Rotating cyan-to-indigo orbital ring */}
      <span
        aria-hidden="true"
        className="absolute -inset-[3px] rounded-full bg-[conic-gradient(from_0deg,#38bdf8,#818cf8,#2dd4bf,transparent_70%,#38bdf8)] animate-[spin_7s_linear_infinite]"
      />
      <span
        aria-hidden="true"
        className="absolute -inset-[1px] rounded-full bg-[#060913]"
      />

      <div className="relative w-full h-full rounded-full overflow-hidden">
        <Image
          src="/avatar.jpg"
          alt={alt}
          width={px}
          height={px}
          className="w-full h-full object-cover object-top brightness-95 contrast-105 saturate-95"
          priority={size === "md"}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full shadow-[inset_0_0_12px_rgba(6,9,19,0.7)] pointer-events-none"
        />
      </div>

      {size === "md" && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#38bdf8] border-2 border-[#060913] shadow-[0_0_10px_#38bdf8] animate-pulse"
        />
      )}
    </motion.div>
  );
}
