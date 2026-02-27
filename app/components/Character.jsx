"use client";

import styles from "../page.module.scss";
import { useRef } from "react";
import { useScroll, motion, useTransform } from "framer-motion";

function Paragraph({ value }) {
  const element = useRef(null);
  const { scrollYProgress } = useScroll({
    target: element,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = value.split(" ");

  return (
    <motion.p
      ref={element}
      className={styles.paragraph}
      // style={{ opacity: scrollYProgress }}
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        return (
          <Word range={[start, end]} progress={scrollYProgress} key={i}>
            {word}
          </Word>
        );
      })}
    </motion.p>
  );
}
export default Paragraph;

const Word = ({ children, range, progress }) => {
  const characters = children.split("");
  const amount = range[1] - range[0];
  const step = amount / children.length;
  return (
    <span className={styles.word}>
      {characters.map((character, i) => {
        const start = range[0] + (step * i);
        const end = range[0] + (step * (i + 1));
        return <Character range={[start, end]} progress={progress} key={i}>{character}</Character>;
      })}
    </span>
  );
};

const Character = ({ children, range, progress }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
};
