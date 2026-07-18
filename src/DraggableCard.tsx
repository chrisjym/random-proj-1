import { useState } from "react";
import { motion } from "motion/react";
import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";
import guiltIm0 from "@/assets/cards/guilt_im_0.jpg";
import guiltIm1 from "@/assets/cards/guilt_im_1.jpg";
import guiltIm2 from "@/assets/cards/guilt_im_2.jpg";
import guiltIm3 from "@/assets/cards/guilt_im_3.jpg";
import guiltIm4 from "@/assets/cards/guilt_im_4.jpg";
import guiltIm5 from "@/assets/cards/guilt_im_5.jpg";
import guiltIm6 from "@/assets/cards/guilt_im_6.jpg";
import guiltIm7 from "@/assets/cards/guilt_im_7.jpg";

const items = [
  //   {
  //     title: "This is the last one",
  //     image: guiltIm1,
  //     className: "absolute top-40 left-[25%] rotate-[-7deg]",
  //   },
  //   {
  //     title: "Just a few more",
  //     image: guiltIm3,
  //     className: "absolute top-32 left-[55%] rotate-[10deg]",
  //   },
  //   {
  //     title: "Almost there",
  //     image: guiltIm4,
  //     className: "absolute top-20 right-[35%] rotate-[2deg]",
  //   },
  //   {
  //     title: "Keep going",
  //     image: guiltIm5,
  //     className: "absolute top-24 left-[45%] rotate-[-7deg]",
  //   },
  //   {
  //     title: "Drag em out the way",
  //     image: guiltIm6,
  //     className: "absolute top-8 left-[30%] rotate-[4deg]",
  //   },
  {
    title: "One more",
    image: guiltIm7,
    className: "absolute top-16 right-[20%] rotate-[-3deg]",
  },
];

// Shared across all cards so whichever one you grab jumps above the rest.
let topZIndex = 10;

function StackedCard({
  item,
  index,
}: {
  item: (typeof items)[number];
  index: number;
}) {
  const [zIndex, setZIndex] = useState(0);

  return (
    <motion.div
      className={item.className}
      style={{ zIndex }}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <DraggableCardBody
        onDragActivate={() => {
          topZIndex += 1;
          setZIndex(topZIndex);
        }}
      >
        <img
          src={item.image}
          alt={item.title}
          className="pointer-events-none relative z-10 h-80 w-80 object-cover"
        />
        <h3 className="mt-4 text-center text-2xl font-bold text-neutral-700 dark:text-neutral-300">
          {item.title}
        </h3>
      </DraggableCardBody>
    </motion.div>
  );
}

export function DraggableCardDemo({
  onReveal,
}: {
  /** Called when the "Remember when we did these?" button is clicked. */
  onReveal?: () => void;
}) {
  const [visible, setVisible] = useState(true);

  return (
    <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-visible">
      <motion.div
        className={`absolute inset-0 ${!visible ? "pointer-events-none" : ""}`}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <button
          className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 text-center text-3xl font-black text-amber-400 md:text-4xl dark:text-amber-800"
          onClick={() => {
            setVisible(false);
            onReveal?.();
          }}
        >
          Remember when we did these?
        </button>
        {items.map((item, index) => (
          <StackedCard key={item.title} item={item} index={index} />
        ))}
      </motion.div>
    </DraggableCardContainer>
  );
}
