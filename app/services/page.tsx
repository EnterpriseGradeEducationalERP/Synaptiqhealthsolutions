'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  ArrowRight, Calculator, Shield, Brain, Users, 
  CheckCircle, FileText, BarChart3, Zap, 
  MessageSquare, Database, Workflow, TrendingUp,
  UserCheck, Smartphone, Lock, Eye, Globe,
  Award, MessageCircle, Sparkles
} from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const ServicesPage = () => {
  const serviceCategories = [
    {
      key: 'rcm',
      title: 'Revenue Cycle Management',
      description: 'Comprehensive solutions to optimize your revenue cycle operations',
      icon: Calculator,
      color: 'from-blue-500 to-blue-600',
      services: [
        { name: 'Eligibility & Benefits Verification', path: '/services/eligibility-benefits-verification', description: 'Accurate insurance verification and benefits management' },
        { name: 'Medical Coding & Charge Entry', path: '/services/medical-coding-charge-entry', description: 'Professional medical coding and charge entry services' },
        { name: 'Claims Scrubbing & Submission', path: '/services/claims-scrubbing-submission', description: 'Clean claims submission with advanced scrubbing' },
        { name: 'AR Follow-up & Denial Management', path: '/services/ar-followup-denial-management', description: 'Effective AR management and denial resolution' },
        { name: 'Payment Posting & Reconciliation', path: '/services/payment-posting-reconciliation', description: 'Accurate payment posting and reconciliation' },
        { name: 'Reporting & Analytics', path: '/services/reporting-analytics', description: 'Comprehensive reporting and analytics solutions' }
      ]
    },
    {
      key: 'ops',
      title: 'Operations & Compliance',
      description: 'Streamline operations and ensure regulatory compliance',
      icon: Shield,
      color: 'from-green-500 to-green-600',
      services: [
        { name: 'SOP Design & Documentation', path: '/services/sop-design-documentation', description: 'Standard operating procedures and documentation' },
        { name: 'HIPAA Readiness & Audits', path: '/services/hipaa-readiness-audits', description: 'HIPAA compliance and audit preparation' },
        { name: 'Quality Assurance Programs', path: '/services/quality-assurance-programs', description: 'Comprehensive quality assurance solutions' },
        { name: 'Training & Onboarding Playbooks', path: '/services/training-onboarding-playbooks', description: 'Staff training and onboarding programs' },
        { name: 'Policy Management & Governance', path: '/services/policy-management-governance', description: 'Policy development and governance frameworks' },
        { name: 'Risk & Incident Response', path: '/services/risk-incident-response', description: 'Risk management and incident response' }
      ]
    },
    {
      key: 'ai',
      title: 'AI & Automation',
      description: 'Leverage artificial intelligence to transform healthcare operations',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      services: [
        { name: 'Intake Bots & Triage Assist', path: '/services/intake-bots-triage-assist', description: 'Intelligent intake automation and triage assistance' },
        { name: 'NLP Chatbot Support', path: '/services/nlp-chatbot', description: 'Natural language processing chatbot solutions' },
        { name: 'AI Data Aggregation', path: '/services/ai-data-aggregation', description: 'AI-powered data collection and aggregation' },
        { name: 'Predictive Analytics', path: '/services/predictive-analytics', description: 'Advanced predictive analytics and insights' },
        { name: 'Workflow Automation', path: '/services/workflow-automation', description: 'Intelligent workflow automation solutions' },
        { name: 'AI Solutions', path: '/services/ai', description: 'Comprehensive AI-powered healthcare solutions' }
      ]
    },
    {
      key: 'staff',
      title: 'Staffing Solutions',
      description: 'Flexible staffing solutions for healthcare organizations',
      icon: Users,
      color: 'from-orange-500 to-orange-600',
      services: [
        { name: 'On-Demand Specialists', path: '/services/on-demand-specialists', description: 'Flexible specialist staffing solutions' },
        { name: 'Healthcare Staffing', path: '/services/healthcare-staffing', description: 'Comprehensive healthcare staffing services' },
        { name: 'Staff Solutions', path: '/services/staff', description: 'Customized staffing solutions' },
        { name: 'Patient Access', path: '/services/patient-access', description: 'Patient access and scheduling solutions' },
        { name: 'Patient Data Management', path: '/services/patient-data', description: 'Secure patient data management' },
        { name: 'EHR Integration', path: '/services/ehr-integration', description: 'Seamless EHR integration services' }
      ]
    }
  ]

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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-blue-100/80 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-blue-200"
            >
              <Sparkles className="h-5 w-5 text-blue-600" />
              <span className="text-blue-700 font-medium">Healthcare Excellence</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight font-display"
            >
              Comprehensive{' '}
              <span className="bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                Healthcare Services
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl text-gray-600 mb-8 leading-relaxed"
            >
              Transform your healthcare operations with our comprehensive suite of services. 
              From revenue cycle management to AI-powered solutions, we deliver excellence in every aspect of healthcare delivery.
            </motion.p>
          </motion.div>
        </motion.div>
      </section>

      {/* Category Navigation */}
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
              Service Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our comprehensive range of healthcare services organized by category
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <motion.button
                  key={category.key}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group text-left bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-lg"
                >
                  <div className={`flex items-center justify-center w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {category.description}
                  </p>

                  <div className="text-blue-600 font-medium group-hover:text-blue-700 transition-colors">
                    Explore Services →
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mobile Quick Access - All Sub-Services */}
      <section className="py-16 lg:hidden relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Quick Access to All Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Access any service directly from your mobile device
            </p>
          </motion.div>

          <div className="space-y-6">
            {serviceCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-blue-200 shadow-lg"
              >
                <div className="flex items-center mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center mr-3`}>
                    <category.icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-2">
                  {category.services.map((service, serviceIndex) => (
                    <Link
                      key={service.path}
                      href={service.path}
                      className="flex items-center justify-between p-3 text-left text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 group"
                    >
                      <div>
                        <div className="font-medium text-sm">{service.name}</div>
                        <div className="text-xs text-gray-500">{service.description}</div>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - Desktop */}
      <section className="py-20 relative hidden lg:block">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              All Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Browse our complete catalog of healthcare services and solutions
            </p>
          </motion.div>

          {serviceCategories.map((category, categoryIndex) => (
            <div key={category.key} className="mb-16">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h3>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                  {category.description}
                </p>
              </motion.div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service, serviceIndex) => (
                  <motion.div
                    key={service.path}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: (categoryIndex * 0.1) + (serviceIndex * 0.05) }}
                    viewport={{ once: true }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-blue-200 hover:border-blue-300 transition-all duration-300 shadow-lg group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-blue-600" />
                      </div>
                      <ArrowRight className="h-5 w-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                    
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">
                      {service.name}
                    </h4>
                    
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {service.description}
                    </p>
                    
                    <Link
                      href={service.path}
                      className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium group-hover:translate-x-1 transition-transform"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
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
              Ready to Transform Your Healthcare Operations?
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
              Discover how our comprehensive services can optimize your healthcare delivery and improve patient outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="relative z-10 flex items-center">
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
              <Link href="/contact" className="group relative px-8 py-4 bg-white/80 backdrop-blur-md text-blue-600 font-semibold rounded-xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-blue-200 hover:border-blue-300">
                <span className="relative z-10 flex items-center">
                  Contact Us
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

export default ServicesPage