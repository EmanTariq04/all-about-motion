"use client";

import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import styles from "./page.module.scss";
import Image from "next/image";
import { useScroll, useTransform, motion } from "framer-motion";
import useDimension from "./useDimension";

const images = [
  "c2.jpg",
  "c2montreal.png",
  "decimal.jpg",
  "funny.jpg",
  "google.jpg",
  "locomotive.png",
  "maven.jpg",
  "officestudio.png",
  "panda.jpg",
  "powell.jpg",
  "silencio.png",
  "wix.jpg",
  "c2.jpg",
  "c2montreal.png",
  "decimal.jpg",
  "funny.jpg",
]

export default function Home() {
  const container = useRef(null);
  const dimension = useDimension();
  const {scrollYProgress} = useScroll({
    target: container,
    offset: ["start end", "end start"]
  })
  const { height } = dimension;
  const y = useTransform(scrollYProgress, [0, 1], [0, height * 2])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3.3])
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 1.25])
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 3])
  
  useEffect(() => {
    const lenis = new Lenis();

    // lenis.on("scroll", ({ scroll }) => {
    //   document.documentElement.scrollTop = scroll;
    // });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <main className={styles.main}>
      <div className={styles.spacer}></div>
      <div ref={container} className={styles.gallery}>
        <Column images={[images[0], images[1], images[2]]} y={y} />
        <Column images={[images[3], images[4], images[5]]} y={y2} />
        <Column images={[images[6], images[7], images[8]]} y={y3} />
        <Column images={[images[9], images[10], images[11]]} y={y4} />
      </div>
      <div className={styles.spacer}></div>
    </main>
  );
}

const Column = ({images, y=0}) => { 
  return (
    <motion.div style={{y}} className={styles.column}>
      {images.map((src, index) => { 
        return <div key={index} className={styles.imageContainer}>
          <Image src={`/images/${src}`} fill alt="image" />
        </div>
       })}
    </motion.div>
  )
 }