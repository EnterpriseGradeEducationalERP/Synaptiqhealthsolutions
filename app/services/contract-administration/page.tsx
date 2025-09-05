'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  FileText, 
  Shield, 
  CheckCircle, 
  Brain, 
  Clock, 
  DollarSign,
  ArrowRight,
  Star,
  Zap,
  Sparkles,
  Briefcase,
  Target,
  Users,
  Activity
} from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const ContractAdministrationPage = () => {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -100])
  const y2 = useTransform(scrollY, [0, 300], [0, 100])
  const y3 = useTransform(scrollY, [0, 300], [0, -50])
  const opacity = useTransform(scrollY, [0, 200], [1, 0.3])

  const features = [
    {
      icon: FileText,
      title: 'Contract Management',
      description: 'Comprehensive contract lifecycle management from creation to renewal.',
      benefits: [
        'Contract creation & templates',
        'Version control & tracking',
        'Automated workflows',
        'Renewal management'
      ]
    },
    {
      icon: Shield,
      title: 'Compliance Monitoring',
      description: 'Automated compliance monitoring and regulatory adherence tracking.',
      benefits: [
        'Regulatory compliance',
        'Audit trail management',
        'Risk assessment',
        'Policy enforcement'
      ]
    },
    {
      icon: Briefcase,
      title: 'Vendor Management',
      description: 'Centralized vendor relationship management and performance tracking.',
      benefits: [
        'Vendor onboarding',
        'Performance metrics',
        'Contract compliance',
        'Relationship optimization'
      ]
    },
    {
      icon: Brain,
      title: 'AI-Powered Analytics',
      description: 'Intelligent contract analysis and optimization recommendations.',
      benefits: [
        'Contract analysis',
        'Risk identification',
        'Optimization suggestions',
        'Performance insights'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Contract Creation',
      description: 'AI-assisted contract creation with template library and compliance checks.',
      icon: FileText
    },
    {
      step: '02',
      title: 'Review & Approval',
      description: 'Streamlined review process with automated compliance validation.',
      icon: Shield
    },
    {
      step: '03',
      title: 'Execution & Monitoring',
      description: 'Contract execution tracking and ongoing compliance monitoring.',
      icon: Briefcase
    },
    {
      step: '04',
      title: 'Renewal & Optimization',
      description: 'Automated renewal processes and performance optimization.',
      icon: Target
    }
  ]

  const benefits = [
    {
      metric: '60%',
      label: 'Faster Contract Processing',
      description: 'Streamlined workflows reduce contract processing time'
    },
    {
      metric: '90%',
      label: 'Compliance Rate',
      description: 'Automated compliance monitoring ensures adherence'
    },
    {
      metric: '45%',
      label: 'Cost Reduction',
      description: 'Optimized contracts and vendor relationships'
    },
    {
      metric: '100%',
      label: 'Audit Ready',
      description: 'Complete audit trail and documentation'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-300/30 to-indigo-300/30 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-indigo-300/30 to-purple-300/30 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y3 }}
        className="absolute bottom-40 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-200/30 to-indigo-200/30 rounded-full blur-3xl"
      />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-purple-300/40 rounded-full"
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
              className="inline-flex items-center space-x-2 bg-purple-100/80 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-purple-200"
            >
              <Sparkles className="h-5 w-5 text-purple-600" />
              <span className="text-purple-700 font-medium">Contract Excellence</span>
            </motion.div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight font-display">
              Contract{' '}
              <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 bg-clip-text text-transparent">
                Administration
              </span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Streamline your contract management with AI-powered administration that ensures compliance, 
              optimizes performance, and maximizes value across all vendor relationships.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="relative z-10 flex items-center">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-700 to-indigo-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              
              <button className="group relative px-8 py-4 bg-white/80 backdrop-blur-md text-gray-700 font-semibold rounded-xl hover:bg-white transition-all duration-300 border border-purple-200 hover:border-purple-300">
                <span className="relative z-10 flex items-center">
                  Schedule Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </motion.div>
          </motion.div>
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
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Comprehensive Contract Management Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Advanced solutions designed to optimize every aspect of contract administration and management.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-purple-200 hover:border-purple-300 transition-all duration-300 shadow-lg"
                >
                  <div className="flex items-center mb-6">
                    <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl mr-4 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 font-display">{feature.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-6">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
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
              Contract Administration Workflow
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Streamlined process designed for maximum efficiency and compliance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const IconComponent = step.icon
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-purple-200 hover:border-purple-300 transition-all duration-300 shadow-lg text-center group"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-purple-600 mb-2">{step.step}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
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
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Proven Results
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from healthcare providers using our contract administration solutions.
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
                className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-purple-200 hover:border-purple-300 transition-all duration-300 shadow-lg text-center"
              >
                <div className="text-4xl font-bold text-purple-600 mb-2">{benefit.metric}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 font-display">{benefit.label}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-indigo-600 relative">
        <motion.div 
          style={{ y: y3 }}
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
              Ready to Optimize Your Contracts?
            </h2>
            <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
              Join hundreds of healthcare providers who have streamlined their contract management with our administration solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group relative px-8 py-4 bg-white text-purple-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="relative z-10 flex items-center">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="group relative px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl hover:bg-white hover:text-purple-600 transition-all duration-300 border border-white/20 hover:border-white">
                <span className="relative z-10 flex items-center">
                  Schedule Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ContractAdministrationPage
