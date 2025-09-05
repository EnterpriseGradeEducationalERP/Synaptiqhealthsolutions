'use client'

import { motion } from 'framer-motion'
import { AlertTriangle, Shield, Users, Target, CheckCircle, ArrowRight, Star, Award, Zap, TrendingUp, Database, Lock } from 'lucide-react'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const RiskIncidentResponsePage = () => {
  const features = [
    {
      icon: AlertTriangle,
      title: 'Real-time Risk Monitoring',
      description: 'Continuous monitoring and early warning systems for potential risks'
    },
    {
      icon: Shield,
      title: 'Incident Response Framework',
      description: 'Structured response protocols for various types of incidents'
    },
    {
      icon: Users,
      title: 'Crisis Management Teams',
      description: 'Trained response teams with clear roles and responsibilities'
    },
    {
      icon: Target,
      title: 'Risk Assessment Tools',
      description: 'Comprehensive risk evaluation and prioritization systems'
    },
    {
      icon: CheckCircle,
      title: 'Compliance & Reporting',
      description: 'Automated compliance tracking and incident reporting'
    },
    {
      icon: TrendingUp,
      title: 'Performance Analytics',
      description: 'Data-driven insights for risk mitigation and response improvement'
    }
  ]

  const riskCategories = [
    {
      category: 'Clinical Risks',
      risks: ['Patient Safety Incidents', 'Medical Errors', 'Infection Control', 'Medication Safety']
    },
    {
      category: 'Operational Risks',
      risks: ['System Failures', 'Staff Shortages', 'Equipment Malfunctions', 'Process Breakdowns']
    },
    {
      category: 'Cybersecurity Risks',
      risks: ['Data Breaches', 'Ransomware Attacks', 'Phishing Attempts', 'System Vulnerabilities']
    },
    {
      category: 'Compliance Risks',
      risks: ['Regulatory Violations', 'Audit Failures', 'Policy Non-compliance', 'Documentation Issues']
    }
  ]

  const benefits = [
    'Reduce incident response time by 65% with automated workflows',
    'Improve risk identification and prevention by 50%',
    'Ensure 100% compliance with incident reporting requirements',
    'Minimize financial losses and reputational damage',
    'Enhance staff safety and patient protection',
    'Build resilient healthcare operations with proactive risk management'
  ]

  const responseProcess = [
    {
      step: '01',
      title: 'Detection & Alert',
      description: 'Automated detection systems and immediate alert notifications'
    },
    {
      step: '02',
      title: 'Assessment & Classification',
      description: 'Rapid assessment and classification of incident severity and type'
    },
    {
      step: '03',
      title: 'Response Activation',
      description: 'Immediate activation of appropriate response protocols and teams'
    },
    {
      step: '04',
      title: 'Containment & Control',
      description: 'Swift containment measures to minimize impact and spread'
    },
    {
      step: '05',
      title: 'Recovery & Lessons Learned',
      description: 'Systematic recovery and comprehensive post-incident analysis'
    }
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-red-50 to-orange-100 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Risk & Incident{' '}
              <span className="text-red-600">Response</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Comprehensive risk management and incident response solutions that protect 
              your healthcare organization and ensure business continuity during crises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-red-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/demo"
                className="border-2 border-red-600 text-red-600 px-8 py-4 rounded-xl font-semibold hover:bg-red-50 transition-colors duration-300"
              >
                Request Demo
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Risk Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our risk management and incident response platform provides the tools and 
              framework needed to identify, assess, and respond to healthcare risks effectively.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Protect Your Organization
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Our comprehensive risk management solutions help healthcare organizations 
                build resilient operations and maintain continuity during challenging times.
              </p>
              <div className="grid grid-cols-1 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="text-center mb-6">
                  <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-10 h-10 text-red-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Risk Management Excellence
                  </h3>
                  <p className="text-gray-600">
                    Proven incident response outcomes
                  </p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Response Time</span>
                    <span className="font-semibold text-red-600">-65%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Risk Prevention</span>
                    <span className="font-semibold text-green-600">+50%</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Incident Resolution</span>
                    <span className="font-semibold text-red-600">98.7%</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Risk Categories Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Risk Coverage
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform addresses all types of healthcare risks, from clinical safety 
              to cybersecurity threats and operational challenges.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {riskCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-2xl border border-gray-100"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                  {category.category}
                </h3>
                <ul className="space-y-3">
                  {category.risks.map((risk, riskIndex) => (
                    <li key={riskIndex} className="flex items-center gap-2 text-gray-600">
                      <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                      <span className="text-sm">{risk}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Response Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Streamlined Response Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our systematic incident response methodology ensures rapid, effective, 
              and coordinated responses to any type of healthcare incident.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {responseProcess.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Strengthen Your Risk Management?
            </h2>
            <p className="text-xl text-red-100 mb-8 max-w-3xl mx-auto">
              Join healthcare organizations that have built resilient operations 
              with our comprehensive risk management and incident response solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-red-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-300 flex items-center justify-center gap-2"
              >
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/demo"
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-red-600 transition-colors duration-300"
              >
                Schedule Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default RiskIncidentResponsePage
