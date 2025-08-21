import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Clock, DollarSign, Users, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import FloatingShapes from '@/components/FloatingShapes';
import JobFilters from '@/components/careers/JobFilters';
import JobDetailModal from '@/components/careers/JobDetailModal';
import { jobs as allJobs } from '@/data/jobData';

const Careers = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({
    role: 'all',
    location: 'all',
    experience: 'all'
  });

  const handleApply = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const filteredJobs = allJobs.filter(job => {
    if (filters.role !== 'all' && !job.department.toLowerCase().includes(filters.role)) return false;
    if (filters.location !== 'all' && !job.location.toLowerCase().includes(filters.location)) return false;
    if (filters.experience !== 'all') {
      const expYears = parseInt(job.experience);
      if (filters.experience === 'junior' && expYears > 2) return false;
      if (filters.experience === 'mid' && (expYears < 3 || expYears > 5)) return false;
      if (filters.experience === 'senior' && expYears < 5) return false;
    }
    return true;
  });

  return (
    <>
      <Helmet>
        <title>Careers & Jobs - Join TechFlow Team</title>
        <meta name="description" content="Join TechFlow's innovative team. Explore exciting career opportunities in software development, DevOps, design, data science, and more." />
        <meta property="og:title" content="Careers & Jobs - Join TechFlow Team" />
        <meta property="og:description" content="Join TechFlow's innovative team. Explore exciting career opportunities in software development, DevOps, design, data science, and more." />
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
                <span className="gradient-text">Join</span> Our Team
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Build the future of technology with passionate innovators who are changing the world
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleApply}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
                >
                  View Open Positions
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  onClick={handleApply}
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
                >
                  Learn About Culture
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Job Filters */}
        <JobFilters filters={filters} setFilters={setFilters} />

        {/* Job Listings */}
        <section className="py-10 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-6">
              {filteredJobs.map((job, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedJob(job)}
                >
                  <div className="glass-effect p-8 rounded-xl hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                            {job.title}
                          </h3>
                          <span className="px-3 py-1 bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full text-sm text-blue-400 border border-blue-500/30">
                            {job.department}
                          </span>
                        </div>
                        
                        <p className="text-gray-300 mb-4 group-hover:text-gray-200 transition-colors">
                          {job.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{job.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{job.type}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{job.experience}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <DollarSign className="w-4 h-4" />
                            <span>{job.salary}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-4 lg:mt-0 lg:ml-8">
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApply();
                          }}
                          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          Quick Apply
                        </Button>
                        <div className="text-sm text-gray-400 mt-2 text-right">
                          Posted {job.posted}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Job Detail Modal */}
        <JobDetailModal selectedJob={selectedJob} setSelectedJob={setSelectedJob} />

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
                Don't See the <span className="gradient-text">Perfect Role</span>?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                We're always looking for talented individuals. Send us your resume and let's talk about future opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={handleApply}
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
                >
                  Submit General Application
                </Button>
                <Button
                  onClick={handleApply}
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
                >
                  Learn About Our Culture
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Careers;