'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Bot, Brain, Zap, Users, Clock, CheckCircle, ArrowRight, Smartphone, Monitor, Database, Shield, Globe, MessageSquare } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const NLPChatbotPage = () => {
  const features = [
    {
      icon: Brain,
      title: 'Natural Language Processing',
      description: 'Advanced NLP capabilities to understand and respond to complex healthcare queries.'
    },
    {
      icon: Globe,
      title: 'Multi-language Support',
      description: 'Support for multiple languages to serve diverse patient populations.'
    },
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Round-the-clock support for patients and healthcare staff.'
    },
    {
      icon: Shield,
      title: 'HIPAA Compliant',
      description: 'Secure and compliant chatbot solutions that protect patient privacy.'
    }
  ]

  const benefits = [
    'Reduce support ticket volume by up to 60%',
    'Provide instant responses to common queries',
    'Improve patient satisfaction and engagement',
    'Free up staff for complex patient care tasks',
    'Multi-language support for diverse populations',
    'Seamless integration with existing systems'
  ]

  const useCases = [
    {
      title: 'Patient Support',
      description: 'Answer appointment questions, provide directions, and handle basic patient inquiries.'
    },
    {
      title: 'Administrative Assistance',
      description: 'Help with insurance verification, billing questions, and administrative tasks.'
    },
    {
      title: 'Staff Support',
      description: 'Assist healthcare staff with quick information retrieval and task automation.'
    },
    {
      title: 'Emergency Triage',
      description: 'Provide initial assessment and direct patients to appropriate care levels.'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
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
              <MessageSquare className="h-10 w-10 text-primary-600" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              NLP <span className="gradient-text">Chatbot Support</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Advanced AI-powered chatbots that provide intelligent, conversational support 
              for patients and healthcare staff 24/7.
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
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Intelligent Conversational AI
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our NLP-powered chatbots understand context, learn from interactions, 
              and provide personalized healthcare support.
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
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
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
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Why Choose Our NLP Chatbot?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our intelligent chatbot solutions are designed to enhance patient experience 
                while reducing administrative burden on healthcare staff.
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
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Chatbot Performance</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Response Time</span>
                  <span className="text-2xl font-bold text-primary-600">&lt;2s</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Accuracy Rate</span>
                  <span className="text-2xl font-bold text-primary-600">95%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Support Reduction</span>
                  <span className="text-2xl font-bold text-primary-600">60%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Patient Satisfaction</span>
                  <span className="text-2xl font-bold text-primary-600">92%</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Healthcare Use Cases
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our NLP chatbot solutions are designed to address specific healthcare challenges 
              and improve operational efficiency.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="card"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {useCase.title}
                </h3>
                <p className="text-gray-600">
                  {useCase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Implement AI Chatbot Support?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Join healthcare providers who have transformed patient support with our 
            intelligent NLP chatbot solutions.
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

export default NLPChatbotPage
