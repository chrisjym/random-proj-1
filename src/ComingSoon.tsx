import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import festBg from "@/assets/backgrounds/fest-bg.jpg";

export function ComingSoon() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });
  const bgOpacity = useTransform(scrollYProgress, [0.2, 1], [0, 0.5]);

  return (
    <div
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        // style={{ backgroundImage: `url(${festBg})`, opacity: bgOpacity }}
      />
      <p className="relative z-10 text-3xl font-black text-amber-400 md:text-4xl">
        More to come...
      </p>
    </div>
  );
}
