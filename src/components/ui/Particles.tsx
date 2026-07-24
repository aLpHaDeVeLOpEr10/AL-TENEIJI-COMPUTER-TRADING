"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

interface ParticlesProps {
  count?: number;
  className?: string;
}

/**
 * Lightweight animated particle field. Rendered client-only (after mount) so
 * Framer Motion's numeric style serialization can't cause an SSR/client
 * hydration mismatch. Purely decorative, so skipping it on the server is safe.
 */
export default function Particles({ count = 26, className }: ParticlesProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (n: number) => {
        const x = Math.sin((i + 1) * n) * 10000;
        return x - Math.floor(x);
      };
      return {
        id: i,
        left: seed(12.9898) * 100,
        top: seed(78.233) * 100,
        size: 1 + seed(43.123) * 3,
        duration: 6 + seed(9.71) * 10,
        delay: seed(3.33) * 6,
        opacity: 0.2 + seed(5.17) * 0.6,
      };
    });
  }, [count]);

  if (!mounted) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-cyan"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px rgba(0,200,255,0.8)",
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [p.opacity * 0.3, p.opacity, p.opacity * 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
