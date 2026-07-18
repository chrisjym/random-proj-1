import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EncryptedText } from "./components/ui/encrypted-text";
import "./App.css";
import { DraggableCardDemo } from "./DraggableCard";
import { ComingSoon } from "./ComingSoon";
import { cn } from "@/lib/utils";
import hangoutBg from "@/assets/backgrounds/hangout-bg.jpg";
import { LandingPage } from "./Landing";

function App() {
  const [showCard, setShowCard] = useState(false);
  const [showPhotoBg, setShowPhotoBg] = useState(false);
  const heroTrackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroTrackRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0.7, 1], [1, 0]);

  return (
    <div className="bg-black">
      <div ref={heroTrackRef} className="relative h-[200vh]">
        <motion.div
          style={{ opacity: heroOpacity }}
          className="sticky top-0 flex h-screen w-full items-center justify-center bg-white dark:bg-black"
        >
          <div
            className={cn(
              "absolute inset-0",
              "[background-size:40px_40px]",
              "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
              "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
            )}
          />
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${hangoutBg})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: showPhotoBg ? 1 : 0 }}
            transition={{ duration: 1.2 }}
          />
          <p className="text-8xl font-mono">
            <p className="text-8xl">
              <EncryptedText
                text="HEY"
                encryptedClassName="text-neutral-500"
                revealedClassName="text-amber-500 text-amber-500"
                revealDelayMs={70}
                holdMs={6000}
              ></EncryptedText>
            </p>
            {!showCard && (
              <EncryptedText
                text="LET'S HANG OUT !"
                encryptedClassName="text-neutral-500"
                revealedClassName="dark:text-white text-black"
                revealDelayMs={100}
                holdMs={3000}
                onErased={() => setShowCard(true)}
              ></EncryptedText>
            )}
            {showCard && (
              <DraggableCardDemo
                onReveal={() => setShowPhotoBg(true)}
              ></DraggableCardDemo>
            )}
          </p>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>
          {showPhotoBg && <LandingPage />}
        </motion.div>
      </div>
      {showPhotoBg && <ComingSoon />}
    </div>
  );
}

export default App;
