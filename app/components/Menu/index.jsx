"use client";
import { useState } from "react";
import Button from "../Button/button";
import { motion, AnimatePresence } from "framer-motion";
import Nav from "../Nav/nav";

const menu = {
  open: {
    width: "300px",
    height: "660px",
    top: "-10px",
    right: "-25px",
    opacity: 0.9,
    transition: { duration: 0.75, type: "tween", ease: [0.76, 0, 0.24, 1] },
  },

  closed: {
    width: "100px",
    height: "40px",
    top: "0px",
    right: "0px",
    opacity: 0,
    transition: {
      duration: 0.65,
      delay: 0.35,
      type: "tween",
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export default function Menu() {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className="absolute right-12 top-4 z-50">
      <motion.div
        className="w-96 h-162.5 bg-[#DB4393] opacity-70 rounded-md relative"
        variants={menu}
        animate={isActive ? "open" : "closed"}
        initial="closed"
      >
        <AnimatePresence>{isActive && <Nav />}</AnimatePresence>
      </motion.div>
      <Button
        isActive={isActive}
        toggleMenu={() => {
          setIsActive(!isActive);
        }}
      />
    </div>
  );
}
