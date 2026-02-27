"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";
import Paragraph from "./components/Paragraph";
import Word from "./components/Word";
import Character from "./components/Character";

const paragraph =
  "Inspired by many awwwards websites that use this effect to create a nice entrance for their content. The animation is triggered by the scroll position using the useScroll hook from Framer Motion. The opacity of each word or character is modified based on the scroll progress, creating a smooth and visually appealing animation as the user scrolls through the page.";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  });

  return (
    <main className="">
      <div style={{ height: "100vh" }}></div>
      {/* <Paragraph value={paragraph} /> */}
      {/* <Word value={paragraph} /> */}
      <Character value={paragraph} />
      <div style={{ height: "100vh" }}></div>
    </main>
  );
}
