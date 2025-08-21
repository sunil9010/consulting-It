
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Briefcase, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const openRoles = [
    { title: "Senior Full-Stack Developer", location: "Remote" },
    { title: "DevOps Engineer", location: "San Francisco" },
    { title: "UI/UX Designer", location: "New York" },
];

const CareersPeek = () => {
    const { toast } = useToast();
    const handleApply = () => toast({ title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀" });

    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                    >
                        <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Join Our Team</h2>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Be part of a passionate team that's building the future of technology. We're always looking for talented individuals.
                        </p>
                        <div className="mt-8 space-y-4">
                            {openRoles.map((role, index) => (
                                <div key={index} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg">
                                    <div>
                                        <p className="font-semibold text-foreground">{role.title}</p>
                                        <div className="flex items-center text-sm text-muted-foreground mt-1">
                                            <MapPin className="w-4 h-4 mr-1" /> {role.location}
                                        </div>
                                    </div>
                                    <Button onClick={handleApply} variant="ghost" size="sm" className="hidden sm:inline-flex">Quick Apply</Button>
                                </div>
                            ))}
                        </div>
                        <Link to="/careers" className="mt-8 inline-block">
                             <Button size="lg" className="group">
                                Explore All Careers <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="relative h-96"
                    >
                         <img  class="absolute top-0 left-0 w-2/3 h-2/3 object-cover rounded-2xl shadow-xl" alt="Team members collaborating around a whiteboard" src="https://images.unsplash.com/photo-1690191886622-fd8d6cda73bd" />
                         <img  class="absolute bottom-0 right-0 w-3/5 h-3/5 object-cover rounded-2xl shadow-xl border-4 border-background" alt="A relaxed team meeting on beanbags" src="https://images.unsplash.com/photo-1589228240526-b0479f580eab" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CareersPeek;
