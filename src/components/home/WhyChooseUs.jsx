
import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Zap, Award, Users } from 'lucide-react';

const valueProps = [
    { icon: Globe, title: "Global Talent Network", description: "Access a diverse pool of vetted professionals from around the world." },
    { icon: Zap, title: "Fast Hiring Turnaround", description: "Our streamlined process ensures you get the right talent, quickly." },
    { icon: Award, title: "Industry Certified Experts", description: "Work with specialists who are leaders in their respective fields." },
    { icon: Users, title: "End-to-End IT Solutions", description: "From strategy to execution, we cover all your technology needs." }
];

const WhyChooseUs = () => {
    return (
        <section className="py-16 sm:py-24 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Why Partner with TechFlow?</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            We're more than a service provider; we're your dedicated partner in innovation and growth.
                        </p>
                        <div className="mt-8 space-y-6">
                            {valueProps.map((prop, index) => (
                                <div key={index} className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                                        <prop.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-foreground">{prop.title}</h3>
                                        <p className="mt-1 text-muted-foreground">{prop.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="relative h-96"
                    >
                         <img  class="absolute inset-0 w-full h-full object-cover rounded-2xl shadow-2xl" alt="Team of IT professionals collaborating in a modern office" src="https://images.unsplash.com/photo-1519241047957-be31d7379a5d" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
