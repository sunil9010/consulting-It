
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, Twitter, Linkedin, Github, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const Footer = () => {
    const { toast } = useToast();

    const handleSocialClick = () => {
        toast({
          title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
      };
      
    const sections = {
        'Company': [
            { name: 'About Us', path: '/about' },
            { name: 'Careers', path: '/careers' },
            { name: 'Blog', path: '/blog' },
            { name: 'Contact Us', path: '/contact' },
        ],
        'Services': [
            { name: 'IT Consultancy', path: '/services' },
            { name: 'Staffing Solutions', path: '/staffing' },
            { name: 'Case Studies', path: '/case-studies' },
        ],
        'Industries': [
            { name: 'Finance', path: '/industries' },
            { name: 'Healthcare', path: '/industries' },
            { name: 'Retail', path: '/industries' },
            { name: 'Startups', path: '/industries' },
        ],
    };

    const socialLinks = [
        { icon: Twitter, name: 'Twitter' },
        { icon: Linkedin, name: 'LinkedIn' },
        { icon: Github, name: 'GitHub' },
    ];

    return (
        <footer className="bg-secondary/30 text-secondary-foreground py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand & Newsletter */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center space-x-2">
                            <motion.div
                              whileHover={{ scale: 1.1, rotate: 5 }}
                              className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center"
                            >
                                <Code className="w-6 h-6" />
                            </motion.div>
                            <p className="text-xl font-bold text-foreground">TechFlow</p>
                        </Link>
                        <p className="text-muted-foreground">Empowering businesses with smart technology and world-class talent.</p>
                        
                        <div>
                            <p className="font-semibold text-foreground mb-3">Stay Updated</p>
                            <div className="flex items-center">
                                <input 
                                    type="email" 
                                    placeholder="Your email" 
                                    className="w-full px-4 py-2 bg-background border border-border rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                <Button onClick={handleSocialClick} size="icon" className="rounded-l-none bg-primary hover:bg-primary/90">
                                    <Send className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    {Object.entries(sections).map(([title, links]) => (
                        <div key={title}>
                            <p className="text-lg font-semibold text-foreground mb-4">{title}</p>
                            <ul className="space-y-3">
                                {links.map(link => (
                                    <li key={link.name}>
                                        <Link to={link.path} className="text-muted-foreground hover:text-primary transition-colors">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} TechFlow. All rights reserved.</p>
                    <div className="flex items-center space-x-4 mt-4 sm:mt-0">
                        {socialLinks.map(social => {
                            const Icon = social.icon;
                            return (
                                <motion.button
                                    key={social.name}
                                    onClick={handleSocialClick}
                                    whileHover={{ y: -2, scale: 1.1 }}
                                    className="text-muted-foreground hover:text-primary transition-colors"
                                >
                                    <Icon className="w-5 h-5" />
                                </motion.button>
                            )
                        })}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
