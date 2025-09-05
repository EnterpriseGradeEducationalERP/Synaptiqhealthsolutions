'use client'

import { motion } from 'framer-motion'
import {
  Users,
  Globe,
  CheckCircle,
  Clock,
  Star,
  BarChart3,
  ArrowRight,
  Award,
  Zap,
  Shield,
  Briefcase,
  Heart
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const HealthcareStaffingPage = () => {
  const features = [
    {
      icon: Users,
      title: 'Comprehensive Staffing Solutions',
      description: 'Full-service healthcare staffing for all clinical and administrative positions.',
      benefits: [
        'Clinical staff recruitment',
        'Administrative personnel',
        'Specialty care providers',
        'Temporary and permanent placements'
      ]
    },
    {
      icon: Globe,
      title: 'Global Talent Network',
      description: 'Access to qualified healthcare professionals from around the world.',
      benefits: [
        'International recruitment',
        'Diverse talent pool',
        'Cultural competency',
        'Language proficiency'
      ]
    },
    {
      icon: Shield,
      title: 'Credentialing & Compliance',
      description: 'Thorough background checks and credential verification for all candidates.',
      benefits: [
        'License verification',
        'Background screening',
        'Compliance monitoring',
        'Ongoing credential management'
      ]
    },
    {
      icon: Zap,
      title: 'Rapid Placement',
      description: 'Quick turnaround times for urgent staffing needs and emergency coverage.',
      benefits: [
        '24/7 emergency staffing',
        'Same-day placements',
        'Flexible scheduling',
        'Immediate availability'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Needs Assessment',
      description: 'Evaluate staffing requirements and develop customized recruitment strategy.',
      icon: Briefcase
    },
    {
      step: '02',
      title: 'Talent Sourcing',
      description: 'Identify and recruit qualified candidates from our global network.',
      icon: Users
    },
    {
      step: '03',
      title: 'Screening & Verification',
      description: 'Comprehensive background checks and credential verification.',
      icon: Shield
    },
    {
      step: '04',
      title: 'Placement & Support',
      description: 'Successful placement with ongoing support and monitoring.',
      icon: Heart
    }
  ]

  const benefits = [
    {
      metric: '95%',
      label: 'Placement Success Rate',
      description: 'High success rate in matching candidates to positions'
    },
    {
      metric: '24hrs',
      label: 'Average Response Time',
      description: 'Quick response to urgent staffing needs'
    },
    {
      metric: '100%',
      label: 'Credentialed Staff',
      description: 'All candidates fully verified and compliant'
    },
    {
      metric: '50+',
      label: 'Specialties Covered',
      description: 'Comprehensive coverage across healthcare specialties'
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
              Healthcare <span className="gradient-text">Staffing Solutions</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Comprehensive healthcare staffing services that connect you with qualified,
              credentialed professionals to meet your staffing needs.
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
              Comprehensive Staffing Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              End-to-end healthcare staffing solutions designed to meet your unique needs.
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
              Our Staffing Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Streamlined process that ensures quality placements and ongoing support.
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
              Why Choose Our Staffing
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
              Ready to Find Your Perfect Staff?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of healthcare organizations who trust us with their staffing needs.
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

export default HealthcareStaffingPage
