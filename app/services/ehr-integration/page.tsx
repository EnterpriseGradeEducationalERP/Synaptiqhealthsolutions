'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  Database, 
  Zap, 
  Shield, 
  CheckCircle, 
  ArrowRight,
  Users,
  BarChart3,
  Globe,
  Lock,
  Activity,
  Sparkles,
  Cpu,
  Server,
  Workflow
} from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const EHRIntegrationPage = () => {
  const features = [
    {
      icon: Database,
      title: 'Seamless Integration',
      description: 'Connect with all major EHR systems including Epic, Cerner, and Athenahealth',
    },
    {
      icon: Zap,
      title: 'Lab Connectivity',
      description: 'Direct integration with laboratory systems for automated result processing',
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'HIPAA-compliant data transmission with end-to-end encryption',
    },
    {
      icon: Users,
      title: 'User Experience',
      description: 'Intuitive interfaces that work seamlessly with existing workflows',
    }
  ]

  const benefits = [
    {
      metric: '99.9%',
      label: 'Uptime',
      description: 'Reliable system availability and performance'
    },
    {
      metric: '50%',
      label: 'Time Savings',
      description: 'Automated data exchange and processing'
    },
    {
      metric: '100%',
      label: 'Compliance',
      description: 'HIPAA and regulatory compliance assurance'
    },
    {
      metric: '24/7',
      label: 'Support',
      description: 'Round-the-clock technical support and monitoring'
    }
  ]

  const integrationAreas = [
    {
      category: 'EHR Systems',
      areas: ['Epic', 'Cerner', 'Athenahealth', 'Allscripts', 'Custom Systems']
    },
    {
      category: 'Lab Systems',
      areas: ['Quest Diagnostics', 'LabCorp', 'Local Labs', 'Point-of-Care Testing']
    },
    {
      category: 'Imaging Systems',
      areas: ['PACS', 'RIS', 'DICOM', 'Teleradiology']
    },
    {
      category: 'Practice Management',
      areas: ['Scheduling', 'Billing', 'Patient Portal', 'Reporting']
    }
  ]

  const implementation = [
    {
      step: '01',
      title: 'Assessment & Planning',
      description: 'Evaluate current systems and develop integration roadmap',
      icon: Database,
    },
    {
      step: '02',
      title: 'System Design',
      description: 'Design custom integration architecture and APIs',
      icon: Cpu,
    },
    {
      step: '03',
      title: 'Development',
      description: 'Build and test integration solutions',
      icon: Server,
    },
    {
      step: '04',
      title: 'Deployment',
      description: 'Deploy and monitor integration performance',
      icon: Workflow,
    },
  ]

  // Animation variables
  const [y1, setY1] = useState(0)
  const [y2, setY2] = useState(0)
  const [y3, setY3] = useState(0)
  const [opacity, setOpacity] = useState(1)

  useEffect(() => {
    const updateScroll = () => {
      setY1(window.scrollY * 0.5)
      setY2(window.scrollY * 0.3)
      setY3(window.scrollY * 0.7)
      setOpacity(Math.max(0.3, 1 - window.scrollY / 500))
    }

    window.addEventListener('scroll', updateScroll)
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-300/30 to-blue-400/30 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-blue-400/30 to-blue-300/30 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y3 }}
        className="absolute bottom-40 left-1/4 w-80 h-80 bg-gradient-to-r from-blue-200/30 to-blue-300/30 rounded-full blur-3xl"
      />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <Header />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 min-h-screen flex items-center">
        <motion.div 
          style={{ opacity }}
          className="container-custom relative z-10"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-blue-100/80 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-blue-200"
              >
                <Database className="h-5 w-5 text-blue-600" />
                <span className="text-blue-700 font-medium">Integration Excellence</span>
              </motion.div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight font-display">
                EHR Integration &{' '}
                <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                  Lab Connectivity
                </span>
              </h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-xl text-gray-600 mb-8 leading-relaxed"
              >
                Seamless integration with Electronic Health Records and laboratory systems for efficient data flow, 
                improved patient care, and streamlined healthcare operations.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link 
                  href="/contact" 
                  className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  <span className="relative z-10 flex items-center">
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link 
                  href="/demo" 
                  className="group relative px-8 py-4 bg-white/80 backdrop-blur-md text-blue-600 font-semibold rounded-xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-blue-200 hover:border-blue-300"
                >
                  <span className="relative z-10 flex items-center">
                    Request Demo
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10">
                <div className="w-full max-w-lg mx-auto">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-500 rounded-3xl blur-2xl opacity-20 animate-pulse" />
                    <div className="relative bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-blue-200 shadow-2xl">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                          <Database className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Integration Excellence</h3>
                        <p className="text-gray-600 mb-6">
                          Seamless connectivity that transforms healthcare delivery
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">99.9%</div>
                            <div className="text-gray-500">Uptime</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-600">50%</div>
                            <div className="text-gray-500">Time Saved</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Comprehensive Integration Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Connect all your healthcare systems for seamless data flow and improved efficiency
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-lg group"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Integration Benefits
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the transformative impact of seamless system integration
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-lg group text-center"
              >
                <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {benefit.metric}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {benefit.label}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integration Areas Section */}
      <section className="py-20 relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Integration Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive integration coverage across all healthcare systems and platforms
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {integrationAreas.map((area, index) => (
              <motion.div
                key={area.category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-lg group"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {area.category}
                </h3>
                
                <div className="space-y-2">
                  {area.areas.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-blue-600 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Implementation Process Section */}
      <section className="py-20 relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Implementation Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A structured approach to successfully implementing EHR integration solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {implementation.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-white text-2xl font-bold">
                      {step.step}
                    </div>
                    {index < implementation.length - 1 && (
                      <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-to-r from-blue-300 to-blue-400 transform translate-x-4" />
                    )}
                  </div>
                  
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-blue-600" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <motion.div 
          style={{ y: y3 }}
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        />
        
        <div className="container-custom text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              Ready to Integrate Your Systems?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Transform your healthcare operations with seamless EHR integration and lab connectivity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="relative z-10 flex items-center">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link href="/demo" className="group relative px-8 py-4 bg-white/80 backdrop-blur-md text-blue-600 font-semibold rounded-xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-blue-200 hover:border-blue-300">
                <span className="relative z-10 flex items-center">
                  Request Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default EHRIntegrationPage
