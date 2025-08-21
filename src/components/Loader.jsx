import React from 'react';
import { motion } from 'framer-motion';
import { Code } from 'lucide-react';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 2,
          ease: "easeInOut",
          repeat: Infinity,
        }}
        className="w-24 h-24 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-2xl"
      >
        <Code className="w-12 h-12" />
      </motion.div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="mt-6 text-lg font-medium text-foreground"
      >
        Initializing TechFlow...
      </motion.p>
    </div>
  );
};

export default Loader;