import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";

const LandingPageSections = lazy(() =>
  import("@/components/site/LandingPageSections").then((module) => ({
    default: module.LandingPageSections,
  })),
);

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const update = () => setReduceMotion(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return (
    <MotionConfig reducedMotion={reduceMotion ? "always" : "user"}>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<SectionsFallback />}>
          <LandingPageSections />
        </Suspense>
      </main>
      <Footer />
    </MotionConfig>
  );
}

function SectionsFallback() {
  return (
    <div aria-hidden="true" className="space-y-0">
      <div className="py-24" />
      <div className="py-24" />
      <div className="py-24" />
      <div className="py-24" />
      <div className="py-24" />
    </div>
  );
}
