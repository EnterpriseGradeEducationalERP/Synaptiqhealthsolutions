'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  Brain, 
  Zap, 
  Cpu, 
  Database, 
  Shield, 
  Cloud,
  MessageSquare,
  TrendingUp,
  BarChart3,
  Code,
  Lock,
  Globe,
  Sparkles,
  ArrowRight
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'

// Image Background Component
const ImageBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img
        src="/images/ph1.jpg"
        alt="Technology Background"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
        onError={(e) => console.error('Image failed to load:', e)}
        onLoad={() => console.log('Image loaded successfully')}
      />
      {/* Darker overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" style={{ zIndex: 1 }}></div>
      {/* Subtle animated background elements for fallback */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
        style={{ zIndex: 2 }}
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-full blur-3xl"
        style={{ zIndex: 2 }}
        animate={{ opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
    </div>
  )
}

const TechnologyPage = () => {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -100])
  const y2 = useTransform(scrollY, [0, 300], [0, 100])
  const y3 = useTransform(scrollY, [0, 300], [0, -50])
  const opacity = useTransform(scrollY, [0, 200], [1, 0.3])

  const aiTechnologies = [
    {
      title: 'AI-Powered RCM Analytics',
      description: 'Advanced machine learning algorithms that analyze revenue cycle patterns and predict claim outcomes.',
      icon: Brain,
      features: [
        'Predictive claim denial analysis',
        'Automated coding suggestions',
        'Real-time performance monitoring',
        'Revenue optimization insights'
      ],
      color: 'from-sky-600 to-blue-600'
    },
    {
      title: 'Generative AI Documentation',
      description: 'AI-powered clinical documentation that generates accurate medical notes and reports.',
      icon: MessageSquare,
      features: [
        'Natural language processing',
        'Clinical note generation',
        'Medical terminology accuracy',
        'Compliance validation'
      ],
      color: 'from-blue-600 to-sky-600'
    },
    {
      title: 'NLP Chatbot Support',
      description: 'Intelligent conversational AI that provides 24/7 patient and staff support.',
      icon: Cpu,
      features: [
        'Multi-language support',
        'Context-aware responses',
        'Integration with EHR systems',
        'Continuous learning'
      ],
      color: 'from-sky-500 to-blue-500'
    },
    {
      title: 'Predictive Analytics',
      description: 'Data-driven insights that optimize healthcare operations and patient outcomes.',
      icon: TrendingUp,
      features: [
        'Patient outcome prediction',
        'Resource optimization',
        'Risk assessment models',
        'Performance forecasting'
      ],
      color: 'from-blue-700 to-sky-700'
    }
  ]

  const infrastructure = [
    {
      title: 'Cloud Infrastructure',
      description: 'HIPAA-compliant cloud hosting with enterprise-grade security and scalability.',
      icon: Cloud,
      features: [
        'AWS/Azure hosting',
        'Auto-scaling capabilities',
        '99.9% uptime guarantee',
        'Global CDN distribution'
      ]
    },
    {
      title: 'Database Security',
      description: 'Encrypted databases with advanced access controls and audit trails.',
      icon: Database,
      features: [
        'End-to-end encryption',
        'Role-based access control',
        'Real-time backup',
        'Compliance monitoring'
      ]
    },
    {
      title: 'API Integration',
      description: 'Seamless integration with existing healthcare systems and third-party services.',
      icon: Code,
      features: [
        'RESTful APIs',
        'HL7 FHIR support',
        'EHR system integration',
        'Real-time synchronization'
      ]
    }
  ]

  const securityFeatures = [
    {
      title: 'HIPAA Compliance',
      description: 'Full compliance with healthcare data protection regulations.',
      icon: Shield,
      features: [
        'Administrative safeguards',
        'Physical safeguards',
        'Technical safeguards',
        'Breach notification'
      ]
    },
    {
      title: 'Advanced Encryption',
      description: 'Military-grade encryption protecting sensitive healthcare data.',
      icon: Lock,
      features: [
        'AES-256 encryption',
        'SSL/TLS protocols',
        'Data at rest protection',
        'Secure key management'
      ]
    },
    {
      title: 'Global Security',
      description: 'Worldwide security standards with local compliance adherence.',
      icon: Globe,
      features: [
        'SOC 2 Type II certified',
        'GDPR compliance',
        'Regional data centers',
        '24/7 security monitoring'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-sky-300/20 to-blue-300/20 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-blue-300/20 to-sky-300/20 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y3 }}
        className="absolute bottom-40 left-1/4 w-80 h-80 bg-gradient-to-r from-sky-200/20 to-blue-200/20 rounded-full blur-3xl"
      />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-sky-300/40 rounded-full"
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
      
      {/* Hero Section with Image Background */}
      <section className="relative pt-48 pb-20 min-h-screen flex items-center">
        <ImageBackground />
        <motion.div 
          style={{ opacity }}
          className="relative z-10 w-full px-4 sm:px-6 lg:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Main Headline with Heart Icon */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <h1 className="text-6xl lg:text-8xl font-bold text-white mb-6 leading-tight font-display drop-shadow-2xl">
                Your <span style={{ color: '#0369a1', WebkitTextStroke: '1px white' }} className="technology-text">Technology</span> is in Good Hands
              </h1>
            </motion.div>
            
            {/* Descriptive Paragraph */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-12 leading-relaxed font-medium drop-shadow-lg"
            >
              We provide cutting-edge AI and automation technologies that revolutionize healthcare operations, 
              enhance patient care, and ensure compliance with the highest security standards. Our experts use 
              the latest methods and technologies to achieve the best results.
            </motion.p>
            
            {/* Call to Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mb-16"
            >
              <Link href="/services/rcm">
                <button className="px-8 py-4 bg-white/20 backdrop-blur-md text-white font-semibold rounded-full hover:bg-white/30 transition-all duration-300 border border-white/30 hover:border-white/50 transform hover:scale-105 shadow-2xl">
                  Experience the Future
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* AI Technologies Section */}
      <section className="py-20 relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-teal-100 backdrop-blur-md rounded-full px-8 py-4 mb-8 border border-primary-200 shadow-lg"
            >
              <Sparkles className="h-6 w-6 text-primary-600" />
              <span className="text-primary-700 font-semibold text-lg">AI & Automation</span>
            </motion.div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Revolutionary AI Technologies
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of healthcare with our cutting-edge artificial intelligence and automation solutions 
              that transform operations, enhance patient care, and drive unprecedented efficiency.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {aiTechnologies.map((tech, index) => {
              const IconComponent = tech.icon
              return (
                <motion.div
                  key={tech.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group relative"
                >
                  {/* Card Background with Gradient Border */}
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-teal-600 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative bg-white/90 backdrop-blur-md rounded-3xl p-8 border border-gray-100 hover:border-primary-200 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden">
                    {/* Icon Container */}
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                      className={`flex items-center justify-center w-20 h-20 bg-gradient-to-br ${tech.color} rounded-2xl mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}
                    >
                      <IconComponent className="h-10 w-10 text-white" />
                    </motion.div>

                    {/* Content */}
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display group-hover:text-primary-600 transition-colors duration-300">
                        {tech.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-lg">
                        {tech.description}
                      </p>
                    </div>

                    {/* Features List */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900 font-display text-lg mb-4">Key Capabilities:</h4>
                      {tech.features.map((feature, featureIndex) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.1 + featureIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-center gap-3 text-gray-700"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-teal-500 rounded-full flex-shrink-0" />
                          <span className="text-base">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Hover Effect Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-teal-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Bottom CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-3xl p-12 text-white relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
              </div>

              <div className="relative z-10">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                  className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border border-white/30"
                >
                  <Zap className="h-5 w-5 text-white" />
                  <span className="text-white font-medium">Ready to Transform?</span>
                </motion.div>
                
                <h3 className="text-3xl lg:text-4xl font-bold mb-6">
                  Experience AI-Powered Healthcare
                </h3>
                <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                  Join leading healthcare organizations that have already transformed their operations with our AI technologies.
                </p>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center space-x-3 bg-white text-primary-600 hover:bg-gray-50 font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <Link href="/services/rcm" className="flex items-center space-x-2">
                    <span>Get Started Today</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-20 bg-white relative">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Infrastructure & Architecture
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Robust, scalable infrastructure designed for healthcare-grade reliability and performance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {infrastructure.map((item, index) => {
              const IconComponent = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-sky-200 hover:border-sky-300 transition-all duration-300 shadow-lg text-center group"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-600 to-blue-600 rounded-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {item.description}
                  </p>
                  <div className="space-y-2">
                    {item.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-sky-500 rounded-full mr-3 flex-shrink-0"></div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="py-20 relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Security & Compliance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Enterprise-grade security measures and compliance protocols that protect sensitive 
              healthcare data and ensure regulatory adherence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-sky-200 hover:border-sky-300 transition-all duration-300 shadow-lg text-center group"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-600 to-blue-600 rounded-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {feature.description}
                  </p>
                  <div className="space-y-2">
                    {feature.features.map((item) => (
                      <div key={item} className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-sky-500 rounded-full mr-3 flex-shrink-0"></div>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-sky-600 to-blue-600 relative">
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
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
              Experience the Future of Healthcare Technology
            </h2>
            <p className="text-sky-100 text-lg mb-8 max-w-3xl mx-auto">
              Discover how our cutting-edge technology can transform your healthcare operations 
              and improve patient outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="/contact" className="group relative px-8 py-4 bg-white text-sky-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="relative z-10 flex items-center">
                  Schedule Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a href="/services" className="group relative px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl hover:bg-white hover:text-sky-600 transition-all duration-300 border border-white/20 hover:border-white">
                <span className="relative z-10 flex items-center">
                  Explore Services
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default TechnologyPage
