import React from 'react';
import { motion } from 'framer-motion';

const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#F8F9FA]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 10% 20%, hsla(210, 100%, 95%, 0.7), transparent 40%), radial-gradient(circle at 90% 80%, hsla(221, 83%, 90%, 0.7), transparent 40%)',
        }}
      />
      
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full"
        style={{
          background: 'linear-gradient(135deg, hsla(175, 70%, 80%, 0.3), hsla(221, 83%, 85%, 0.3))',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -50, 0],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="absolute bottom-[-20%] right-[-15%] w-[50vw] h-[50vw] rounded-full"
        style={{
          background: 'linear-gradient(135deg, hsla(260, 80%, 90%, 0.2), hsla(221, 83%, 90%, 0.4))',
        }}
        animate={{
          x: [0, -60, 0],
          y: [0, 40, 0],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 5,
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="rgba(226,232,240,0.5)"><path d="M0 .5H31.5V32"/></svg>\')',
          maskImage: 'linear-gradient(to bottom, white 10%, transparent 90%)',
        }}
      ></div>
    </div>
  );
};

export default Background;