"use client";

import { motion } from "framer-motion";

const leafPaths = [
  {
    d: "M34.8 6.2C21.8 7.4 12.4 15.4 9.7 28.8c9.9 2.7 20.6-1.8 25.1-11.2 1.8-3.7 2.3-7.6 0-11.4Z",
    vb: "0 0 40 40",
  },
  {
    d: "M8 4c-2 10 2 20 14 24 2-10-1-20-14-24Z",
    vb: "0 0 30 35",
  },
  {
    d: "M20 2C8 6 4 18 10 30c8-2 14-10 14-20 0-4-2-7-4-8Z",
    vb: "0 0 35 35",
  },
];

type Elem = {
  id: string;
  type: "leaf" | "bokeh" | "ring";
  x: string;
  y: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
  rot?: number;
  leafIdx?: number;
};

const elems: Elem[] = [
  { id: "l1", type: "leaf", x: "4%", y: "6%", size: 65, color: "rgba(46,125,50,0.25)", duration: 9, delay: 0, rot: -30, leafIdx: 0 },
  { id: "l2", type: "leaf", x: "91%", y: "22%", size: 50, color: "rgba(20,81,63,0.20)", duration: 11, delay: 2, rot: 45, leafIdx: 1 },
  { id: "l3", type: "leaf", x: "3%", y: "50%", size: 55, color: "rgba(11,61,46,0.22)", duration: 10, delay: 1, rot: 60, leafIdx: 2 },
  { id: "l4", type: "leaf", x: "88%", y: "65%", size: 45, color: "rgba(46,125,50,0.18)", duration: 12, delay: 3, rot: -50, leafIdx: 0 },
  { id: "l5", type: "leaf", x: "6%", y: "85%", size: 48, color: "rgba(20,81,63,0.20)", duration: 8.5, delay: 1.5, rot: 25, leafIdx: 1 },

  { id: "b1", type: "bokeh", x: "10%", y: "25%", size: 240, color: "rgba(46,125,50,0.06)", duration: 20, delay: 0 },
  { id: "b2", type: "bokeh", x: "78%", y: "48%", size: 280, color: "rgba(11,61,46,0.05)", duration: 24, delay: 4 },
  { id: "b3", type: "bokeh", x: "45%", y: "75%", size: 220, color: "rgba(46,125,50,0.05)", duration: 18, delay: 2 },

  { id: "r1", type: "ring", x: "93%", y: "10%", size: 70, color: "rgba(46,125,50,0.16)", duration: 14, delay: 1, rot: 0 },
  { id: "r2", type: "ring", x: "2%", y: "72%", size: 60, color: "rgba(20,81,63,0.13)", duration: 16, delay: 3, rot: 20 },
];

function FloatingItem({ e }: { e: Elem }) {
  if (e.type === "leaf") {
    const lp = leafPaths[e.leafIdx ?? 0];
    const r = e.rot ?? 0;
    return (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ left: e.x, top: e.y, width: e.size, height: e.size, color: e.color }}
        animate={{
          y: [0, -22, 5, -16, 0],
          x: [0, 10, -7, 12, 0],
          rotate: [r, r + 12, r - 8, r + 18, r],
        }}
        transition={{ duration: e.duration, delay: e.delay, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox={lp.vb} fill="currentColor" className="size-full" aria-hidden="true">
          <path d={lp.d} />
        </svg>
      </motion.div>
    );
  }

  if (e.type === "bokeh") {
    return (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute rounded-full"
        style={{
          left: e.x,
          top: e.y,
          width: e.size,
          height: e.size,
          background: `radial-gradient(circle, ${e.color}, transparent 70%)`,
        }}
        animate={{ y: [0, -25, 10, -18, 0], x: [0, -12, 8, -5, 0], scale: [1, 1.06, 0.96, 1.04, 1] }}
        transition={{ duration: e.duration, delay: e.delay, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  }

  if (e.type === "ring") {
    const r = e.rot ?? 0;
    return (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ left: e.x, top: e.y, width: e.size, height: e.size }}
        animate={{
          y: [0, -15, 6, -10, 0],
          x: [0, 8, -5, 6, 0],
          rotate: [r, r + 45, r + 90, r + 135, r + 180],
        }}
        transition={{ duration: e.duration, delay: e.delay, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 80 80" fill="none" className="size-full" aria-hidden="true">
          <circle cx="40" cy="40" r="32" stroke={e.color} strokeWidth="2" strokeDasharray="8 6" />
        </svg>
      </motion.div>
    );
  }

  return null;
}

export function FloatingElements() {
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden hidden lg:block" aria-hidden="true">
      {elems.map((e) => (
        <FloatingItem key={e.id} e={e} />
      ))}
    </div>
  );
}
