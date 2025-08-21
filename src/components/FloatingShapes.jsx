import React from 'react';
import { motion } from 'framer-motion';

const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <motion.div
        className="absolute top-1/4 left-[5%] w-32 h-32 bg-gradient-to-r from-blue-400/20 to-teal-400/20 rounded-full blur-xl"
        animate={{
          x: [0, 20, -10, 0],
          y: [0, -30, 10, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute top-1/2 right-[10%] w-24 h-24 bg-gradient-to-r from-purple-400/20 to-blue-500/20 rounded-full blur-xl"
        animate={{
          x: [0, -15, 25, 0],
          y: [0, 20, -15, 0],
          scale: [1, 0.9, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 left-[20%] w-20 h-20 bg-gradient-to-r from-teal-300/20 to-blue-400/20 rounded-full blur-xl"
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -10, 25, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4
        }}
      />

      <motion.div
        className="absolute top-[20%] right-[25%] w-16 h-16 border border-blue-300/50 rotate-45"
        animate={{
          rotate: [45, 225, 45],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
      />
      
      <motion.div
        className="absolute bottom-[30%] right-[15%] w-12 h-12 bg-gradient-to-r from-purple-300/20 to-blue-400/20 rounded-lg"
        animate={{
          rotate: [0, 360],
          x: [0, 15, -15, 0],
          y: [0, -10, 10, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

export default FloatingShapes;