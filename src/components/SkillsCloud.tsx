"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Next.Js", top: "18%", left: "20%", delay: 0 },
  { name: "PHP", top: "65%", left: "70%", delay: 0.4 },
  { name: "HTML", top: "18%", left: "58%", delay: 0.2 },
  { name: "CSS", top: "40%", left: "75%", delay: 0.6 },
  { name: "Tailwind", top: "45%", left: "10%", delay: 0.3 },
  { name: "React", top: "75%", left: "22%", delay: 0.5 },
  { name: "APIs", top: "80%", left: "50%", delay: 0.1 },
];

export default function SkillsCloud() {
  return (
    <div className="relative w-full h-[450px] flex items-center justify-center">
      {/* Central glow element */}
      <div className="absolute w-72 h-72 bg-brand-teal/10 blur-[90px] rounded-full" />

      {/* Floating Skill Badges */}
      {skills.map((skill, index) => (
        <motion.div
          key={index}
          className="absolute bg-gray-900/50 backdrop-blur-md border border-gray-800 px-4 py-2 rounded-xl text-sm font-mono text-gray-300 shadow-xl cursor-default hover:border-brand-teal hover:text-white transition-colors"
          style={{ top: skill.top, left: skill.left }}
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
            delay: skill.delay,
          }}
          whileHover={{ scale: 1.1, zIndex: 50 }}
        >
          {skill.name}
        </motion.div>
      ))}

      {/* Center illustration placeholder */}
      <div className="z-10 bg-brand-dark border-2 border-brand-teal/30 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl">
        <span className="text-3xl">🚀</span>
      </div>
    </div>
  );
}