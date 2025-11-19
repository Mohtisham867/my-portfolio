import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ChevronDown, Code, Rocket, Star } from 'lucide-react';

export const Hero = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/30 rounded-full blur-3xl -top-48 -left-24 animate-pulse" />
        <div className="absolute w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-purple-500/30 rounded-full blur-3xl top-96 -right-24 animate-pulse delay-700" />
        <div className="absolute w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-pink-500/30 rounded-full blur-3xl bottom-0 left-1/2 animate-pulse delay-1000" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center min-h-screen px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Floating icons */}
          <motion.div
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="flex justify-center gap-4 md:gap-8 mb-6 md:mb-8"
          >
            <Code className="w-6 h-6 md:w-8 md:h-8 text-blue-300" />
            <Rocket className="w-6 h-6 md:w-8 md:h-8 text-purple-300" />
            <Star className="w-6 h-6 md:w-8 md:h-8 text-pink-300" />
          </motion.div>

          {/* Name and title with gradient */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-7xl font-bold mb-4 md:mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 px-4"
          >
            Syed Mohtisham Abrar
          </motion.h1>

          {/* Animated text reveal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-xl md:text-3xl text-gray-300 mb-6 md:mb-8 font-light px-4">
              <span className="text-blue-300">Full Stack</span>{' '}
              <span className="text-purple-300">Developer</span> &{' '}
              <span className="text-pink-300">Designer</span>
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-300 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed px-4"
          >
            Crafting beautiful, responsive, and user-friendly web applications
            with modern technologies and creative solutions.
          </motion.p>

          {/* Social links with hover effects */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex gap-4 md:gap-8 justify-center mb-12 md:mb-16"
          >
            <motion.a
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              href="https://github.com"
              target="_blank"
              className="bg-white/10 p-3 md:p-4 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <Github className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              href="https://linkedin.com"
              target="_blank"
              className="bg-white/10 p-3 md:p-4 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <Linkedin className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              href="mailto:contact@example.com"
              className="bg-white/10 p-3 md:p-4 rounded-full backdrop-blur-sm hover:bg-white/20 transition-colors"
            >
              <Mail className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </motion.a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center px-4"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects"
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-medium hover:from-blue-600 hover:to-purple-600 transition-colors text-center"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm text-white font-medium hover:bg-white/20 transition-colors text-center"
            >
              Contact Me
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{
            y: [0, 10, 0],
            opacity: [1, 0.5, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
          className="absolute bottom-8 hidden md:block"
        >
          <ChevronDown size={32} className="text-gray-400" />
        </motion.div>
      </div>
    </div>
  );
};