import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Clock, IndianRupee } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const CourseCard = ({ course, index }) => {
    const { toast } = useToast();

    const handleEnroll = () => {
        toast({
            title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col"
        >
            <div className="relative overflow-hidden">
                <img  
                    className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    alt={course.title}
                   src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 p-4 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <h3 className="text-xl font-bold">{course.title}</h3>
                        <div className="flex items-center text-sm mt-1">
                            <Clock className="w-4 h-4 mr-1" />
                            <span>{course.duration}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:hidden">{course.title}</h3>
                <p className="text-muted-foreground mb-4 flex-grow">{course.description}</p>
                
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center text-2xl font-bold text-primary">
                        <IndianRupee className="w-6 h-6" />
                        <span>{course.price}</span>
                    </div>
                    <div className="text-sm text-muted-foreground group-hover:hidden">
                        <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            <span>{course.duration}</span>
                        </div>
                    </div>
                </div>

                <Button onClick={handleEnroll} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Enroll Now
                </Button>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary rounded-2xl pointer-events-none transition-all duration-300"></div>
        </motion.div>
    );
};

export default CourseCard;