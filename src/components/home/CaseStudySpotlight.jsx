
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const caseStudies = [
    { title: "E-commerce Platform Overhaul", image: "Modern e-commerce dashboard showing sales analytics and user engagement", result: "150% boost in conversion", challenge: "Legacy system couldn't handle traffic" },
    { title: "Healthcare Data Analytics", image: "Futuristic medical dashboard with patient data visualization and AI diagnostics", result: "40% improved patient outcomes", challenge: "Need for a HIPAA-compliant platform" },
    { title: "Fintech Trading System", image: "High-frequency trading interface with real-time stock charts and market data", result: "Sub-millisecond trade execution", challenge: "Required ultra-low latency system" }
];

const CaseStudyCard = ({ study }) => (
    <motion.div 
        className="relative rounded-2xl overflow-hidden shadow-lg group h-96"
        whileHover={{ scale: 1.03 }}
        transition={{ duration: 0.3 }}
    >
        <img  class="absolute inset-0 w-full h-full object-cover" alt={study.title} src="https://images.unsplash.com/photo-1601429675201-f66be94607bb" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 text-white w-full">
            <h3 className="text-2xl font-bold">{study.title}</h3>
            <div className="mt-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-400">
                <p className="text-sm font-semibold text-primary-foreground/80 mb-2">Challenge: {study.challenge}</p>
                <div className="flex items-center text-lg font-bold text-primary">
                    <TrendingUp className="w-6 h-6 mr-2" /> {study.result}
                </div>
            </div>
        </div>
    </motion.div>
);

const CaseStudySpotlight = () => {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Project Spotlights</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        See how our tailored solutions have driven success for our clients.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {caseStudies.map((study, index) => (
                        <CaseStudyCard key={index} study={study} />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link to="/case-studies">
                        <Button size="lg" className="group">
                            View All Case Studies <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default CaseStudySpotlight;
