"use client";

import { useEffect, useRef, useState } from "react";
// import Index from "./components/Projects";
import LandingPage from "./components/Landing/landingPage";

import { AnimatePresence } from "framer-motion";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const sectionRef = useRef(null);

  useEffect(() => {
    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      const locomotiveScroll = new LocomotiveScroll();

      setTimeout(() => {
        setIsLoading(false);
        document.body.style.cursor = "default";
        window.scrollTo(0, 0);
      }, 2000);
    })();
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
      </AnimatePresence>
      <LandingPage />
      <section ref={sectionRef} className="relative">
        {/* <Index /> */}
      </section>
   
    </>
  );
}
