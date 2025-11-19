import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin, Send, Linkedin, Github, MessageSquare } from 'lucide-react';

export const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section className="py-32 relative overflow-hidden" id="contact">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl -left-24 top-0" />
        <div className="absolute w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl right-0 bottom-0" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          <div className="text-center mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200"
            >
              Let's Connect
            </motion.h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Have a project in mind or just want to chat? Feel free to reach out.
              I'm always open to discussing new opportunities and ideas.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl space-y-8">
                <div className="space-y-6">
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors"
                  >
                    <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-4 rounded-lg">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg text-blue-200">Email</h3>
                      <p className="text-gray-300">syedmohtisham99@gmail</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors"
                  >
                    <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-4 rounded-lg">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg text-blue-200">Phone</h3>
                      <p className="text-gray-300">+92 322 40 77 833</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors"
                  >
                    <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-4 rounded-lg">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-medium text-lg text-blue-200">Location</h3>
                      <p className="text-gray-300">San Francisco, CA</p>
                    </div>
                  </motion.div>
                </div>

                <div className="pt-8 border-t border-white/10">
                  <h3 className="font-medium text-xl text-blue-200 mb-4">Follow Me</h3>
                  <div className="flex gap-4">
                    <motion.a
                      whileHover={{ y: -5 }}
                      href="https://github.com"
                      target="_blank"
                      className="bg-white/5 p-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Github className="w-6 h-6" />
                    </motion.a>
                    <motion.a
                      whileHover={{ y: -5 }}
                      href="https://linkedin.com"
                      target="_blank"
                      className="bg-white/5 p-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Linkedin className="w-6 h-6" />
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-3"
            >
              <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white 
                                 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white 
                                 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white 
                               focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                      placeholder="How can I help you?"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white 
                               focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 px-8 rounded-lg 
                             font-medium flex items-center justify-center gap-2 hover:from-blue-600 hover:to-purple-600 
                             transition-all"
                  >
                    Send Message
                    <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};