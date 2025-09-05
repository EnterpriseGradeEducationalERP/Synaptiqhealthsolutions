'use client'

import { motion } from 'framer-motion'
import {
  Shield,
  FileText,
  CheckCircle,
  Clock,
  Star,
  BarChart3,
  ArrowRight,
  Award,
  Zap,
  Users,
  Briefcase,
  Database
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const ProviderCredentialingPage = () => {
  const features = [
    {
      icon: Shield,
      title: 'Comprehensive Credentialing',
      description: 'Complete provider credentialing services for all healthcare specialties and practice types.',
      benefits: [
        'License verification',
        'Education verification',
        'Work history verification',
        'Malpractice history review'
      ]
    },
    {
      icon: FileText,
      title: 'Documentation Management',
      description: 'Centralized management of all credentialing documents and compliance requirements.',
      benefits: [
        'Digital document storage',
        'Automated renewal tracking',
        'Compliance monitoring',
        'Audit-ready documentation'
      ]
    },
    {
      icon: Zap,
      title: 'Rapid Processing',
      description: 'Expedited credentialing services to get providers onboarded quickly.',
      benefits: [
        'Fast-track processing',
        'Priority handling',
        'Real-time updates',
        'Status tracking'
      ]
    },
    {
      icon: Database,
      title: 'Centralized Database',
      description: 'Comprehensive provider database with real-time updates and verification.',
      benefits: [
        'Centralized records',
        'Real-time updates',
        'Cross-reference verification',
        'Historical tracking'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Application Review',
      description: 'Comprehensive review of provider applications and initial documentation.',
      icon: FileText
    },
    {
      step: '02',
      title: 'Verification Process',
      description: 'Thorough verification of licenses, education, and work history.',
      icon: Shield
    },
    {
      step: '03',
      title: 'Committee Review',
      description: 'Peer review and committee approval process for credentialing.',
      icon: Users
    },
    {
      step: '04',
      title: 'Approval & Monitoring',
      description: 'Final approval and ongoing monitoring of credentials.',
      icon: Award
    }
  ]

  const benefits = [
    {
      metric: '99.9%',
      label: 'Accuracy Rate',
      description: 'High accuracy in credential verification'
    },
    {
      metric: '30%',
      label: 'Faster Processing',
      description: 'Reduced credentialing time compared to industry average'
    },
    {
      metric: '100%',
      label: 'Compliance Rate',
      description: 'Full compliance with regulatory requirements'
    },
    {
      metric: '24/7',
      label: 'Status Tracking',
      description: 'Real-time status updates and monitoring'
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
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 font-display">
              Provider{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-sky-700 bg-clip-text text-transparent">
                Credentialing
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Comprehensive provider credentialing services that ensure quality care
              and regulatory compliance for your healthcare organization.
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
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-display">
              Key Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              End-to-end provider credentialing solutions designed for accuracy and efficiency.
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
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-display">
              Credentialing Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Streamlined process that ensures thorough verification and compliance.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => {
              const IconComponent = step.icon
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card text-center"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-xl mb-6 mx-auto">
                    <IconComponent className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="text-2xl font-bold text-primary-600 mb-2">{step.step}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 font-display">
              Benefits
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Proven results and exceptional service that healthcare organizations trust.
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2 font-display">{benefit.label}</h3>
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
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 font-display">
              Ready to Streamline Credentialing?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of healthcare organizations who trust us with their provider credentialing needs.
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

export default ProviderCredentialingPage
