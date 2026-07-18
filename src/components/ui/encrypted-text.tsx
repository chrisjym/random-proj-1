"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/utils";

type EncryptedTextProps = {
  text: string;
  className?: string;
  /**
   * Time in milliseconds between revealing each subsequent real character.
   * Lower is faster. Defaults to 50ms per character.
   */
  revealDelayMs?: number;
  /** Optional custom character set to use for the gibberish effect. */
  charset?: string;
  /**
   * Time in milliseconds between gibberish flips for unrevealed characters.
   * Lower is more jittery. Defaults to 50ms.
   */
  flipDelayMs?: number;
  /** CSS class for styling the encrypted/scrambled characters */
  encryptedClassName?: string;
  /** CSS class for styling the revealed characters */
  revealedClassName?: string;
  /**
   * How long (ms) to hold the fully-revealed text before erasing it back
   * into gibberish and fading out. Omit to leave the text revealed forever.
   */
  holdMs?: number;
  /**
   * Time in milliseconds between un-revealing each character during the
   * erase phase. Defaults to revealDelayMs.
   */
  eraseDelayMs?: number;
  /** Called once the erase animation finishes (text fully hidden). */
  onErased?: () => void;
};

const DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const FADE_DURATION_MS = 400;

function generateRandomCharacter(charset: string): string {
  const index = Math.floor(Math.random() * charset.length);
  return charset.charAt(index);
}

function generateGibberishPreservingSpaces(
  original: string,
  charset: string,
): string {
  if (!original) return "";
  let result = "";
  for (let i = 0; i < original.length; i += 1) {
    const ch = original[i];
    result += ch === " " ? " " : generateRandomCharacter(charset);
  }
  return result;
}

export const EncryptedText: React.FC<EncryptedTextProps> = ({
  text,
  className,
  revealDelayMs = 50,
  charset = DEFAULT_CHARSET,
  flipDelayMs = 50,
  encryptedClassName,
  revealedClassName,
  holdMs,
  eraseDelayMs,
  onErased,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  const [revealCount, setRevealCount] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const animationFrameRef = useRef<number | null>(null);
  const fadeTimeoutRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const lastFlipTimeRef = useRef<number>(0);
  const scrambleCharsRef = useRef<string[]>(
    text ? generateGibberishPreservingSpaces(text, charset).split("") : [],
  );

  useEffect(() => {
    if (!isInView) return;

    // Reset state for a fresh animation whenever dependencies change
    const initial = text
      ? generateGibberishPreservingSpaces(text, charset)
      : "";
    scrambleCharsRef.current = initial.split("");
    startTimeRef.current = performance.now();
    lastFlipTimeRef.current = startTimeRef.current;
    setRevealCount(0);
    setIsVisible(true);

    const totalLength = text.length;
    const effectiveRevealDelay = Math.max(1, revealDelayMs);
    const effectiveEraseDelay = Math.max(1, eraseDelayMs ?? revealDelayMs);
    const revealDuration = totalLength * effectiveRevealDelay;
    const eraseDuration = totalLength * effectiveEraseDelay;

    let isCancelled = false;
    let hasErased = false;

    const update = (now: number) => {
      if (isCancelled) return;

      const elapsedMs = now - startTimeRef.current;

      let currentRevealCount: number;
      let animationDone = false;

      if (elapsedMs < revealDuration) {
        currentRevealCount = Math.floor(elapsedMs / effectiveRevealDelay);
      } else if (holdMs == null) {
        currentRevealCount = totalLength;
        animationDone = true;
      } else if (elapsedMs < revealDuration + holdMs) {
        currentRevealCount = totalLength;
      } else {
        const eraseElapsed = elapsedMs - revealDuration - holdMs;
        if (eraseElapsed < eraseDuration) {
          currentRevealCount =
            totalLength - Math.floor(eraseElapsed / effectiveEraseDelay);
        } else {
          currentRevealCount = 0;
          animationDone = true;
          hasErased = true;
        }
      }

      currentRevealCount = Math.max(0, Math.min(totalLength, currentRevealCount));
      setRevealCount(currentRevealCount);

      if (animationDone) {
        if (hasErased) {
          setIsVisible(false);
          fadeTimeoutRef.current = window.setTimeout(() => {
            if (!isCancelled) onErased?.();
          }, FADE_DURATION_MS);
        }
        return;
      }

      // Re-randomize un-revealed scramble characters on an interval
      const timeSinceLastFlip = now - lastFlipTimeRef.current;
      if (timeSinceLastFlip >= Math.max(0, flipDelayMs)) {
        for (let index = 0; index < totalLength; index += 1) {
          if (index >= currentRevealCount) {
            if (text[index] !== " ") {
              scrambleCharsRef.current[index] =
                generateRandomCharacter(charset);
            } else {
              scrambleCharsRef.current[index] = " ";
            }
          }
        }
        lastFlipTimeRef.current = now;
      }

      animationFrameRef.current = requestAnimationFrame(update);
    };

    animationFrameRef.current = requestAnimationFrame(update);

    return () => {
      isCancelled = true;
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (fadeTimeoutRef.current !== null) {
        window.clearTimeout(fadeTimeoutRef.current);
      }
    };
  }, [isInView, text, revealDelayMs, charset, flipDelayMs, holdMs, eraseDelayMs, onErased]);

  if (!text) return null;

  return (
    <motion.span
      ref={ref}
      className={cn(className)}
      aria-label={text}
      role="text"
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: FADE_DURATION_MS / 1000 }}
    >
      {text.split("").map((char, index) => {
        const isRevealed = index < revealCount;
        const displayChar = isRevealed
          ? char
          : char === " "
            ? " "
            : (scrambleCharsRef.current[index] ??
              generateRandomCharacter(charset));

        return (
          <span
            key={index}
            className={cn(isRevealed ? revealedClassName : encryptedClassName)}
          >
            {displayChar}
          </span>
        );
      })}
    </motion.span>
  );
};
