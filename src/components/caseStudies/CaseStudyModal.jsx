import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, TrendingUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

const CaseStudyModal = ({ selectedCase, setSelectedCase }) => {
  const handleCTA = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  if (!selectedCase) return null;

  return (
    <AnimatePresence>
      {selectedCase && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedCase(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-effect max-w-6xl w-full max-h-[90vh] overflow-y-auto rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img  
                className="w-full h-80 object-cover"
                alt={selectedCase.title}
               src="https://images.unsplash.com/photo-1619106353081-dfdb466cbef9" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedCase(null)}
                className="absolute top-4 right-4 text-white hover:bg-white/20"
              >
                <X className="w-6 h-6" />
              </Button>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 bg-blue-500/80 rounded-full text-sm text-white mb-4 inline-block">
                  {selectedCase.category}
                </span>
                <h2 className="text-4xl font-bold text-white mb-2">{selectedCase.title}</h2>
                <p className="text-xl text-gray-200">{selectedCase.client}</p>
              </div>
            </div>
            
            <div className="p-8">
              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <Calendar className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{selectedCase.duration}</div>
                  <div className="text-gray-400">Duration</div>
                </div>
                <div className="text-center">
                  <Users className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{selectedCase.teamSize}</div>
                  <div className="text-gray-400">Team Size</div>
                </div>
                <div className="text-center">
                  <TrendingUp className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">{selectedCase.results.length}</div>
                  <div className="text-gray-400">Key Results</div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Challenge</h3>
                  <p className="text-gray-300 mb-6">{selectedCase.challenge}</p>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">Solution</h3>
                  <p className="text-gray-300">{selectedCase.solution}</p>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Results</h3>
                  <div className="space-y-3 mb-6">
                    {selectedCase.results.map((result, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <TrendingUp className="w-5 h-5 text-green-400" />
                        <span className="text-gray-300">{result}</span>
                      </div>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4">Technologies</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.technologies.map((tech, index) => (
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
              
              <div className="glass-effect p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-600/10 mb-8">
                <blockquote className="text-lg text-gray-300 italic mb-4">
                  "{selectedCase.testimonial}"
                </blockquote>
                <cite className="text-blue-400 font-semibold">
                  — {selectedCase.clientRole}
                </cite>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleCTA}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white flex-1"
                >
                  Start Similar Project
                </Button>
                <Button
                  onClick={handleCTA}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 flex-1"
                >
                  Download Case Study
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyModal;