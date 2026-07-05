"use client";

import styles from "./page.module.scss";
import { useEffect, useState } from "react";

export default function Home() {
  const [windowsWidth, setWindowsWidth] = useState(0);

  const getBlocks = () => {
    const blockSize = windowsWidth * 0.05;
    const nbOfBlocks = Math.ceil(window.innerHeight / blockSize);
    return [...Array(nbOfBlocks).keys()].map((_, index) => {
      return (
        <div key={index} onMouseEnter={(e) => colorize(e.currentTarget)}></div>
      );
    });
  };

  const colorize = (el) => {
    el.style.backgroundColor = "black";

    setTimeout(() => {
      el.style.backgroundColor = "transparent";
    }, 300);
  };

  useEffect(() => {
    setWindowsWidth(window.innerWidth);
  }, []);

  return (
    <div className={styles.container}>
      {/* <div className={styles.body}>
        <p>We specialize in turning space into complexe shapes</p>
      </div> */}

      <div className={styles.grid}>
        {windowsWidth > 0 &&
          [...Array(20).keys()].map((_, index) => {
            return (
              <div key={"b_" + index} className={styles.column}>
                {getBlocks()}
              </div>
            );
          })}
      </div>
    </div>
  );
}
