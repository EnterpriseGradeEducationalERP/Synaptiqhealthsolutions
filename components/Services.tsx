'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  DollarSign, 
  Shield, 
  Brain, 
  Users, 
  FileText, 
  Clock,
  Zap,
  Heart,
  CheckCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react'
import Link from 'next/link'

const Services = () => {
  const [activeTab, setActiveTab] = useState('common')

  const services = {
    common: [
      {
        icon: DollarSign,
        title: 'Revenue Cycle Management',
        description: 'Comprehensive medical billing services with AI-powered audit capabilities',
        features: ['Claims Processing', 'Error Detection', 'Revenue Optimization'],
        href: '/services/revenue-cycle-management'
      },
      {
        icon: Shield,
        title: 'HIPAA Compliance',
        description: 'Complete HIPAA compliance management and training solutions',
        features: ['Risk Assessment', 'Policy Development', 'Training Programs'],
        href: '/services/hipaa-readiness-audits'
      },
      {
        icon: Users,
        title: 'Patient Management',
        description: 'End-to-end patient engagement and portal management',
        features: ['Patient Portal', 'Appointment Scheduling', 'Communication Tools'],
        href: '/services/patient-management'
      },
      {
        icon: FileText,
        title: 'EHR Integration',
        description: 'Seamless integration with existing EHR systems',
        features: ['API Integration', 'Data Migration', 'Custom Workflows'],
        href: '/services/ehr-integration'
      }
    ],
    special: [
      {
        icon: Shield,
        title: 'OSHA Compliance',
        description: 'OSHA compliance consulting and mock inspections',
        features: ['Mock Inspections', 'Policy Manuals', 'Training Programs'],
        href: '/services/osha-compliance'
      },
      {
        icon: Users,
        title: 'Healthcare Staffing',
        description: 'Onsite and remote virtual assistant solutions',
        features: ['Global Talent Network', 'Vetting Process', '24/7 Support'],
        href: '/services/healthcare-staffing'
      },
      {
        icon: Clock,
        title: 'Credentialing Services',
        description: 'Provider credentialing and profile management',
        features: ['Application Processing', 'Verification Services', 'Renewal Management'],
        href: '/services/credentialing-services'
      },
      {
        icon: Heart,
        title: 'Telehealth Setup',
        description: 'Complete telehealth infrastructure and patient engagement',
        features: ['Platform Setup', 'Training Programs', 'Patient Onboarding'],
        href: '/services/telehealth-setup'
      }
    ],
    ai: [
      {
        icon: Brain,
        title: 'AI-Powered RCM',
        description: 'Intelligent revenue cycle management with predictive analytics',
        features: ['Predictive Analytics', 'Automated Processing', 'Real-time Insights'],
        href: '/services/ai-powered-solutions'
      },
      {
        icon: Zap,
        title: 'Generative AI Documentation',
        description: 'AI-powered clinical documentation improvement',
        features: ['Auto-Generation', 'Quality Assurance', 'Compliance Checks'],
        href: '/services/ai-powered-solutions'
      },
      {
        icon: Brain,
        title: 'NLP Chatbot',
        description: 'Intelligent chatbot for support and navigation',
        features: ['24/7 Support', 'Multi-language', 'Context Awareness'],
        href: '/services/nlp-chatbot'
      },
      {
        icon: CheckCircle,
        title: 'AI Workflow Automation',
        description: 'Automated workflows for financial and clinical processes',
        features: ['Process Automation', 'Error Reduction', 'Efficiency Gains'],
        href: '/services/workflow-automation'
      }
    ]
  }

  const tabs = [
    { id: 'common', name: 'Revenue Cycle Management', icon: DollarSign },
    { id: 'special', name: 'Compliance & Support Services', icon: Shield },
    { id: 'ai', name: 'AI-Powered Solutions', icon: Brain }
  ]

  return (
    <section id="services" className="section-padding bg-white">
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
            <Sparkles className="h-5 w-5 text-primary-600" />
            <span className="text-primary-700 font-medium">Our Services</span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight font-display">
            Comprehensive{' '}
            <span className="bg-gradient-to-r from-primary-600 via-teal-600 to-primary-700 bg-clip-text text-transparent">
              Healthcare Solutions
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed"
          >
            From AI-powered billing to comprehensive compliance management, we provide end-to-end solutions for modern healthcare providers.
          </motion.p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </motion.div>

        {/* Service Cards */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services[activeTab as keyof typeof services].map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-primary-200 hover:border-primary-300 transition-all duration-300 shadow-lg group relative h-[500px] flex flex-col"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="h-8 w-8 text-white" />
              </div>
              
              <div className="text-left flex-grow flex flex-col">
                <h3 className="text-xl font-bold text-gray-900 mb-4 font-display leading-tight">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 pl-0 line-clamp-3">{service.description}</p>
                
                <ul className="space-y-2 mb-6 pl-0 flex-grow">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center space-x-2 text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                <Link href={service.href} className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium text-sm group-hover:translate-x-1 transition-transform duration-200">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Healthcare Operations?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of healthcare providers who trust Synaptiq Health Solutions to streamline their operations and improve patient care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Get Started Today
              </Link>
              <Link href="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services
