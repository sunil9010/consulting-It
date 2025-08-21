import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import FloatingShapes from '@/components/FloatingShapes';

const Blog = () => {
  const handleCTA = () => {
    toast({
      title: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };

  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI in Software Development",
      excerpt: "Exploring how artificial intelligence is revolutionizing the way we build and deploy software applications.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      readTime: "8 min read",
      category: "AI & Machine Learning",
      image: "AI development workspace with code and neural network visualizations",
      featured: true
    },
    {
      id: 2,
      title: "Microservices Architecture: Best Practices",
      excerpt: "A comprehensive guide to implementing microservices architecture for scalable enterprise applications.",
      author: "Michael Chen",
      date: "March 12, 2024",
      readTime: "12 min read",
      category: "Architecture",
      image: "Microservices diagram with interconnected services and APIs"
    },
    {
      id: 3,
      title: "Cybersecurity Trends for 2024",
      excerpt: "Stay ahead of emerging threats with our analysis of the latest cybersecurity trends and protection strategies.",
      author: "Emily Rodriguez",
      date: "March 10, 2024",
      readTime: "6 min read",
      category: "Security",
      image: "Cybersecurity dashboard with threat monitoring and protection systems"
    },
    {
      id: 4,
      title: "Cloud Migration Strategies That Work",
      excerpt: "Learn proven strategies for successful cloud migration without disrupting your business operations.",
      author: "David Kim",
      date: "March 8, 2024",
      readTime: "10 min read",
      category: "Cloud Computing",
      image: "Cloud infrastructure visualization with data migration flows"
    },
    {
      id: 5,
      title: "Remote Team Management in Tech",
      excerpt: "Best practices for managing distributed development teams and maintaining productivity.",
      author: "Lisa Wang",
      date: "March 5, 2024",
      readTime: "7 min read",
      category: "Management",
      image: "Remote team collaboration with video calls and digital workspaces"
    },
    {
      id: 6,
      title: "DevOps Automation Tools Comparison",
      excerpt: "A detailed comparison of popular DevOps tools and how to choose the right ones for your workflow.",
      author: "Alex Thompson",
      date: "March 3, 2024",
      readTime: "15 min read",
      category: "DevOps",
      image: "DevOps pipeline visualization with automation tools and workflows"
    },
    {
      id: 7,
      title: "Building Scalable React Applications",
      excerpt: "Advanced techniques for creating React applications that can handle millions of users.",
      author: "Jennifer Lee",
      date: "March 1, 2024",
      readTime: "11 min read",
      category: "Frontend Development",
      image: "React development environment with component architecture"
    },
    {
      id: 8,
      title: "Data Privacy in the Digital Age",
      excerpt: "Understanding GDPR, CCPA, and other privacy regulations affecting modern software development.",
      author: "Robert Martinez",
      date: "February 28, 2024",
      readTime: "9 min read",
      category: "Privacy & Compliance",
      image: "Data privacy concept with encryption and security shields"
    }
  ];

  const categories = [
    "All Posts",
    "AI & Machine Learning",
    "Architecture",
    "Security",
    "Cloud Computing",
    "Management",
    "DevOps",
    "Frontend Development",
    "Privacy & Compliance"
  ];

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <>
      <Helmet>
        <title>Tech Blog & Insights - TechFlow Knowledge Hub</title>
        <meta name="description" content="Stay updated with the latest technology trends, best practices, and insights from TechFlow's expert team. Read our blog for industry knowledge and tips." />
        <meta property="og:title" content="Tech Blog & Insights - TechFlow Knowledge Hub" />
        <meta property="og:description" content="Stay updated with the latest technology trends, best practices, and insights from TechFlow's expert team. Read our blog for industry knowledge and tips." />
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
                <span className="gradient-text">Tech Insights</span> & Blog
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Stay ahead of the curve with expert insights, industry trends, and practical guides from our technology leaders
              </p>
              <Button
                onClick={handleCTA}
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg"
              >
                Subscribe to Newsletter
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  <span className="gradient-text">Featured</span> Article
                </h2>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
                onClick={handleCTA}
              >
                <div className="glass-effect rounded-2xl overflow-hidden hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-500">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="relative overflow-hidden">
                      <img  
                        className="w-full h-80 lg:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        alt={featuredPost.title}
                       src="https://images.unsplash.com/photo-1677442136019-21780ecad995" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-sm text-white font-medium">
                          Featured
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex items-center space-x-2 mb-4">
                        <Tag className="w-4 h-4 text-blue-400" />
                        <span className="text-blue-400 text-sm font-medium">{featuredPost.category}</span>
                      </div>
                      
                      <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                        {featuredPost.title}
                      </h3>
                      
                      <p className="text-lg text-gray-300 mb-6 group-hover:text-gray-200 transition-colors">
                        {featuredPost.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-400 mb-6">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <User className="w-4 h-4" />
                            <span>{featuredPost.author}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{featuredPost.date}</span>
                          </div>
                        </div>
                        <span>{featuredPost.readTime}</span>
                      </div>
                      
                      <Button
                        onClick={handleCTA}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white self-start"
                      >
                        Read Full Article
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* Category Filter */}
        <section className="py-10 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap justify-center gap-4 mb-12"
            >
              {categories.map((category, index) => (
                <Button
                  key={index}
                  onClick={handleCTA}
                  variant={index === 0 ? "default" : "outline"}
                  className={`px-6 py-3 ${
                    index === 0
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                      : "border-white/30 text-white hover:bg-white/10"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group cursor-pointer"
                  onClick={handleCTA}
                >
                  <div className="glass-effect rounded-xl overflow-hidden h-full hover:bg-gradient-to-br hover:from-blue-500/10 hover:to-purple-600/10 transition-all duration-300">
                    <div className="relative overflow-hidden">
                      <img  
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                        alt={post.title}
                       src="https://images.unsplash.com/photo-1677442136019-21780ecad995" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-blue-400 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      
                      <p className="text-gray-300 mb-4 group-hover:text-gray-200 transition-colors line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{post.author}</span>
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1 text-sm text-gray-400">
                          <Calendar className="w-4 h-4" />
                          <span>{post.date}</span>
                        </div>
                        
                        <div className="flex items-center text-blue-400 group-hover:text-blue-300 transition-colors">
                          <span className="text-sm font-medium">Read More</span>
                          <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="glass-effect p-12 rounded-2xl text-center bg-gradient-to-r from-blue-500/10 to-purple-600/10"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Stay <span className="gradient-text">Updated</span>
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Get the latest tech insights, industry trends, and expert tips delivered straight to your inbox
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Button
                  onClick={handleCTA}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3"
                >
                  Subscribe
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Blog;