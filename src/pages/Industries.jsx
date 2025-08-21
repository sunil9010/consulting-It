
import React, { useRef } from 'react';
import { Helmet } from 'react-helmet';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Building, Heart, ShoppingCart, GraduationCap, Car, Plane, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import FloatingShapes from '@/components/FloatingShapes';

const Industries = () => {
  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: containerRef });

  const handleCTA = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const industries = [
    {
      icon: Heart,
      title: "Healthcare",
      description: "Digital transformation for healthcare providers and medical institutions",
      image: "Modern hospital with advanced medical technology and digital systems",
      solutions: ["Electronic Health Records", "Telemedicine Platforms", "Medical IoT", "HIPAA Compliance"],
      stats: { projects: "50+", satisfaction: "99%" }
    },
    {
      icon: Building,
      title: "Financial Services",
      description: "Secure and scalable solutions for banks and financial institutions",
      image: "Modern banking headquarters with digital trading floors",
      solutions: ["Digital Banking", "Blockchain Solutions", "Risk Management", "Regulatory Compliance"],
      stats: { projects: "75+", satisfaction: "98%" }
    },
    {
      icon: ShoppingCart,
      title: "E-commerce",
      description: "Comprehensive platforms for online retail and marketplace solutions",
      image: "E-commerce fulfillment center with automated systems",
      solutions: ["Custom Platforms", "Mobile Commerce", "Payment Integration", "Analytics"],
      stats: { projects: "120+", satisfaction: "97%" }
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Learning management systems and educational technology solutions",
      image: "Modern classroom with interactive digital learning technology",
      solutions: ["LMS Platforms", "Virtual Classrooms", "Student Portals", "Assessment Tools"],
      stats: { projects: "40+", satisfaction: "96%" }
    },
    {
      icon: Car,
      title: "Automotive",
      description: "Connected vehicle solutions and automotive technology platforms",
      image: "Smart automotive manufacturing facility with robotic systems",
      solutions: ["Connected Cars", "Fleet Management", "Predictive Maintenance", "IoT Integration"],
      stats: { projects: "30+", satisfaction: "98%" }
    },
    {
      icon: Plane,
      title: "Aerospace",
      description: "Mission-critical systems for aerospace and defense applications",
      image: "Aerospace engineering facility with advanced aircraft design systems",
      solutions: ["Flight Systems", "Simulation Software", "Data Analytics", "Safety Systems"],
      stats: { projects: "25+", satisfaction: "99%" }
    },
    {
      icon: Zap,
      title: "Energy",
      description: "Smart grid solutions and renewable energy management systems",
      image: "Renewable energy control center with solar and wind monitoring",
      solutions: ["Smart Grid", "Energy Management", "Renewable Integration", "Monitoring Systems"],
      stats: { projects: "35+", satisfaction: "97%" }
    },
    {
      icon: Shield,
      title: "Government",
      description: "Secure and compliant solutions for government agencies",
      image: "Government technology center with secure digital infrastructure",
      solutions: ["Citizen Services", "Data Security", "Cloud Migration", "Digital Identity"],
      stats: { projects: "20+", satisfaction: "98%" }
    }
  ];

  return (
    <>
      <Helmet>
        <title>Industries We Serve - TechFlow Sector Expertise</title>
        <meta name="description" content="TechFlow serves diverse industries including healthcare, finance, e-commerce, education, automotive, aerospace, energy, and government sectors." />
        <meta property="og:title" content="Industries We Serve - TechFlow Sector Expertise" />
        <meta property="og:description" content="TechFlow serves diverse industries including healthcare, finance, e-commerce, education, automotive, aerospace, energy, and government sectors." />
      </Helmet>

      <div className="relative pt-20">
        <FloatingShapes />
        
        {/* Hero Section */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="gradient-text">Industries</span> We Serve
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Delivering specialized technology solutions across diverse sectors with deep industry expertise
              </p>
              <Button
                onClick={handleCTA}
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
              >
                Explore Solutions
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Horizontal Scrolling Carousel */}
        <section className="py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">Sector</span> Expertise
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Scroll through our industry specializations
              </p>
            </motion.div>
            
            <div 
              ref={containerRef}
              className="flex space-x-8 overflow-x-auto pb-8 scrollbar-hide"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {industries.map((industry, index) => {
                const Icon = industry.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -10 }}
                    className="group cursor-pointer flex-shrink-0 w-96"
                  >
                    <div className="glass-effect rounded-2xl overflow-hidden h-full hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-500">
                      <div className="relative overflow-hidden">
                        <img  
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                          alt={industry.title}
                         src="https://images.unsplash.com/photo-1698621193747-e8788c620dbc" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4">
                            <div className="grid grid-cols-2 gap-4 text-center">
                              <div>
                                <div className="text-2xl font-bold text-white">{industry.stats.projects}</div>
                                <div className="text-sm text-gray-300">Projects</div>
                              </div>
                              <div>
                                <div className="text-2xl font-bold text-white">{industry.stats.satisfaction}</div>
                                <div className="text-sm text-gray-300">Satisfaction</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-8">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                            {industry.title}
                          </h3>
                        </div>
                        
                        <p className="text-gray-300 mb-6 group-hover:text-gray-200 transition-colors">
                          {industry.description}
                        </p>
                        
                        <div className="space-y-2 mb-6">
                          <h4 className="text-sm font-semibold text-white mb-3">Key Solutions:</h4>
                          {industry.solutions.map((solution, solutionIndex) => (
                            <div key={solutionIndex} className="flex items-center space-x-2">
                              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                              <span className="text-sm text-gray-300">{solution}</span>
                            </div>
                          ))}
                        </div>
                        
                        <Button
                          onClick={handleCTA}
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Industry Grid */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">Quick</span> Overview
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Our comprehensive industry coverage at a glance
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {industries.map((industry, index) => {
                const Icon = industry.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group cursor-pointer"
                  >
                    <div className="glass-effect p-6 rounded-xl text-center hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {industry.title}
                      </h3>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <div className="font-bold text-blue-400">{industry.stats.projects}</div>
                          <div className="text-gray-400">Projects</div>
                        </div>
                        <div>
                          <div className="font-bold text-purple-400">{industry.stats.satisfaction}</div>
                          <div className="text-gray-400">Satisfaction</div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="glass-effect p-12 rounded-2xl text-center bg-gradient-to-r from-blue-500/10 to-purple-600/10"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Don't See Your <span className="gradient-text">Industry</span>?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                We work across many sectors. Let's discuss how we can help your specific industry needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleCTA}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
                >
                  Discuss Your Needs
                </Button>
                <Button
                  onClick={handleCTA}
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
                >
                  View All Solutions
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Industries;
