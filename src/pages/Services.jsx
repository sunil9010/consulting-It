
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Cloud, Shield, Smartphone, Database, Zap, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import FloatingShapes from '@/components/FloatingShapes';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const handleCTA = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored applications built to your exact specifications",
      details: "We create bespoke software solutions that perfectly align with your business processes and goals. Our team uses cutting-edge technologies and agile methodologies to deliver scalable, maintainable applications.",
      features: ["Full-stack development", "API integration", "Legacy system modernization", "Performance optimization"],
      technologies: ["React", "Node.js", "Python", "Java", "C#", ".NET"]
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services",
      details: "Transform your IT infrastructure with our comprehensive cloud solutions. We help you migrate to the cloud, optimize costs, and ensure maximum uptime and security.",
      features: ["Cloud migration", "Infrastructure as Code", "Auto-scaling", "Cost optimization"],
      technologies: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"]
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Comprehensive security solutions to protect your assets",
      details: "Safeguard your digital assets with our enterprise-grade cybersecurity solutions. We provide end-to-end security assessments, implementation, and ongoing monitoring.",
      features: ["Security audits", "Penetration testing", "Compliance management", "24/7 monitoring"],
      technologies: ["SIEM", "Firewall", "VPN", "Multi-factor Auth", "Encryption", "Zero Trust"]
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications",
      details: "Create engaging mobile experiences that delight your users. We develop high-performance mobile apps for iOS and Android platforms using the latest technologies.",
      features: ["Native iOS/Android", "Cross-platform", "UI/UX design", "App store optimization"],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Xamarin", "Ionic"]
    },
    {
      icon: Database,
      title: "Data Analytics",
      description: "Turn your data into actionable business insights",
      details: "Unlock the power of your data with our advanced analytics solutions. We help you collect, process, and analyze data to make informed business decisions.",
      features: ["Data warehousing", "Business intelligence", "Machine learning", "Real-time analytics"],
      technologies: ["Python", "R", "SQL", "Tableau", "Power BI", "Apache Spark"]
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description: "Modernize your business processes and technology",
      details: "Accelerate your digital transformation journey with our comprehensive consulting and implementation services. We help you adopt new technologies and optimize operations.",
      features: ["Process automation", "Legacy modernization", "Change management", "Training & support"],
      technologies: ["RPA", "AI/ML", "IoT", "Blockchain", "Microservices", "DevOps"]
    }
  ];

  return (
    <>
      <Helmet>
        <title>IT Consultancy Services - TechFlow Solutions</title>
        <meta name="description" content="Comprehensive IT consultancy services including custom development, cloud solutions, cybersecurity, mobile apps, data analytics, and digital transformation." />
        <meta property="og:title" content="IT Consultancy Services - TechFlow Solutions" />
        <meta property="og:description" content="Comprehensive IT consultancy services including custom development, cloud solutions, cybersecurity, mobile apps, data analytics, and digital transformation." />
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
                <span className="gradient-text">IT Consultancy</span> Services
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Comprehensive technology solutions designed to accelerate your business growth and digital transformation
              </p>
              <Button
                onClick={handleCTA}
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
              >
                Get Free Consultation
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedService(service)}
                  >
                    <div className="glass-effect p-8 rounded-xl h-full hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="relative z-10">
                        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        
                        <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors">
                          {service.title}
                        </h3>
                        
                        <p className="text-gray-300 group-hover:text-gray-200 transition-colors mb-6">
                          {service.description}
                        </p>
                        
                        <div className="flex items-center text-blue-400 group-hover:text-blue-300 transition-colors">
                          <span className="text-sm font-medium">Learn More</span>
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Service Modal */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedService(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass-effect max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-2xl p-8"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <selectedService.icon className="w-8 h-8 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-white">{selectedService.title}</h2>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedService(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>
                
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  {selectedService.details}
                </p>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Key Features</h3>
                    <ul className="space-y-2">
                      {selectedService.features.map((feature, index) => (
                        <li key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-gray-300">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedService.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full text-sm text-gray-300 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={handleCTA}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white flex-1"
                  >
                    Get Quote
                  </Button>
                  <Button
                    onClick={handleCTA}
                    variant="outline"
                    className="border-white/30 text-white hover:bg-white/10 flex-1"
                  >
                    Schedule Call
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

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
                Ready to <span className="gradient-text">Transform</span> Your Business?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's discuss how our IT consultancy services can help you achieve your goals
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleCTA}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
                >
                  Start Your Project
                </Button>
                <Button
                  onClick={handleCTA}
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
                >
                  Download Brochure
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Services;
