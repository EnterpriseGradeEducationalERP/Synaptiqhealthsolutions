'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  FileText, 
  CheckCircle, 
  Star,
  ArrowRight,
  Users,
  BarChart3,
  Zap
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const OSHACompliancePage = () => {
  const features = [
    {
      icon: Shield,
      title: 'Compliance Assessment',
      description: 'Comprehensive OSHA compliance evaluation and risk assessment.',
      benefits: [
        'Workplace safety audits',
        'Risk identification',
        'Compliance gap analysis',
        'Remediation planning'
      ]
    },
    {
      icon: FileText,
      title: 'Documentation & Training',
      description: 'Complete OSHA documentation and staff training programs.',
      benefits: [
        'Safety manuals creation',
        'Training program development',
        'Incident reporting systems',
        'Compliance documentation'
      ]
    },
    {
      icon: Users,
      title: 'Staff Training',
      description: 'Comprehensive safety training for all healthcare staff.',
      benefits: [
        'OSHA safety training',
        'Bloodborne pathogen training',
        'Emergency response training',
        'Ongoing education'
      ]
    },
    {
      icon: BarChart3,
      title: 'Monitoring & Reporting',
      description: 'Continuous monitoring and reporting for ongoing compliance.',
      benefits: [
        'Compliance tracking',
        'Incident reporting',
        'Performance metrics',
        'Audit preparation'
      ]
    }
  ]

  const benefits = [
    {
      metric: '100%',
      label: 'Compliance Rate',
      description: 'Full OSHA compliance'
    },
    {
      metric: '50%',
      label: 'Risk Reduction',
      description: 'Reduced workplace incidents'
    },
    {
      metric: '24/7',
      label: 'Support',
      description: 'Round-the-clock compliance support'
    },
    {
      metric: '0',
      label: 'OSHA Violations',
      description: 'Zero compliance violations'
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
              OSHA <span className="gradient-text">Compliance Consulting</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Comprehensive OSHA compliance solutions to ensure workplace safety 
              and regulatory adherence for healthcare organizations.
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
              Comprehensive Compliance Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Complete OSHA compliance services to protect your staff and organization.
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
              Real results from healthcare organizations using our OSHA compliance services.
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
              Ready to Ensure OSHA Compliance?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of healthcare organizations who have achieved full OSHA compliance with our expert guidance.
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

export default OSHACompliancePage
