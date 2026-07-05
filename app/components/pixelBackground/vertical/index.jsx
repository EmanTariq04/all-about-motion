"use client";

import { useState, useEffect } from "react";
import styles from "./style.module.scss";
import { motion } from "framer-motion";

// const anim = {
//   initial: {
//     opacity: 0,
//   },
//   open: (delays) => ({
//     opacity: 1,
//     transition: { duration: 0, delay: 0.03 * delays[1] },
//   }),
//   closed: (delays) => ({
//     opacity: 0,
//     transition: { duration: 0, delay: 0.03 * delays[0] },
//   }),
// };
const anim = {
  initial: {
    opacity: 0,
  },
  open: (delays) => ({
    opacity: 1,
    transition: { duration: 0.4, delay: 0.03 * delays[1], ease: "easeOut" },
  }),
  closed: (delays) => ({
    opacity: 0,
    transition: { duration: 0.4, delay: 0.03 * delays[0], ease: "easeIn" },
  }),
};

export default function index({ menuIsActive }) {
  const [dimensions, setDimensions] = useState(null);

  useEffect(() => {
    setDimensions({
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
    });
  }, []);

  const shuffle = (a) => {
    var j, x, i;
    for (i = a.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      x = a[i];
      a[i] = a[j];
      a[j] = x;
    }
    return a;
  };

  const getBlocks = (indexOfColumn) => {
    const blockSize = dimensions.innerHeight * 0.1;
    const nbOfBlocks = Math.ceil(dimensions.innerWidth / blockSize);
    const shuffledIndexes = shuffle([...Array(nbOfBlocks)].map((_, i) => i));
    return shuffledIndexes.map((randomIndex, index) => {
      return (
        <motion.div
          key={index}
          className={styles.block}
          variants={anim}
          initial="initial"
          animate={menuIsActive ? "open" : "closed"}
          custom={[
            indexOfColumn + randomIndex,
            10 - indexOfColumn + randomIndex,
          ]}
        />
      );
    });
  };

  if (!dimensions) return null;

  return (
    <div className={styles.pixelBackground}>
      {[...Array(10)].map((_, i) => (
        <div key={i} className={styles.row}>
          {getBlocks(i)}
        </div>
      ))}
    </div>
  );
}
