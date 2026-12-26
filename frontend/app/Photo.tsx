"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

export default function Photo({ spot }: { spot: "home" | "about" }) {
  const [atAbout, setAtAbout] = useState(false);

  useEffect(() => {
    const check = () => {
      const about = document.getElementById("about");
      // on the separate /about page there is no #about, so show the photo there
      setAtAbout(!about || about.getBoundingClientRect().top < window.innerHeight * 0.5);
    };
    check();
    window.addEventListener("scroll", check);
    return () => window.removeEventListener("scroll", check);
  }, []);

  const show = spot === "about" ? atAbout : !atAbout;

  return (
    <div className={`flex items-center justify-center ${spot === "home" ? "h-96" : "h-64"}`}>
      {show && (
        <motion.img
          layoutId="photo"
          src="/profile.png"
          alt="My photo"
          className={`border-2 border-teal-400 object-cover object-top ${
            spot === "home" ? "h-80 w-80" : "h-64 w-52"
          }`}
          style={{
            borderRadius: spot === "home" ? 160 : 24,
            background: "linear-gradient(160deg, #0b6b58, #031c1b)",
            boxShadow: "0 0 45px rgba(45,212,191,.45)",
          }}
          transition={{ type: "spring", duration: 1.4, bounce: 0.25 }}
        />
      )}
    </div>
  );
}