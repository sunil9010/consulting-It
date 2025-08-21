
import React, { useState } from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';

const StatCard = ({ end, label }) => {
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center p-6 glass-effect rounded-xl"
        >
            <div className="text-4xl md:text-5xl font-bold gradient-text">
                {isInView && <CountUp end={end} duration={2.5} separator="," suffix={label.includes('Rate') ? '%' : '+'} />}
                {!isInView && 0}
            </div>
            <p className="mt-2 text-muted-foreground">{label}</p>
        </motion.div>
    );
};

const Stats = () => {
    const statsData = [
        { end: 500, label: "IT Experts Placed" },
        { end: 100, label: "Clients Served" },
        { end: 98, label: "Success Rate" },
        { end: 15, label: "Industries Covered" },
    ];

    return (
        <section className="py-16 sm:py-24 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                    {statsData.map((stat, index) => (
                        <StatCard key={index} end={stat.end} label={stat.label} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
