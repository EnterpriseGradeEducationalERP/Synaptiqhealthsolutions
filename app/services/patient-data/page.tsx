'use client'

import { motion } from 'framer-motion'
import { 
  Users, 
  Shield, 
  Database, 
  CheckCircle, 
  Star,
  ArrowRight,
  BarChart3,
  Zap
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const PatientDataPage = () => {
  const features = [
    {
      icon: Users,
      title: 'Patient Portal',
      description: 'Secure patient portal for accessing medical records and managing appointments.',
      benefits: [
        '24/7 access to records',
        'Secure messaging',
        'Appointment management',
        'Prescription refills'
      ]
    },
    {
      icon: Shield,
      title: 'Data Security',
      description: 'HIPAA-compliant data protection with advanced encryption and access controls.',
      benefits: [
        'End-to-end encryption',
        'Role-based access',
        'Audit trail maintenance',
        'Data backup & recovery'
      ]
    },
    {
      icon: Database,
      title: 'Centralized Management',
      description: 'Unified patient data management across all systems and locations.',
      benefits: [
        'Single patient record',
        'Cross-system integration',
        'Real-time updates',
        'Data consistency'
      ]
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Advanced analytics for population health management and care optimization.',
      benefits: [
        'Population health insights',
        'Care quality metrics',
        'Risk stratification',
        'Performance reporting'
      ]
    }
  ]

  const benefits = [
    {
      metric: '100%',
      label: 'HIPAA Compliant',
      description: 'Full regulatory compliance'
    },
    {
      metric: '99.9%',
      label: 'Uptime',
      description: 'Reliable system availability'
    },
    {
      metric: '50%',
      label: 'Time Savings',
      description: 'Automated data management'
    },
    {
      metric: '95%',
      label: 'Patient Satisfaction',
      description: 'Improved patient experience'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-teal-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Patient <span className="gradient-text">Data Management</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Secure and compliant patient data management with advanced analytics 
              and patient portal capabilities for improved care delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Get Started
              </button>
              <button className="btn-secondary">
                Schedule Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Data Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Secure, compliant, and intelligent patient data management for modern healthcare.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card"
                >
                  <div className="flex items-center mb-6">
                    <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-xl mr-4">
                      <IconComponent className="h-8 w-8 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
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

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real results from healthcare providers using our patient data management solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card text-center"
              >
                <div className="text-4xl font-bold text-primary-600 mb-2">{benefit.metric}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.label}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Optimize Your Data Management?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of healthcare providers who have improved patient care with secure data management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-white">
                Get Started Today
              </button>
              <button className="btn-outline-white">
                Schedule Free Consultation
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default PatientDataPage
