
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
    { title: "The Future of AI in Software Development", image: "Futuristic AI interface with code and data visualizations", category: "AI & ML" },
    { title: "Microservices Architecture: Best Practices", image: "Complex diagram of a microservices network on a digital screen", category: "Architecture" },
    { title: "Cybersecurity Trends for 2024", image: "Digital shield protecting a network of data points from threats", category: "Security" },
];

const BlogCard = ({ post }) => (
    <Link to="/blog">
        <motion.div 
            className="rounded-2xl overflow-hidden shadow-lg group h-full flex flex-col"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
        >
            <div className="relative h-48">
                <img  class="absolute inset-0 w-full h-full object-cover" alt={post.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
            </div>
            <div className="p-6 bg-background flex-grow">
                <p className="text-sm font-semibold text-primary mb-2">{post.category}</p>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{post.title}</h3>
            </div>
        </motion.div>
    </Link>
);

const BlogPreview = () => {
    return (
        <section className="py-16 sm:py-24 bg-secondary/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">Insights & News</h2>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                        Stay informed with our latest articles, industry trends, and company updates.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <BlogCard key={index} post={post} />
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link to="/blog">
                        <Button size="lg" variant="outline" className="group">
                            Read Our Blog <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default BlogPreview;
