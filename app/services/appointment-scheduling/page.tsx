'use client'

import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  Users, 
  CheckCircle, 
  Shield, 
  Zap,
  Star,
  MessageSquare,
  ArrowRight,
  Bell
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const AppointmentSchedulingPage = () => {
  const features = [
    {
      icon: Calendar,
      title: 'Smart Scheduling',
      description: 'Intelligent appointment scheduling that optimizes provider availability and patient preferences.',
      benefits: [
        'Automated availability management',
        'Patient preference matching',
        'Conflict resolution',
        'Real-time calendar sync'
      ]
    },
    {
      icon: Bell,
      title: 'Automated Reminders',
      description: 'Multi-channel appointment reminders to reduce no-shows and improve patient engagement.',
      benefits: [
        'SMS and email reminders',
        'Customizable reminder timing',
        'Confirmation requests',
        'No-show reduction'
      ]
    },
    {
      icon: Users,
      title: 'Patient Portal',
      description: 'Self-service patient portal for easy appointment booking and management.',
      benefits: [
        '24/7 online booking',
        'Patient self-service',
        'Mobile-friendly interface',
        'Integration with EHR'
      ]
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Secure appointment management that protects patient privacy and ensures compliance.',
      benefits: [
        'End-to-end encryption',
        'HIPAA compliance',
        'Audit trail maintenance',
        'Secure data transmission'
      ]
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Availability Setup',
      description: 'Configure provider schedules and availability preferences.',
      icon: Calendar
    },
    {
      step: '02',
      title: 'Patient Booking',
      description: 'Patients book appointments through portal or staff assistance.',
      icon: Users
    },
    {
      step: '03',
      title: 'Automated Reminders',
      description: 'System sends reminders and confirmations automatically.',
      icon: Bell
    },
    {
      step: '04',
      title: 'Integration & Sync',
      description: 'Seamless integration with EHR and practice management systems.',
      icon: Zap
    }
  ]

  const benefits = [
    {
      metric: '40%',
      label: 'Reduced No-Shows',
      description: 'Automated reminders and confirmations'
    },
    {
      metric: '60%',
      label: 'Time Savings',
      description: 'Automated scheduling and management'
    },
    {
      metric: '95%',
      label: 'Patient Satisfaction',
      description: 'Convenient online booking and reminders'
    },
    {
      metric: '24/7',
      label: 'Availability',
      description: 'Round-the-clock online booking'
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
              Appointment <span className="gradient-text">Scheduling</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Streamlined appointment scheduling with automated reminders, patient portal, 
              and intelligent optimization to maximize your practice's efficiency.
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
              Intelligent Scheduling Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Advanced appointment management that optimizes your schedule and improves patient experience.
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
              Streamlined Process
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple workflow that maximizes efficiency and patient satisfaction.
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
              Real results from healthcare providers using our appointment scheduling solutions.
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
              Ready to Optimize Your Scheduling?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of healthcare providers who have improved efficiency and patient satisfaction with intelligent scheduling.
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

export default AppointmentSchedulingPage
