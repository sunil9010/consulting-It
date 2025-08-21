
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Award, Target, Heart, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import FloatingShapes from '@/components/FloatingShapes';

const About = () => {
  const handleLinkedIn = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const timeline = [
    { year: "2018", title: "Company Founded", description: "Started with a vision to transform businesses through technology" },
    { year: "2019", title: "First Major Client", description: "Delivered our first enterprise-level solution" },
    { year: "2020", title: "Team Expansion", description: "Grew to 25+ expert developers and consultants" },
    { year: "2021", title: "International Reach", description: "Expanded services to global markets" },
    { year: "2022", title: "Innovation Award", description: "Recognized for outstanding digital transformation solutions" },
    { year: "2023", title: "50+ Team Members", description: "Reached milestone of 50+ talented professionals" }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "Professional CEO in modern office setting"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      image: "Technology leader in innovative workspace"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Operations",
      image: "Operations executive in corporate environment"
    },
    {
      name: "David Kim",
      role: "Lead Developer",
      image: "Senior software developer at workstation"
    }
  ];

  const values = [
    {
      icon: Target,
      title: "Innovation",
      description: "We push boundaries and embrace cutting-edge technologies to deliver exceptional solutions."
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We believe in the power of teamwork and building strong partnerships with our clients."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We strive for perfection in every project and maintain the highest quality standards."
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in all our interactions."
    }
  ];

  return (
    <>
      <Helmet>
        <title>About TechFlow - Our Story, Team & Values</title>
        <meta name="description" content="Learn about TechFlow's journey, meet our expert team, and discover the values that drive our innovative IT solutions and staffing services." />
        <meta property="og:title" content="About TechFlow - Our Story, Team & Values" />
        <meta property="og:description" content="Learn about TechFlow's journey, meet our expert team, and discover the values that drive our innovative IT solutions and staffing services." />
      </Helmet>

      <div className="relative pt-20">
        <FloatingShapes />
        
        {/* Hero Section */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  <span className="gradient-text">About</span> TechFlow
                </h1>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  We're a passionate team of technology experts dedicated to transforming businesses through innovative IT solutions and world-class talent acquisition.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-300">Founded in 2018 with a vision for digital transformation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-300">500+ successful projects delivered worldwide</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    <span className="text-gray-300">50+ expert professionals on our team</span>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="glass-effect p-8 rounded-2xl">
                  <img  
                    className="w-full h-96 object-cover rounded-xl"
                    alt="TechFlow team in modern office"
                   src="https://images.unsplash.com/photo-1681184025442-1517cb9319c1" />
                </div>
                <motion.div
                  className="absolute -bottom-6 -left-6 glass-effect p-6 rounded-xl floating-animation"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-3xl font-bold gradient-text">98%</div>
                  <div className="text-sm text-gray-300">Client Satisfaction</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Company Timeline */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our <span className="gradient-text">Journey</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                From a small startup to a leading IT solutions provider
              </p>
            </motion.div>
            
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="glass-effect p-6 rounded-xl hover:scale-105 transition-transform duration-300">
                        <div className="text-2xl font-bold gradient-text mb-2">{item.year}</div>
                        <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-300">{item.description}</p>
                      </div>
                    </div>
                    
                    <div className="relative z-10">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-4 border-gray-900 shadow-lg"></div>
                    </div>
                    
                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Meet Our <span className="gradient-text">Team</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                The brilliant minds behind TechFlow's success
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                >
                  <div className="glass-effect p-6 rounded-xl text-center hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300">
                    <div className="relative mb-6">
                      <img  
                        className="w-32 h-32 rounded-full mx-auto object-cover group-hover:scale-110 transition-transform duration-300"
                        alt={member.name}
                       src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                      <motion.div
                        className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Button
                          onClick={handleLinkedIn}
                          size="icon"
                          variant="ghost"
                          className="text-white hover:text-blue-400"
                        >
                          <Linkedin className="w-6 h-6" />
                        </Button>
                      </motion.div>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
                      {member.role}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Our <span className="gradient-text">Values</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -10, scale: 1.02 }}
                    className="group"
                  >
                    <div className="glass-effect p-8 rounded-xl h-full text-center hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300">
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-4 group-hover:text-blue-400 transition-colors">
                        {value.title}
                      </h3>
                      <p className="text-gray-300 group-hover:text-gray-200 transition-colors">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
