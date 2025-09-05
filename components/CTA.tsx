'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Phone, Mail, Rocket } from 'lucide-react'

const CTA = () => {
  return (
    <section className="section-padding bg-gradient-to-r from-primary-600 to-teal-600">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-primary-100/80 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-primary-200"
          >
            <Rocket className="h-5 w-5 text-primary-600" />
            <span className="text-primary-700 font-medium">Get Started</span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-100 mb-8 leading-tight font-display">
            Ready to{' '}
            <span className="bg-gradient-to-r from-primary-200 via-teal-200 to-primary-300 bg-clip-text text-transparent">
              Transform
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Join thousands of healthcare professionals who have already revolutionized their practice management with our platform.
          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="bg-white text-primary-600 hover:bg-gray-50 font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2">
              <span>Get Free Demo</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>Call Now</span>
            </button>
          </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-primary-100">
            <div className="flex items-center space-x-2">
              <Mail className="h-5 w-5" />
              <span>info@synaptiqhealthsolutions.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-5 w-5" />
              <span>+91 8977025292</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA
