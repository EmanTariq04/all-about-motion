"use client";

import { useEffect, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { motion } from "framer-motion";
import styles from "./page.module.scss";
import Header from "./components/Header";
import Menu from "./components/Menu";
import PixelBackground from "./components/pixelBackground/centered";
// import HorizontalPixelBackground from "./components/pixelBackground/horizontal";
import VerticalPixelBackground from "./components/pixelBackground/vertical";

export default function Home() {
  const [menuIsActive, setMenuIsActive] = useState(false);
  // const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // const updateDimensions = () => {
  //   const { innerWidth, innerHeight } = window;
  //   setDimensions({width: innerWidth, height: innerHeight})
  // }

  //   useEffect( () => {
  //   updateDimensions();
  //   window.addEventListener('resize', updateDimensions);
  //   return () => window.removeEventListener('resize', updateDimensions)
  // }, [])
  
  useEffect(() => {
    const lenis = new Lenis();

    lenis.on("scroll", ({ scroll }) => {
      document.documentElement.scrollTop = scroll;
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <main className={styles.main}>
      <Header menuIsActive={menuIsActive} setMenuIsActive={setMenuIsActive} />
      {/* <Menu menuIsActive={menuIsActive} /> */}
      {/* <PixelBackground menuIsActive={menuIsActive} /> */}
      {/* <HorizontalPixelBackground menuIsActive={menuIsActive} /> */}
      <VerticalPixelBackground menuIsActive={menuIsActive} />
    </main>
  );
}
