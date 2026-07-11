"use client";

import Image from "next/image";
import styles from "./style.module.scss";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { motion } from "framer-motion";

export default function LandingPage() {
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const firstText = useRef(null);
  const secondText = useRef(null);
  const slider = useRef(null);

  let xPercent = 0;
  let direction = -1;

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    requestAnimationFrame(animate);

    gsap.to(slider.current, {
      scrollTrigger: {
        trigger: document.documentElement,
        scrub: 0.5,
        start: 0,
        end: window.innerHeight,
        onUpdate: (e) => (direction = e.direction * -1),
      },
      x: "-=300px",
    });
    // gsap.set(secondText.current, {
    //   left: secondText.current.etBoundingClientRect().width,
    // });
  }, []);

  const animate = () => {
    if (xPercent < -100) {
      xPercent = 0;
    } else if (xPercent > 0) {
      xPercent = -100;
    }
    gsap.set(firstText.current, { xPercent: xPercent });
    gsap.set(secondText.current, { xPercent: xPercent });
    requestAnimationFrame(animate);
    xPercent += 0.1 * direction;
  };

  return (
    <main className={styles.main}>
      <Image
        src="/images/Summer_drop-web_poster_1.jpg"
        fill
        alt="bg"
        className="img"
      />

     <button
  onMouseEnter={() => setHovered(true)}
  onMouseLeave={() => setHovered(false)}
  onMouseMove={(e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setMouse({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }}
  className="group absolute bottom-12 left-1/2 -translate-x-1/2 overflow-hidden rounded-full bg-white border-white px-8 py-3 font-medium text-black cursor-pointer"
>
  {/* Fill circle */}
  <motion.span
    className="pointer-events-none absolute h-20 w-20 rounded-full bg-[#DB4393]"
    style={{
      left: mouse.x,
      top: mouse.y,
      x: "-50%",
      y: "-50%",
    }}
    animate={{
      scale: hovered ? 5 : 0,
    }}
    transition={{
      duration: 0.6,
      ease: [0.76, 0, 0.24, 1],
    }}
  />

  <span className="relative z-10 transition-colors duration-300 uppercase text-xs group-hover:text-white">
    Shop Now
  </span>
</button>

      {/* <div className={styles.sliderContainer}>
        <div ref={slider} className={styles.slider}>
          <p ref={firstText}>Freelance Developer -</p>
          <p ref={secondText}>Freelance Develope -</p>
        </div>
      </div> */}
    </main>
  );
}
