'use client'

import { motion } from 'framer-motion'
import { Users, DollarSign, Shield, Clock, TrendingUp } from 'lucide-react'

const Stats = () => {
  const stats = [
    {
      icon: Users,
      value: '500+',
      label: 'Healthcare Providers',
      color: 'text-blue-500'
    },
    {
      icon: DollarSign,
      value: '$50M+',
      label: 'Revenue Processed',
      color: 'text-green-500'
    },
    {
      icon: Shield,
      value: '99.9%',
      label: 'Compliance Rate',
      color: 'text-purple-500'
    },
    {
      icon: Clock,
      value: '24/7',
      label: 'Support Available',
      color: 'text-orange-500'
    }
  ]

  return (
    <section className="section-padding bg-primary-600">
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
            <TrendingUp className="h-5 w-5 text-primary-600" />
            <span className="text-primary-700 font-medium">Our Impact</span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary-100 mb-8 leading-tight font-display">
            Transforming{' '}
            <span className="bg-gradient-to-r from-primary-200 via-teal-200 to-primary-300 bg-clip-text text-transparent">
              Healthcare
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-primary-100 text-lg max-w-2xl mx-auto mb-16 leading-relaxed"
          >
            See the numbers that demonstrate our commitment to revolutionizing healthcare management.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-600 to-blue-600 rounded-2xl mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <stat.icon className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-primary-100 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
