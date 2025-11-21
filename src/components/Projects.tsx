import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, ArrowRight, X } from 'lucide-react';

const projects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform built with React and Node.js, featuring real-time inventory management, secure payments, and an intuitive admin dashboard.",
    longDescription: "This comprehensive e-commerce solution provides businesses with everything they need to succeed online. Features include real-time inventory tracking, secure payment processing, detailed analytics, and a user-friendly admin interface for managing products, orders, and customer relationships.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80",
    github: "https://github.com",
    live: "https://example.com",
    tags: ["React", "Node.js", "MongoDB", "AWS"],
    features: ["Real-time Inventory", "Secure Payments", "Analytics Dashboard", "Mobile Responsive"]
  },
  {
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, team collaboration features, and progress tracking capabilities.",
    longDescription: "Streamline your team's workflow with this intuitive task management solution. The app enables real-time collaboration, progress tracking, and automated notifications to keep everyone in sync. Custom dashboards provide insights into team productivity and project status.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80",
    github: "https://github.com",
    live: "https://example.com",
    tags: ["React", "Firebase", "Tailwind CSS"],
    features: ["Real-time Updates", "Team Collaboration", "Progress Tracking", "Custom Dashboards"]
  },
  {
    title: "AI Image Generator",
    description: "An AI-powered image generation tool using stable diffusion, allowing users to create unique artwork through natural language descriptions.",
    longDescription: "Transform text into stunning artwork with our AI-powered image generation platform. Utilizing state-of-the-art stable diffusion models, users can create unique visuals simply by describing what they envision. Perfect for artists, designers, and creative professionals.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80",
    github: "https://github.com",
    live: "https://example.com",
    tags: ["Python", "React", "TensorFlow", "Docker"],
    features: ["Text-to-Image", "Style Transfer", "Batch Processing", "API Access"]
  }
];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: [0.645, 0.045, 0.355, 1.000]
    }
  })
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: {
      duration: 0.3,
      ease: "easeIn"
    }
  }
};

export const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-32 relative overflow-hidden" id="projects">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-pink-500/10 rounded-full blur-3xl -left-24 top-0"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.1, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: "reverse",
            delay: 1
          }}
          className="absolute w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-purple-500/10 rounded-full blur-3xl right-0 bottom-0"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="text-center mb-16 md:mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-block"
            >
              <span className="text-sm md:text-base text-blue-300 font-medium bg-blue-500/10 px-4 py-2 rounded-full mb-4 inline-block">
                Featured Work
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200"
            >
              Recent Projects
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto"
            >
              Explore my latest work showcasing creative solutions and technical expertise
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedProject(index)}
                className="group relative cursor-pointer"
              >
                <div className="absolute inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-all duration-500" />
                <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl overflow-hidden h-full border border-white/10">
                  <div className="aspect-video relative overflow-hidden">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-6 md:p-8">
                    <motion.h3
                      initial={{ opacity: 0.8 }}
                      whileHover={{ opacity: 1 }}
                      className="text-xl md:text-2xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200 group-hover:from-blue-300 group-hover:to-purple-300"
                    >
                      {project.title}
                    </motion.h3>
                    <p className="text-sm md:text-base text-gray-300 mb-6 line-clamp-2 group-hover:text-gray-200 transition-colors">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, tagIndex) => (
                        <motion.span
                          key={tagIndex}
                          whileHover={{ scale: 1.05 }}
                          className="bg-white/10 backdrop-blur-sm text-blue-200 px-3 py-1 rounded-full text-xs md:text-sm border border-white/5"
                        >
                          {tag}
                        </motion.span>
                      ))}
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 px-4 py-2 rounded-full text-white text-sm font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-gradient-to-br from-gray-900 to-black border border-white/10 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-white/10 p-2 rounded-full hover:bg-white/20 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="aspect-video w-full relative">
                <img
                  src={projects[selectedProject].image}
                  alt={projects[selectedProject].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent" />
              </div>
              
              <div className="p-6 md:p-8">
                <h3 className="text-2xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200">
                  {projects[selectedProject].title}
                </h3>
                
                <p className="text-gray-300 text-lg mb-8">
                  {projects[selectedProject].longDescription}
                </p>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="text-xl font-semibold text-blue-200 mb-4">Key Features</h4>
                    <ul className="space-y-2">
                      {projects[selectedProject].features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-gray-300">
                          <div className="w-2 h-2 rounded-full bg-blue-500" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-blue-200 mb-4">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {projects[selectedProject].tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-white/10 px-3 py-1 rounded-full text-sm text-blue-200 border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={projects[selectedProject].github}
                    target="_blank"
                    className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 px-6 py-3 rounded-full text-white font-medium hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
                  >
                    <Github className="w-5 h-5" />
                    View Code
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={projects[selectedProject].live}
                    target="_blank"
                    className="flex-1 flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full text-white font-medium hover:bg-white/20 transition-all duration-300"
                  >
                    <ExternalLink className="w-5 h-5" />
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};