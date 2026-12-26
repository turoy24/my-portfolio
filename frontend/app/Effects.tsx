"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";

const words = ["web applications", "Python APIs", "AI-powered features"];

export function Typing() {
  const [word, setWord] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const full = words[word];
    let timer: ReturnType<typeof setTimeout>;
    if (!deleting && length === full.length) {
      timer = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && length === 0) {
      timer = setTimeout(() => {
        setDeleting(false);
        setWord((word + 1) % words.length);
      }, 300);
    } else {
      timer = setTimeout(() => setLength(length + (deleting ? -1 : 1)), 70);
    }
    return () => clearTimeout(timer);
  }, [word, length, deleting]);

  return <span className="text-teal-400">{words[word].slice(0, length)}|</span>;
}

export function Reveal({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-30 h-1 origin-left bg-teal-400"
      style={{ scaleX: scrollYProgress }}
    />
  );
}