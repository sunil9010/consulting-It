
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Code, Users, ArrowRight } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, description, link, delay }) => {
    const { toast } = useToast();
    
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay }}
            className="group relative flex flex-col bg-background p-8 rounded-2xl shadow-lg overflow-hidden h-full"
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-primary/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            <div className="flex-grow">
                <div className="flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-xl mb-6">
                    <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4">{title}</h3>
                <p className="text-muted-foreground">{description}</p>
            </div>
            <div className="mt-8">
                <Link to={link}>
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                        Learn More <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                </Link>
            </div>
        </motion.div>
    );
};

const ServicesOverview = () => {
    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Our Core Services</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        We provide a spectrum of services to meet your technology and talent needs.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    <ServiceCard
                        icon={Code}
                        title="IT Consultancy"
                        description="Strategic guidance and hands-on expertise to navigate your digital transformation."
                        link="/services"
                        delay={0.2}
                    />
                    <ServiceCard
                        icon={Users}
                        title="Staffing Solutions"
                        description="Connecting you with top-tier, vetted IT professionals to augment your team."
                        link="/staffing"
                        delay={0.4}
                    />
                </div>
            </div>
        </section>
    );
};

export default ServicesOverview;
