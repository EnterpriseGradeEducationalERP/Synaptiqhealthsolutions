'use client'

import { motion } from 'framer-motion'
import {
  Database,
  Brain,
  CheckCircle,
  Clock,
  Star,
  BarChart3,
  ArrowRight,
  Award,
  Zap,
  Shield,
  Network,
  PieChart
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const AiDataAggregationPage = () => {
  const features = [
    {
      icon: Database,
      title: 'Multi-Source Data Integration',
      description: 'Seamless integration of data from multiple healthcare systems and sources.',
      benefits: [
        'EHR system integration',
        'Lab data aggregation',
        'Claims data processing',
        'Patient portal data'
      ]
    },
    {
      icon: Brain,
      title: 'AI-Powered Analytics',
      description: 'Intelligent algorithms that analyze and extract insights from aggregated data.',
      benefits: [
        'Pattern recognition',
        'Predictive modeling',
        'Trend analysis',
        'Anomaly detection'
      ]
    },
    {
      icon: Shield,
      title: 'Secure Data Processing',
      description: 'HIPAA-compliant data handling with advanced security and encryption.',
      benefits: [
        'End-to-end encryption',
        'Access controls',
        'Audit trails',
        'Compliance monitoring'
      ]
    },
    {
      icon: Zap,
      title: 'Real-Time Processing',
      description: 'Instant data aggregation and analysis for timely decision-making.',
      benefits: [
        'Live data feeds',
        'Real-time dashboards',
        'Automated alerts',
        'Instant reporting'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Data Collection',
      description: 'Automated collection of data from multiple healthcare sources and systems.',
      icon: Database
    },
    {
      step: '02',
      title: 'Data Processing',
      description: 'AI-powered cleaning, normalization, and validation of collected data.',
      icon: Brain
    },
    {
      step: '03',
      title: 'Analysis & Insights',
      description: 'Advanced analytics to extract meaningful insights and patterns.',
      icon: BarChart3
    },
    {
      step: '04',
      title: 'Reporting & Action',
      description: 'Comprehensive reporting and actionable recommendations.',
      icon: PieChart
    }
  ]

  const benefits = [
    {
      metric: '90%',
      label: 'Data Accuracy',
      description: 'High accuracy in data aggregation and processing'
    },
    {
      metric: '60%',
      label: 'Time Savings',
      description: 'Reduced time for data collection and analysis'
    },
    {
      metric: '100%',
      label: 'Compliance Rate',
      description: 'Full HIPAA compliance in data handling'
    },
    {
      metric: 'Real-time',
      label: 'Processing Speed',
      description: 'Instant data processing and insights'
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
              AI <span className="gradient-text">Data Aggregation</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Intelligent data aggregation that transforms scattered healthcare information
              into actionable insights for better decision-making.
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
              Intelligent Data Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              AI-powered data aggregation that brings together information from multiple sources for comprehensive insights.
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

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Data Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Intelligent workflow that transforms raw data into actionable insights.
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
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">{step.title}</h3>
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
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Proven Results
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real results from healthcare organizations using our AI data aggregation solutions.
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
              Ready to Transform Your Data?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of healthcare organizations who have unlocked the power of AI-driven data aggregation.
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

export default AiDataAggregationPage
