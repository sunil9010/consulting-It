
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Map, Code, Users, ClipboardCheck, UserCheck, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

const consultancyProcess = [
    { icon: Search, title: "Discovery", description: "Understanding your goals and technical landscape." },
    { icon: Map, title: "Roadmap", description: "Crafting a strategic plan for success." },
    { icon: Code, title: "Execution", description: "Building and deploying your solution." },
    { icon: Rocket, title: "Support", description: "Providing ongoing maintenance and optimization." },
];

const staffingProcess = [
    { icon: ClipboardCheck, title: "Requirement", description: "Defining the ideal candidate profile." },
    { icon: Users, title: "Shortlist", description: "Sourcing and vetting top-tier talent." },
    { icon: UserCheck, title: "Interview", description: "Coordinating technical and cultural interviews." },
    { icon: Rocket, title: "Onboard", description: "Ensuring a seamless integration into your team." },
];

const ProcessTimeline = () => {
    const [activeTab, setActiveTab] = useState('consultancy');

    const steps = activeTab === 'consultancy' ? consultancyProcess : staffingProcess;

    return (
        <section className="py-16 sm:py-24 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Our Process</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        A transparent and structured approach to delivering results.
                    </p>
                </motion.div>

                <div className="flex justify-center mb-8">
                    <div className="p-1 bg-background rounded-lg flex space-x-1">
                        <Button onClick={() => setActiveTab('consultancy')} variant={activeTab === 'consultancy' ? 'default' : 'ghost'} className="w-36">Consultancy</Button>
                        <Button onClick={() => setActiveTab('staffing')} variant={activeTab === 'staffing' ? 'default' : 'ghost'} className="w-36">Staffing</Button>
                    </div>
                </div>

                <div className="relative">
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-border/70 -translate-y-1/2"></div>
                    <div className="grid md:grid-cols-4 gap-8">
                        <AnimatePresence mode="wait">
                            {steps.map((step, index) => {
                                const Icon = step.icon;
                                return (
                                    <motion.div
                                        key={activeTab + index}
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -50 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="text-center relative"
                                    >
                                        <div className="relative inline-block">
                                            <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center border-4 border-primary/20">
                                                <Icon className="w-10 h-10 text-primary" />
                                            </div>
                                            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                                                {index + 1}
                                            </div>
                                        </div>
                                        <h3 className="mt-4 text-xl font-semibold text-foreground">{step.title}</h3>
                                        <p className="mt-2 text-muted-foreground">{step.description}</p>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessTimeline;
