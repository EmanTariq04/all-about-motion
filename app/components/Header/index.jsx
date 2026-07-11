// "use client";

// import Image from "next/image";
// import Menu from "../Menu";
// import { Search, UserRound, Handbag } from "lucide-react";

// export default function Index() {

//   return (
//     <>
//       <header className="flex items-center justify-between p-2 bg-linear-to-r from-[#DB4393] via-[#EBC3D8] to-[#F8E8F0]">
//         <div className="flex gap-4 px-2 text-white">
//           <Search size={20} /> 
//           <UserRound size={20} />
//           <Handbag size={20} />
//         </div>

//         <div>
//           <Image
//             src="/images/Kiyowo.svg"
//             alt="Logo"
//             height={100}
//             width={100}
//             className="object-contain"
//           />
//         </div>

//         <div>
//           <Menu />
//         </div>
//       </header>

//     </>
//   );
// }



























"use client";

import Image from "next/image";
import Menu from "../Menu";
import { Search, UserRound, Handbag } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function Index() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 80);
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-18">
      {/* background gradient bar - fades out once split */}
      <motion.div
        className="absolute h-16 inset-0 bg-linear-to-r from-[#DB4393] via-[#EBC3D8] to-[#F8E8F0] -z-10"
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.35 }}
      />

      {/* logo, centered, sits BEHIND the floating panels */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-0"
        animate={{ scale: scrolled ? 0.85 : 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <Image
          src="/images/Kiyowo.svg"
          alt="Logo"
          height={100}
          width={100}
          className="object-contain"
        />
      </motion.div>

      {/* left panel: search / user / bag */}
      <motion.div
        className="absolute top-2 left-0 flex items-center gap-4 px-4 py-2 text-white z-10"
        animate={{
          x: scrolled ? 16 : 0,
          y: scrolled ? 8 : 0,
          borderRadius: scrolled ? 999 : 0,
          backgroundColor: scrolled ? "rgba(219,67,147,0.9)" : "rgba(0,0,0,0)",
          boxShadow: scrolled
            ? "0 4px 20px rgba(0,0,0,0.15)"
            : "0 0 0 rgba(0,0,0,0)",
        }}
        style={{ backdropFilter: scrolled ? "blur(8px)" : "none" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <Search size={20} />
        <UserRound size={20} />
        <Handbag size={20} />
      </motion.div>

      {/* right panel: menu */}
      <motion.div
        className="absolute top-2 right-0 z-10"
        animate={{
          x: scrolled ? -16 : 0,
          y: scrolled ? 8 : 0,
          // borderRadius: scrolled ? 999 : 0,
          // backgroundColor: scrolled ? "rgba(219,67,147,0.9)" : "rgba(0,0,0,0)",
          boxShadow: scrolled
            ? "0 4px 20px rgba(0,0,0,0.15)"
            : "0 0 0 rgba(0,0,0,0)",
          padding: scrolled ? "8px 16px" : "0px",
        }}
        style={{ backdropFilter: scrolled ? "blur(8px)" : "none" }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
      >
        <Menu />
      </motion.div>
    </header>
  );
}