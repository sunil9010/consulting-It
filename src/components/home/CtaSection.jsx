
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Users, MessageCircle } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const CtaSection = () => {
    const { toast } = useToast();
    const handleCTA = () => toast({ title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀" });

    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="relative rounded-2xl p-12 overflow-hidden bg-primary text-primary-foreground">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-indigo-600 opacity-90"></div>
                     <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
                     <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full"></div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="relative z-10 text-center"
                    >
                        <h2 className="text-3xl md:text-5xl font-extrabold">Looking for IT Talent or Consultancy?</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-primary-foreground/80">
                            Let's build something amazing together. Reach out to our experts today.
                        </p>
                        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
                            <Button onClick={handleCTA} size="lg" className="bg-white text-primary hover:bg-white/90 shadow-lg transform hover:scale-105 transition-transform duration-300">
                                Hire Now <Users className="ml-2 h-5 w-5" />
                            </Button>
                            <Button onClick={handleCTA} size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/20 hover:text-white shadow-lg transform hover:scale-105 transition-transform duration-300">
                                Schedule a Call <MessageCircle className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CtaSection;
