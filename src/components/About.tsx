import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Cpu, Globe, Palette } from 'lucide-react';

export const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const services = [
    {
      icon: <Code2 className="w-8 h-8" />,
      title: "Web Development",
      description: "Building responsive and performant web applications with modern technologies"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Creating beautiful and intuitive user interfaces with attention to detail"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Full Stack Solutions",
      description: "End-to-end development from database design to frontend implementation"
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "Cloud Architecture",
      description: "Designing and implementing scalable cloud-based solutions"
    }
  ];

  return (
    <section className="py-16 md:py-32 relative overflow-hidden" id="about">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-blue-500/10 rounded-full blur-3xl -right-48 top-0" />
        <div className="absolute w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-purple-500/10 rounded-full blur-3xl -left-24 bottom-0" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-12 md:mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200"
            >
              About Me
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-12 md:mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-[1.5rem] md:rounded-[2rem] blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/50 to-purple-500/50 rounded-[1.5rem] md:rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img src="https://archive.org/download/final-Picsart-AiImageEnhancer/final-Picsart-AiImageEnhancer.jpg" alt="Profile"
                  className="relative rounded-[1.5rem] md:rounded-[2rem] w-full h-[300px] md:h-[600px] object-cover shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-[1.5rem] md:rounded-[2rem]" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-6 md:space-y-8"
            >
              <div className="space-y-4 md:space-y-6">
                <h3 className="text-2xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-purple-200">
                  Hello, I'm Mohtisham
                </h3>
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  A passionate full-stack developer with 2 years of experience crafting digital experiences that leave a lasting impression. I blend creativity with technical expertise to build solutions that not only work flawlessly but also inspire and engage.
                </p>
                <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  When I'm not coding, you'll find me exploring emerging technologies, contributing to open-source projects, or sharing my knowledge through technical writing and mentoring.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-500 p-[1px] rounded-full"
                >
                  <button className="w-full px-6 md:px-8 py-3 rounded-full bg-black/50 backdrop-blur-sm text-white font-medium hover:bg-black/40 transition-colors">
                    Download CV
                  </button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-purple-500 p-[1px] rounded-full"
                >
                  <button className="w-full px-6 md:px-8 py-3 rounded-full bg-black/50 backdrop-blur-sm text-white font-medium hover:bg-black/40 transition-colors">
                    View Portfolio
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-12 md:mt-20">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 * index }}
                className="group bg-gradient-to-r from-blue-500/5 to-purple-500/5 backdrop-blur-xl rounded-xl p-6 md:p-8 hover:from-blue-500/10 hover:to-purple-500/10 transition-colors"
              >
                <div className="bg-gradient-to-br from-blue-500 to-purple-500 w-12 h-12 md:w-16 md:h-16 rounded-lg flex items-center justify-center mb-4 md:mb-6 transform group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-3 md:mb-4 text-blue-200">{service.title}</h3>
                <p className="text-sm md:text-base text-gray-300 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};