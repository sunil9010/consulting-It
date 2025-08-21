
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Clock, MapPin, Star, ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import FloatingShapes from '@/components/FloatingShapes';

const Staffing = () => {
  const [activeTab, setActiveTab] = useState('contract');

  const handleCTA = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const staffingTypes = {
    contract: {
      title: "Contract Staffing",
      description: "Flexible talent solutions for short-term projects and seasonal demands",
      benefits: [
        "Quick deployment within 48 hours",
        "Flexible contract terms",
        "No long-term commitments",
        "Cost-effective solutions"
      ],
      image: "Contract developers working on laptops in modern coworking space"
    },
    permanent: {
      title: "Permanent Placement",
      description: "Find the perfect full-time talent to join your team permanently",
      benefits: [
        "Comprehensive candidate screening",
        "Cultural fit assessment",
        "90-day replacement guarantee",
        "Ongoing support and follow-up"
      ],
      image: "Professional team meeting in corporate boardroom"
    },
    remote: {
      title: "Remote Teams",
      description: "Access global talent pool with our remote staffing solutions",
      benefits: [
        "Access to worldwide talent",
        "Reduced operational costs",
        "24/7 productivity cycles",
        "Scalable team structures"
      ],
      image: "Remote team collaboration on video call with multiple screens"
    },
    managed: {
      title: "Managed Services",
      description: "Complete project management with dedicated teams",
      benefits: [
        "End-to-end project delivery",
        "Dedicated project managers",
        "Quality assurance included",
        "Transparent reporting"
      ],
      image: "Project manager leading agile development team"
    }
  };

  const candidates = [
    {
      name: "Alex Chen",
      role: "Senior Full-Stack Developer",
      experience: "8+ years",
      skills: ["React", "Node.js", "AWS", "Python"],
      rating: 4.9,
      image: "Senior software developer at modern workstation"
    },
    {
      name: "Sarah Williams",
      role: "DevOps Engineer",
      experience: "6+ years",
      skills: ["Kubernetes", "Docker", "CI/CD", "Terraform"],
      rating: 4.8,
      image: "DevOps engineer working with cloud infrastructure"
    },
    {
      name: "Michael Rodriguez",
      role: "UI/UX Designer",
      experience: "5+ years",
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
      rating: 4.9,
      image: "UX designer creating wireframes and prototypes"
    },
    {
      name: "Emily Johnson",
      role: "Data Scientist",
      experience: "7+ years",
      skills: ["Python", "Machine Learning", "TensorFlow", "SQL"],
      rating: 4.7,
      image: "Data scientist analyzing complex datasets on multiple monitors"
    }
  ];

  return (
    <>
      <Helmet>
        <title>IT Staffing Solutions - TechFlow Talent Services</title>
        <meta name="description" content="Find top IT talent with TechFlow's comprehensive staffing solutions. Contract, permanent, remote teams, and managed services available." />
        <meta property="og:title" content="IT Staffing Solutions - TechFlow Talent Services" />
        <meta property="og:description" content="Find top IT talent with TechFlow's comprehensive staffing solutions. Contract, permanent, remote teams, and managed services available." />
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
                  <span className="gradient-text">Staffing</span> Solutions
                </h1>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  Connect with top-tier IT professionals who can drive your projects forward. From contract specialists to permanent team members.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    onClick={handleCTA}
                    size="lg"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
                  >
                    Find Talent Now
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <Button
                    onClick={handleCTA}
                    variant="outline"
                    size="lg"
                    className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
                  >
                    Join Our Network
                  </Button>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="grid grid-cols-2 gap-4">
                  {candidates.slice(0, 4).map((candidate, index) => (
                    <motion.div
                      key={index}
                      className="glass-effect p-4 rounded-xl floating-animation"
                      style={{ animationDelay: `${index * 0.5}s` }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <img  
                        className="w-16 h-16 rounded-full mx-auto mb-3 object-cover"
                        alt={candidate.name}
                       src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                      <h3 className="text-sm font-semibold text-white text-center mb-1">
                        {candidate.name}
                      </h3>
                      <p className="text-xs text-gray-300 text-center mb-2">
                        {candidate.role}
                      </p>
                      <div className="flex items-center justify-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-300">{candidate.rating}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Staffing Types Tabs */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="gradient-text">Staffing</span> Options
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Choose the staffing solution that best fits your needs
              </p>
            </motion.div>
            
            {/* Tab Navigation */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {Object.entries(staffingTypes).map(([key, type]) => (
                <Button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  variant={activeTab === key ? "default" : "outline"}
                  className={`px-6 py-3 ${
                    activeTab === key
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                      : "border-white/30 text-white hover:bg-white/10"
                  }`}
                >
                  {type.title}
                </Button>
              ))}
            </div>
            
            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  {staffingTypes[activeTab].title}
                </h3>
                <p className="text-lg text-gray-300 mb-8">
                  {staffingTypes[activeTab].description}
                </p>
                
                <div className="space-y-4 mb-8">
                  {staffingTypes[activeTab].benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300">{benefit}</span>
                    </motion.div>
                  ))}
                </div>
                
                <Button
                  onClick={handleCTA}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
              
              <div className="glass-effect p-8 rounded-2xl">
                <img  
                  className="w-full h-80 object-cover rounded-xl"
                  alt={staffingTypes[activeTab].title}
                 src="https://images.unsplash.com/photo-1682531023575-ec60900822e5" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Candidates */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Featured <span className="gradient-text">Talent</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Meet some of our top-rated professionals ready to join your team
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {candidates.map((candidate, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group cursor-pointer"
                >
                  <div className="glass-effect p-6 rounded-xl text-center hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300">
                    <img  
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover group-hover:scale-110 transition-transform duration-300"
                      alt={candidate.name}
                     src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
                    
                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {candidate.name}
                    </h3>
                    
                    <p className="text-gray-300 mb-2">{candidate.role}</p>
                    
                    <div className="flex items-center justify-center space-x-2 mb-4">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-400">{candidate.experience}</span>
                    </div>
                    
                    <div className="flex items-center justify-center space-x-1 mb-4">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-300">{candidate.rating}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 justify-center mb-4">
                      {candidate.skills.slice(0, 3).map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full text-xs text-gray-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <Button
                      onClick={handleCTA}
                      size="sm"
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      View Profile
                    </Button>
                  </div>
                </motion.div>
              ))}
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
                Ready to <span className="gradient-text">Scale</span> Your Team?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let us help you find the perfect talent to drive your projects forward
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleCTA}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
                >
                  Hire Talent
                </Button>
                <Button
                  onClick={handleCTA}
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
                >
                  Join Our Network
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Staffing;
