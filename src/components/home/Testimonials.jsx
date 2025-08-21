import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
    { name: "Sarah L.", role: "CTO, Innovate Inc.", text: "TechFlow's team integrated seamlessly with ours. Their expertise was pivotal in our platform's successful launch.", avatar: "Portrait of a smiling woman with glasses, CTO of a tech company" },
    { name: "Michael B.", role: "Head of Engineering, FinCo", text: "The quality of talent they provided was exceptional. We filled three critical senior roles in under a month.", avatar: "Professional headshot of a man in a suit, Head of Engineering" },
    { name: "Jessica T.", role: "Product Manager, HealthFirst", text: "Their consultancy service gave us the roadmap we desperately needed. Invaluable insights and a clear path forward.", avatar: "Friendly portrait of a product manager with a creative background" },
    { name: "David Chen", role: "Founder, QuantumLeap", text: "As a startup, finding the right partner was crucial. TechFlow exceeded all expectations with their flexible staffing solutions.", avatar: "Confident headshot of a startup founder in a modern office" }
];

const partnerLogos = [
    { name: "Innovate Inc.", logo: "Clean, modern logo for 'Innovate Inc.'" },
    { name: "FinCo", logo: "Bold, trustworthy logo for 'FinCo'" },
    { name: "HealthFirst", logo: "Caring, professional logo for 'HealthFirst'" },
    { name: "QuantumLeap", logo: "Futuristic, dynamic logo for 'QuantumLeap'" },
    { name: "DataWeave", logo: "Data-driven, analytical logo for 'DataWeave'" },
];

const Testimonials = () => {
    const [index, setIndex] = useState(0);

    const paginate = (newDirection) => {
        setIndex((prevIndex) => (prevIndex + newDirection + testimonials.length) % testimonials.length);
    };
    
    useEffect(() => {
        const interval = setInterval(() => {
            paginate(1);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const variants = {
        enter: (direction) => {
            return {
                x: direction > 0 ? 1000 : -1000,
                opacity: 0,
            };
        },
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction) => {
            return {
                zIndex: 0,
                x: direction < 0 ? 1000 : -1000,
                opacity: 0,
            };
        },
    };

    return (
        <section className="py-16 sm:py-24 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Loved by Industry Leaders</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Don't just take our word for it. Here's what our clients have to say.
                    </p>
                </motion.div>

                <div className="relative h-80 md:h-64 overflow-hidden mb-16">
                    <AnimatePresence initial={false} custom={1}>
                        <motion.div
                            key={index}
                            custom={1}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: { type: 'spring', stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 },
                            }}
                            className="absolute w-full h-full flex justify-center"
                        >
                            <div className="bg-background p-8 rounded-2xl shadow-lg max-w-3xl w-full">
                                <div className="flex items-center mb-4">
                                    <img  class="w-12 h-12 rounded-full object-cover mr-4" alt={testimonials[index].name} src="https://images.unsplash.com/photo-1649399045831-40bfde3ef21d" />
                                    <div>
                                        <p className="font-bold text-foreground">{testimonials[index].name}</p>
                                        <p className="text-sm text-muted-foreground">{testimonials[index].role}</p>
                                    </div>
                                </div>
                                <div className="flex mb-4">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                                </div>
                                <p className="text-muted-foreground italic text-lg">"{testimonials[index].text}"</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                    <Button variant="outline" size="icon" onClick={() => paginate(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 z-10 rounded-full">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => paginate(1)} className="absolute right-0 top-1/2 -translate-y-1/2 z-10 rounded-full">
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </div>

                <div className="text-center">
                    <p className="text-lg font-semibold text-muted-foreground mb-6">Trusted by world-class companies</p>
                    <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
                        {partnerLogos.map((partner, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: idx * 0.1 }}
                            >
                                <img  class="h-8 md:h-10 filter grayscale hover:grayscale-0 transition-all duration-300" alt={partner.name} src="https://images.unsplash.com/photo-1485531865381-286666aa80a9" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;