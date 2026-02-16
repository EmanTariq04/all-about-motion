"use client";

import { useEffect, useRef, useState } from "react";
import Index from "./components/Projects";
import LandingPage from "./components/Landing/landingPage";
import Description from "./components/Description/description";
import SlidingImages from "./components/SlidingImages/slidingImages";
import Contact from "./components/Footer/contact";
import Preloader from "./components/Preloader/Preloader";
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
        {isLoading && <Preloader />}
      </AnimatePresence>
      <LandingPage />
      <Description />
      <section ref={sectionRef} className="relative">
        <Index />
      </section>
      <SlidingImages />
      <Contact />
    </>
  );
}
