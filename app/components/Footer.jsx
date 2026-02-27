"use client";

import { useScroll } from "framer-motion";
import { useEffect, useRef } from "react";

export default function Footer() {
  const container = useRef();
  const texts = useRef([]);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    scrollYProgress.on("change", (e) => {
      texts.current.forEach((text, i) => {
        text.setAttribute("startOffset", -30 + i * 40 + e * 40 + "%");
      });
    });
    // return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div ref={container}>
      <svg className="mb-40 w-full" viewBox="0 0 250 90">
        <path
          id="curve"
          d="m0,88.5c61.37,0,61.5-68,126.5-68,58,0,51,68,123,68"
          fill="none"
          stroke="black"
          strokeWidth={0}
        />
        <text className="text-[6px] uppercase" style={{ fill: "red" }}>
          {[...Array(3)].map((_, i) => {
            return (
              <textPath
                ref={(ref) => (texts.current[i] = ref)}
                key={i}
                startOffset={i * 40 + "%"}
                href="#curve"
              >
                Lorem ipsum dolor, consectetur
              </textPath>
            );
          })}
        </text>
      </svg>
      <div className="h-[250px]"></div>
    </div>
  );
}
