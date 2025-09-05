'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Play, Shield, Zap, Heart, CheckCircle, Star, Users, TrendingUp, Sparkles } from 'lucide-react'
import Link from 'next/link'

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 lg:pt-24">
      {/* Background */}
      <div className="absolute inset-0 bg-white">

        
        {/* Subtle curved lines for dynamic visual element */}
        <div className="absolute top-20 right-20 w-96 h-96 border border-gray-200 rounded-full opacity-20"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 border border-gray-200 rounded-full opacity-20"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gray-100 rounded-full opacity-10"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left max-w-2xl"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-primary-50 border border-primary-200 rounded-full px-4 py-2 mb-8"
            >
              <Sparkles className="h-5 w-5 text-primary-600" />
              <span className="text-primary-700 font-medium">Healthcare Innovation</span>
            </motion.div>

                         <motion.h1
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.3 }}
               className="text-4xl lg:text-5xl xl:text-6xl font-semibold text-gray-900 mb-8 leading-tight tracking-tight font-display"
             >
               Nonstop Healthcare
               <br />
               <span className="text-blue-600">Efficiency</span> One Platform
             </motion.h1>

                         <motion.p
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 0.4 }}
               className="text-lg lg:text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed font-normal"
             >
                               Synaptiq Health Solutions is an advanced healthcare management platform built to maximize productivity, 
                reduce operational errors, and streamline repetitive tasks with 24/7 reliability.
             </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-col sm:flex-row gap-4 justify-start"
                >
                  <Link href="/about" className="group relative px-8 py-4 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                    <span className="relative z-10 flex items-center">
                      Know More
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                  <Link href="/contact" className="group relative px-8 py-4 bg-white/10 backdrop-blur-md text-primary-600 font-semibold rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300 border border-primary-200 hover:border-primary-300">
                    <span className="relative z-10 flex items-center">
                      Contact Us
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex items-center justify-start space-x-8 text-sm text-gray-500 mt-8"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>HIPAA Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span>99.9% Uptime</span>
              </div>
            </motion.div>
          </motion.div>

                     {/* Robotic Hand Image - Right Side */}
           <motion.div
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, delay: 0.4 }}
             className="relative flex justify-center lg:justify-end"
           >
             <div className="relative w-full max-w-lg lg:max-w-2xl xl:max-w-3xl">
               {/* Robotic Hand Image - Clean Display */}
               <img 
                 src="/images/robotic-hand.png"
                 alt="Robotic Technology"
                 className="w-full h-auto max-h-[500px] lg:max-h-[600px] xl:max-h-[700px] object-contain"
               />
             </div>
           </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
