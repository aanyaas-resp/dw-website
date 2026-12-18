"use client";

import { motion } from "motion/react";

const stars = [
  { top: "5%", left: "7%", size: 12, color: "#f59e0b", duration: 3.2, delay: 0 },
  { top: "12%", left: "24%", size: 9, color: "#c084fc", duration: 2.8, delay: 0.3 },
  { top: "8%", left: "48%", size: 14, color: "#38bdf8", duration: 3.6, delay: 0.5 },
  { top: "16%", left: "83%", size: 17, color: "#f472b6", duration: 3.4, delay: 0.1 },
  { top: "23%", left: "13%", size: 10, color: "#84cc16", duration: 2.9, delay: 0.7 },
  { top: "29%", left: "36%", size: 13, color: "#fbbf24", duration: 3.8, delay: 0.4 },
  { top: "26%", left: "68%", size: 10, color: "#60a5fa", duration: 3.1, delay: 0.2 },
  { top: "35%", left: "94%", size: 12, color: "#a3e635", duration: 3.5, delay: 0.8 },
  { top: "43%", left: "6%", size: 13, color: "#fb7185", duration: 3.4, delay: 0.6 },
  { top: "50%", left: "26%", size: 16, color: "#38bdf8", duration: 3.7, delay: 0.2 },
  { top: "45%", left: "53%", size: 9, color: "#f59e0b", duration: 2.9, delay: 0.9 },
  { top: "56%", left: "77%", size: 14, color: "#c084fc", duration: 3.3, delay: 0.5 },
  { top: "65%", left: "16%", size: 13, color: "#84cc16", duration: 3.6, delay: 0.1 },
  { top: "72%", left: "44%", size: 10, color: "#f472b6", duration: 3, delay: 0.7 },
  { top: "68%", left: "63%", size: 16, color: "#fbbf24", duration: 3.5, delay: 0.3 },
  { top: "78%", left: "89%", size: 11, color: "#60a5fa", duration: 3.2, delay: 0.8 },
  { top: "88%", left: "9%", size: 9, color: "#c084fc", duration: 2.7, delay: 0.4 },
  { top: "92%", left: "34%", size: 14, color: "#f59e0b", duration: 3.8, delay: 0.6 },
  { top: "86%", left: "58%", size: 11, color: "#38bdf8", duration: 3.1, delay: 0.1 },
  { top: "95%", left: "76%", size: 13, color: "#fb7185", duration: 3.4, delay: 0.5 },
  { top: "4%", left: "64%", size: 8, color: "#84cc16", duration: 3.3, delay: 0.2 },
  { top: "19%", left: "56%", size: 11, color: "#fbbf24", duration: 3.7, delay: 0.6 },
  { top: "32%", left: "5%", size: 9, color: "#60a5fa", duration: 2.9, delay: 0.4 },
  { top: "38%", left: "43%", size: 14, color: "#f472b6", duration: 3.4, delay: 0.8 },
  { top: "48%", left: "90%", size: 10, color: "#a3e635", duration: 3, delay: 0.1 },
  { top: "61%", left: "33%", size: 12, color: "#c084fc", duration: 3.5, delay: 0.5 },
  { top: "74%", left: "5%", size: 14, color: "#f59e0b", duration: 3.2, delay: 0.7 },
  { top: "82%", left: "48%", size: 9, color: "#60a5fa", duration: 2.8, delay: 0.3 },
  { top: "90%", left: "94%", size: 12, color: "#84cc16", duration: 3.6, delay: 0.9 },
];

export default function Starfield() {
  const symbols = ["✦", "✧", "⋆", "★"];

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {stars.map((star, index) => (
        <motion.span
          key={index}
          className="absolute select-none font-sans font-bold"
          style={{
            top: star.top,
            left: star.left,
            color: star.color,
            fontSize: star.size,
            textShadow: `0 0 12px ${star.color}`,
          }}
          animate={{
            x: [0, ((index * 17) % 39) - 19, 0],
            y: [0, ((index * 13) % 43) - 21, 0],
            scale: [0.35, 1.25, 0.45],
            rotate: [0, index % 2 === 0 ? 90 : -90, 180],
            opacity: [0.08, 0.75, 0.12],
          }}
          transition={{ duration: star.duration, delay: star.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          {symbols[index % symbols.length]}
        </motion.span>
      ))}
    </div>
  );
}
