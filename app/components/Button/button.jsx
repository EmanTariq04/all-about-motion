import { motion } from 'framer-motion';
import styles from './style.module.scss';
import { TextAlignJustify, X } from 'lucide-react';

export default function Button({isActive, toggleMenu}) {
  return (
    <div className={styles.button}>
        <motion.div 
            className={styles.slider}
            animate={{top: isActive ? "-100%" : "0%"}}
            transition={{ duration: 0.5, type: "tween", ease: [0.76, 0, 0.24, 1]}}
        >
            <div 
                className={styles.el}
                onClick={() => {toggleMenu()}}
            >
                <PerspectiveText content={<TextAlignJustify size={20} />} />
            </div>
            <div 
                className={styles.el}
                onClick={() => {toggleMenu()}}
            >
                <PerspectiveText content={<X size={20} />} />
            </div>
        </motion.div>
    </div>
  )
}

function PerspectiveText({content}) {
    return (    
        <div className={styles.perspectiveText}>
            <p>{content}</p>
            <p>{content}</p>
        </div>
    )
}