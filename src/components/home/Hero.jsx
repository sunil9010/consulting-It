import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import FloatingShapes from '@/components/FloatingShapes';

const Hero = () => {
    const { toast } = useToast();

    const handleCTA = () => {
        toast({
            title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    return (
        <section className="relative min-h-[100vh] md:min-h-screen flex items-center justify-center overflow-hidden">
            <FloatingShapes />
            
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-foreground">
                        Future-Proof Your Team.
                        <br />
                        <span className="gradient-text">Today.</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground"
                >
                    We deliver elite IT talent and cutting-edge consulting to propel your business forward. Your vision, amplified by our expertise.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                    className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4"
                >
                    <Link to="/courses">
                        <Button size="lg" className="group bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transform hover:scale-105 transition-transform duration-300">
                            Explore Courses <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </Link>
                    <Button onClick={handleCTA} size="lg" variant="outline" className="group bg-card/50 backdrop-blur-sm hover:bg-accent hover:text-accent-foreground shadow-lg transform hover:scale-105 transition-transform duration-300">
                        Watch Demo <PlayCircle className="ml-2 h-5 w-5" />
                    </Button>
                </motion.div>
                 {/* <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                    className="mt-8"
                 >
                     <img  class="w-full max-w-5xl mx-auto rounded-2xl shadow-2xl" alt="A dashboard of the TechFlow platform showing user analytics and project progress" src="https://images.unsplash.com/photo-1516383274235-5f42d6c6426d" />
                 </motion.div> */}
            </div>
        </section>
    );
};

export default Hero;