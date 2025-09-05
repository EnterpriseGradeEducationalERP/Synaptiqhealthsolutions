'use client'

import { motion } from 'framer-motion'
import { 
  Brain, 
  BarChart3, 
  TrendingUp, 
  CheckCircle, 
  Star,
  ArrowRight,
  Users,
  Shield
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const PredictiveAnalyticsPage = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Predictions',
      description: 'Advanced machine learning models that predict outcomes and optimize decisions.',
      benefits: [
        'Revenue forecasting',
        'Patient outcome prediction',
        'Resource optimization',
        'Risk assessment'
      ]
    },
    {
      icon: BarChart3,
      title: 'Data Analytics',
      description: 'Comprehensive data analysis and visualization for actionable insights.',
      benefits: [
        'Real-time dashboards',
        'Custom reporting',
        'Trend analysis',
        'Performance metrics'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Performance Optimization',
      description: 'Data-driven insights to improve operational efficiency and patient care.',
      benefits: [
        'Workflow optimization',
        'Staff scheduling',
        'Inventory management',
        'Quality improvement'
      ]
    },
    {
      icon: Shield,
      title: 'Risk Management',
      description: 'Predictive risk assessment and mitigation strategies.',
      benefits: [
        'Risk identification',
        'Early warning systems',
        'Compliance monitoring',
        'Fraud detection'
      ]
    }
  ]

  const benefits = [
    {
      metric: '30%',
      label: 'Revenue Increase',
      description: 'Optimized operations and billing'
    },
    {
      metric: '40%',
      label: 'Efficiency Gain',
      description: 'Streamlined workflows and processes'
    },
    {
      metric: '25%',
      label: 'Cost Reduction',
      description: 'Optimized resource allocation'
    },
    {
      metric: '95%',
      label: 'Accuracy Rate',
      description: 'High-precision predictions'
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
              Predictive{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-sky-700 bg-clip-text text-transparent">
                Analytics
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Advanced AI-powered predictive analytics to forecast outcomes, 
              optimize operations, and improve patient care through data-driven insights.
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
              Transform your healthcare data into actionable insights with AI-powered predictive analytics.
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

      {/* Benefits Section */}
      <section className="py-16 bg-white">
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
              Real results from healthcare providers using our predictive analytics solutions.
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
              Ready to Predict the Future?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of healthcare providers who have transformed their operations with predictive analytics.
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

export default PredictiveAnalyticsPage
