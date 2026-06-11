import { motion, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import React, { useEffect } from "react";

export const BackgroundEffects = React.memo(() => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 50, damping: 20, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200); // 200 is half the width/height
      mouseY.set(e.clientY - 200);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Dark Base */}
      <div className="absolute inset-0 bg-[#050505]" />
      
      {/* Grid Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Abstract Gradient Glows */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-[#d95a2b]/10 blur-[120px] mix-blend-screen"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-[60%] -right-[10%] w-[60%] h-[60%] rounded-full bg-[#e26a3f]/10 blur-[150px] mix-blend-screen"
      />

      {/* Mouse Follow Glow */}
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-[#d95a2b]/5 blur-[100px] mix-blend-screen pointer-events-none"
        style={{
          x: smoothX,
          y: smoothY,
        }}
      />
    </div>
  );
});
