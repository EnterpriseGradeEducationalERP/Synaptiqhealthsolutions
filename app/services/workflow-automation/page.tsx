'use client'

import { motion } from 'framer-motion'
import { 
  Zap, 
  CheckCircle, 
  ArrowRight, 
  Brain, 
  TrendingUp, 
  Clock,
  BarChart3,
  Settings,
  Cpu,
  Workflow
} from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const WorkflowAutomationPage = () => {
  const features = [
    {
      icon: Workflow,
      title: 'Process Automation',
      description: 'Automate repetitive tasks and workflows to increase efficiency and reduce errors.'
    },
    {
      icon: Settings,
      title: 'Task Optimization',
      description: 'Intelligent task prioritization and resource allocation for optimal performance.'
    },
    {
      icon: Cpu,
      title: 'Integration APIs',
      description: 'Seamless integration with existing healthcare systems and third-party applications.'
    },
    {
      icon: Brain,
      title: 'Custom Workflows',
      description: 'Tailored workflow automation designed specifically for your healthcare facility.'
    }
  ]

  const benefits = [
    'Reduce administrative workload by up to 70%',
    'Improve accuracy and eliminate manual errors',
    'Accelerate patient care delivery',
    'Enhance staff productivity and satisfaction',
    'Real-time monitoring and analytics',
    'Scalable solutions for growing practices'
  ]

  const automationAreas = [
    {
      title: 'Patient Scheduling',
      description: 'Automated appointment booking, reminders, and rescheduling with intelligent conflict resolution.'
    },
    {
      title: 'Claims Processing',
      description: 'AI-powered claims submission, validation, and follow-up to maximize reimbursement.'
    },
    {
      title: 'Documentation',
      description: 'Automated clinical documentation with natural language processing and voice recognition.'
    },
    {
      title: 'Inventory Management',
      description: 'Smart inventory tracking and automated reordering for medical supplies and equipment.'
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
            <div className="flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mx-auto mb-6">
              <Zap className="h-10 w-10 text-primary-600" />
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight font-display">
              Workflow{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-sky-700 bg-clip-text text-transparent">
                Automation
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Transform your healthcare operations with intelligent workflow automation that 
              streamlines processes, reduces errors, and enhances patient care delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary">
                Get Free Consultation
              </Link>
              <Link href="/demo" className="btn-secondary">
                Request Demo
              </Link>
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
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-display">
              Intelligent Automation Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI-powered workflow automation covers every aspect of healthcare operations, 
              from patient care to administrative tasks.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className="card text-center"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-xl mx-auto mb-6">
                    <IconComponent className="h-8 w-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-display">
                Why Choose AI Workflow Automation?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our intelligent automation solutions are designed to transform your healthcare 
                operations while maintaining the highest standards of care and compliance.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.li
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-gradient-to-br from-primary-50 to-teal-50 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6 font-display">Automation Impact</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Time Savings</span>
                  <span className="text-2xl font-bold text-primary-600">70%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Error Reduction</span>
                  <span className="text-2xl font-bold text-primary-600">85%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Productivity Boost</span>
                  <span className="text-2xl font-bold text-primary-600">60%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Cost Reduction</span>
                  <span className="text-2xl font-bold text-primary-600">40%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Automation Areas Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-display">
              Automation Areas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI automation solutions can be applied across various healthcare operations 
              to improve efficiency and patient outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {automationAreas.map((area, index) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="card"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">
                  {area.title}
                </h3>
                <p className="text-gray-600">
                  {area.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 font-display">
            Ready to Automate Your Healthcare Workflows?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Join leading healthcare providers who have transformed their operations 
            with our intelligent workflow automation solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-50">
              Get Started Today
            </Link>
            <Link href="/services" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
              View All Services
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  )
}

export default WorkflowAutomationPage
