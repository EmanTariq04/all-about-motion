"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import { useMotionValue } from "framer-motion";
import Footer from "./components/Footer";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis();

    lenis.on("scroll", ({scroll}) => { 
      document.documentElement.scrollTop = scroll;
     })

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy()
  }, []);

  return (
    <main className="">
      <div className="h-screen"></div>
     <Footer />
    </main>
  );
}
