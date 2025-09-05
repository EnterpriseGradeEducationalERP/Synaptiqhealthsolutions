'use client'

import { motion } from 'framer-motion'
import { 
  DollarSign, 
  FileText, 
  TrendingUp, 
  Shield, 
  Clock, 
  CheckCircle, 
  Sparkles, 
  BarChart3, 
  Zap, 
  Users, 
  Target,
  ArrowRight,
  Star
} from 'lucide-react'
import Link from 'next/link'

const Features = () => {
  const rcmServices = [
    {
      icon: DollarSign,
      title: 'Claims Processing',
      description: 'Automated claims submission with intelligent error detection and real-time status tracking',
      features: ['Smart Validation', 'Auto-Correction', 'Instant Feedback'],
      color: 'from-green-500 to-emerald-600',
      delay: 0.1
    },
    {
      icon: FileText,
      title: 'Medical Coding',
      description: 'AI-powered coding optimization with compliance checks and accuracy validation',
      features: ['ICD-10/CPT Codes', 'Compliance Alerts', 'Quality Assurance'],
      color: 'from-blue-500 to-cyan-600',
      delay: 0.2
    },
    {
      icon: TrendingUp,
      title: 'Revenue Optimization',
      description: 'Data-driven insights to maximize revenue and reduce claim denials',
      features: ['Predictive Analytics', 'Denial Prevention', 'Performance Metrics'],
      color: 'from-purple-500 to-violet-600',
      delay: 0.3
    },
    {
      icon: Shield,
      title: 'Compliance Management',
      description: 'HIPAA-compliant processes with automated audit trails and risk assessment',
      features: ['Regulatory Updates', 'Audit Reports', 'Risk Monitoring'],
      color: 'from-orange-500 to-red-600',
      delay: 0.4
    },
    {
      icon: Clock,
      title: 'Payment Posting',
      description: 'Streamlined payment processing with automated reconciliation and reporting',
      features: ['Auto-Posting', 'Reconciliation', 'Payment Analytics'],
      color: 'from-teal-500 to-green-600',
      delay: 0.5
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Comprehensive dashboards with actionable insights and performance tracking',
      features: ['Real-time Metrics', 'Custom Reports', 'Trend Analysis'],
      color: 'from-indigo-500 to-blue-600',
      delay: 0.6
    }
  ]

  const stats = [
    { number: '100%', label: 'Claims Acceptance Rate', icon: CheckCircle, color: 'text-green-500' },
    { number: '40%', label: 'Faster Processing Time', icon: Zap, color: 'text-blue-500' },
    { number: '100%', label: 'System Uptime', icon: Shield, color: 'text-purple-500' },
    { number: '24/7', label: 'Support Availability', icon: Users, color: 'text-orange-500' }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 via-white to-primary-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container-custom relative z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-100 to-teal-100 backdrop-blur-md rounded-full px-8 py-4 mb-8 border border-primary-200 shadow-lg"
          >
            <Sparkles className="h-6 w-6 text-primary-600" />
            <span className="text-primary-700 font-semibold text-lg">Why Choose Our RCM Solutions</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-5xl lg:text-6xl font-bold text-gray-900 mb-8 leading-tight font-display"
          >
            Advanced{' '}
            <span className="bg-gradient-to-r from-primary-600 via-teal-600 to-primary-700 bg-clip-text text-transparent">
              Revenue Cycle Management
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed"
          >
            Experience the future of healthcare revenue management with our comprehensive suite of AI-powered tools, 
            designed to maximize efficiency, reduce errors, and boost your bottom line.
          </motion.p>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-lg mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* RCM Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {rcmServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: service.delay }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group relative"
            >
              {/* Card Background with Gradient Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-teal-600 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col">
                {/* Icon Container */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`flex items-center justify-center w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl mx-auto mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300 flex-shrink-0`}
                >
                  <service.icon className="h-10 w-10 text-white" />
                </motion.div>

                {/* Content */}
                <div className="text-center mb-6 flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display group-hover:text-primary-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-6 flex-grow">
                  {service.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: service.delay + 0.1 + featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 text-sm text-gray-700"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-primary-500 to-teal-500 rounded-full flex-shrink-0" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Hover Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/5 to-teal-600/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-teal-600 rounded-3xl p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }}></div>
            </div>

            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
                className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border border-white/30"
              >
                <Star className="h-5 w-5 text-white" />
                <span className="text-white font-medium">Ready to Transform Your RCM?</span>
              </motion.div>
              
              <h3 className="text-3xl lg:text-4xl font-bold mb-6">
                Join Leading Healthcare Organizations
              </h3>
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                Experience unprecedented efficiency and revenue growth with our advanced RCM solutions.
              </p>
              
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="inline-flex items-center space-x-3 bg-white text-primary-600 hover:bg-gray-50 font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <span>Get Started Today</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.div>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
