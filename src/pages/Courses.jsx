import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { BookOpen, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { courses } from '@/data/courseData';
import CourseCard from '@/components/courses/CourseCard';

const Courses = () => {
    return (
        <>
            <Helmet>
                <title>Our Courses - Upskill with TechFlow</title>
                <meta name="description" content="Explore a wide range of tech courses at TechFlow. From web development to data science and cybersecurity, find the right course to boost your career." />
                <meta property="og:title" content="Our Courses - Upskill with TechFlow" />
                <meta property="og:description" content="Explore a wide range of tech courses at TechFlow. From web development to data science and cybersecurity, find the right course to boost your career." />
            </Helmet>

            <div className="bg-background text-foreground">
                {/* Hero Section */}
                <section className="py-20 md:py-32 text-center relative overflow-hidden">
                    <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full filter blur-3xl animate-blob-spin"></div>
                    <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-indigo-500/10 rounded-full filter blur-3xl animate-blob-spin animation-delay-4000"></div>
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                        >
                            <BookOpen className="w-16 h-16 mx-auto mb-4 text-primary" />
                            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
                                Unlock Your Potential with Our <span className="gradient-text">Tech Courses</span>
                            </h1>
                            <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
                                Stay ahead in the fast-paced world of technology with our expert-led courses designed for real-world success.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Search and Filter Section */}
                <section className="py-8 sticky top-20 bg-background/80 backdrop-blur-lg z-40">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="relative flex-grow">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search for courses..."
                                    className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>
                            <select className="px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary">
                                <option>All Categories</option>
                                <option>Web Development</option>
                                <option>Data Science</option>
                                <option>Cloud Computing</option>
                                <option>UI/UX Design</option>
                                <option>Cybersecurity</option>
                            </select>
                            <Button size="lg" className="bg-primary hover:bg-primary/90">Search</Button>
                        </div>
                    </div>
                </section>

                {/* Courses Grid */}
                <main className="py-16 sm:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {courses.map((course, index) => (
                                <CourseCard key={course.id} course={course} index={index} />
                            ))}
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
};

export default Courses;