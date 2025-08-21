
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Building, HeartPulse, ShoppingCart, Rocket, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const industries = [
    { name: "Finance", icon: Banknote, description: "Secure and scalable financial technology solutions." },
    { name: "Healthcare", icon: HeartPulse, description: "HIPAA-compliant software and data management." },
    { name: "Retail", icon: ShoppingCart, description: "E-commerce platforms and customer experience tech." },
    { name: "Startups", icon: Rocket, description: "Accelerating growth with agile development teams." },
    { name: "Manufacturing", icon: Building, description: "IoT and automation for smarter production lines." },
];

const IndustryCard = ({ industry }) => {
    const Icon = industry.icon;
    return (
        <div className="relative w-64 h-80 flex-shrink-0 rounded-2xl overflow-hidden shadow-lg group">
             <img  class="absolute inset-0 w-full h-full object-cover" alt={`Abstract image representing the ${industry.name} industry`} src="https://images.unsplash.com/photo-1688362806592-68f09d35af1f" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-6 text-white transform translate-y-1/2 group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                <Icon className="w-10 h-10 mb-2" />
                <h3 className="text-2xl font-bold">{industry.name}</h3>
                <p className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{industry.description}</p>
            </div>
        </div>
    );
};

const IndustriesCarousel = () => {
    const scrollRef = useRef(null);

    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Industries We Serve</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Delivering specialized expertise for unique industry challenges.
                    </p>
                </motion.div>
            </div>

            <div ref={scrollRef} className="relative w-full overflow-x-auto pb-8 horizontal-scroll-container">
                <div className="flex gap-8 px-4 sm:px-6 lg:px-8">
                    {industries.map((industry, index) => (
                        <IndustryCard key={index} industry={industry} />
                    ))}
                </div>
            </div>
            
            <div className="mt-12 text-center">
                 <Link to="/industries">
                    <Button size="lg" variant="outline" className="group">
                        Explore All Industries <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>
            </div>
        </section>
    );
};

export default IndustriesCarousel;
