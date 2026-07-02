import { motion, useMotionValue, useTransform, animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export function Typewriter({
  text,
  delay = 0,
  speed = 0.08,
}: {
  text: string;
  delay?: number;
  speed?: number;
}) {
  const [started, setStarted] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const shouldAnimate = !prefersReducedMotion && !isMobile;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!shouldAnimate) {
      setDisplayText(text);
      return;
    }

    if (isInView) {
      const timeout = setTimeout(() => setStarted(true), delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, delay, shouldAnimate, text]);

  useEffect(() => {
    if (!started || !shouldAnimate) return;

    const controls = animate(count, text.length, {
      type: "tween",
      duration: text.length * speed,
      ease: "linear",
    });
    return controls.stop;
  }, [started, shouldAnimate, text.length, speed]);

  useEffect(() => {
    if (!shouldAnimate) return;

    return rounded.on("change", (latest) => {
      setDisplayText(text.slice(0, latest));
    });
  }, [rounded, text, shouldAnimate]);

  return (
    <span ref={ref} className="inline-block">
      {shouldAnimate ? displayText : text}
    </span>
  );
}
export function MultiSegmentTypewriter({
  segments,
  delay = 0,
  speed = 0.08,
}: {
  segments: { text: string; className?: string }[];
  delay?: number;
  speed?: number;
}) {
  const [started, setStarted] = useState(false);
  const [activeSegmentIndex, setActiveSegmentIndex] = useState(0);
  const [displayText, setDisplayText] = useState<string[]>(segments.map(() => ""));
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const shouldAnimate = !prefersReducedMotion && !isMobile;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!shouldAnimate) {
      setDisplayText(segments.map((segment) => segment.text));
      return;
    }

    if (isInView) {
      const timeout = setTimeout(() => setStarted(true), delay * 1000);
      return () => clearTimeout(timeout);
    }
  }, [isInView, delay, shouldAnimate, segments]);

  useEffect(() => {
    if (!started || !shouldAnimate) return;

    const currentSegment = segments[activeSegmentIndex];
    if (!currentSegment) return;

    count.set(0);
    const controls = animate(count, currentSegment.text.length, {
      type: "tween",
      duration: currentSegment.text.length * speed,
      ease: "linear",
      onComplete: () => {
        if (activeSegmentIndex < segments.length - 1) {
          setActiveSegmentIndex((prev) => prev + 1);
        }
      },
    });
    return controls.stop;
  }, [started, activeSegmentIndex, segments, speed, count, shouldAnimate]);

  useEffect(() => {
    if (!shouldAnimate) return;

    return rounded.on("change", (latest) => {
      setDisplayText((prev) => {
        const next = [...prev];
        next[activeSegmentIndex] = segments[activeSegmentIndex].text.slice(0, latest);
        return next;
      });
    });
  }, [rounded, activeSegmentIndex, segments, shouldAnimate]);

  return (
    <span ref={ref} className="inline-block">
      {segments.map((segment, i) => (
        <span key={i} className={segment.className}>
          {shouldAnimate ? displayText[i] : segment.text}
        </span>
      ))}
    </span>
  );
}
