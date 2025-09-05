'use client'

import { motion } from 'framer-motion'
import { 
  Shield, 
  Award, 
  CheckCircle, 
  FileText, 
  Lock, 
  Users,
  Eye,
  EyeOff,
  Download,
  ExternalLink,
  Star,
  Zap,
  Target
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const CompliancePage = () => {
  const features = [
    {
      title: 'HIPAA Compliance',
      description: 'Complete HIPAA readiness and audit support',
      icon: Shield,
      color: 'from-primary-500 to-primary-600',
      features: ['Risk Assessment', 'Policy Development', 'Training Programs', 'Audit Support']
    },
    {
      title: 'OSHA Compliance',
      description: 'Workplace safety and health compliance',
      icon: Lock,
      color: 'from-primary-500 to-primary-600',
      features: ['Safety Protocols', 'Training Programs', 'Incident Reporting', 'Audit Support']
    },
    {
      title: 'SOC 2 Compliance',
      description: 'Security and availability compliance',
      icon: Target,
      color: 'from-primary-500 to-primary-600',
      features: ['Security Controls', 'Availability Monitoring', 'Risk Assessment', 'Audit Support']
    },
    {
      title: 'HITRUST Compliance',
      description: 'Healthcare industry security framework',
      icon: CheckCircle,
      color: 'from-primary-500 to-primary-600',
      features: ['Security Framework', 'Risk Assessment', 'Compliance Monitoring', 'Audit Support']
    }
  ]

  const complianceAreas = [
    {
      title: 'Data Privacy & Security',
      description: 'Comprehensive data protection measures ensuring patient privacy and information security.',
      icon: Eye,
      features: [
        'End-to-end encryption',
        'Access control systems',
        'Audit trail logging',
        'Data backup protocols',
        'Incident response plans',
        'Regular security assessments'
      ]
    },
    {
      title: 'Regulatory Compliance',
      description: 'Full compliance with healthcare regulations and industry standards.',
      icon: FileText,
      features: [
        'HIPAA Privacy Rule',
        'HIPAA Security Rule',
        'OSHA Standards',
        'State-specific regulations',
        'Industry best practices',
        'Regular compliance audits'
      ]
    },
    {
      title: 'Quality Assurance',
      description: 'Rigorous quality assurance processes ensuring reliable healthcare operations.',
      icon: CheckCircle,
      features: [
        'Quality management systems',
        'Performance monitoring',
        'Continuous improvement',
        'Risk assessment',
        'Documentation standards',
        'Training programs'
      ]
    }
  ]

  const trainingPrograms = [
    {
      title: 'HIPAA Training Program',
      duration: '2 hours',
      level: 'All Staff',
      description: 'Comprehensive HIPAA training covering privacy, security, and breach notification requirements.',
      modules: [
        'HIPAA Privacy Rule Overview',
        'Security Rule Implementation',
        'Breach Notification Procedures',
        'Patient Rights & Responsibilities',
        'Business Associate Agreements',
        'Compliance Monitoring'
      ]
    },
    {
      title: 'OSHA Safety Training',
      duration: '3 hours',
      level: 'Healthcare Staff',
      description: 'OSHA compliance training for healthcare workplace safety and hazard management.',
      modules: [
        'Bloodborne Pathogens',
        'Hazard Communication',
        'Emergency Procedures',
        'Personal Protective Equipment',
        'Workplace Safety Audits',
        'Incident Reporting'
      ]
    },
    {
      title: 'Data Security Training',
      duration: '1.5 hours',
      level: 'IT & Admin Staff',
      description: 'Specialized training on data security, access controls, and incident response.',
      modules: [
        'Data Classification',
        'Access Control Systems',
        'Encryption Standards',
        'Incident Response',
        'Security Best Practices',
        'Compliance Monitoring'
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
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
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight font-display">
              Healthcare{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-sky-700 bg-clip-text text-transparent">
                Compliance
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Maintaining the highest standards of compliance and security in healthcare technology. 
              Our certifications demonstrate our commitment to protecting patient data and ensuring 
              regulatory compliance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-display">
              Our Certifications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Industry-recognized certifications that validate our commitment to security, 
              compliance, and operational excellence.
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
                  className="card group hover:shadow-2xl"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center">
                      <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-200`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 font-display">
                          {feature.title}
                        </h3>
                        <p className="text-primary-600 font-medium">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Active
                      </span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 font-display">Key Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {feature.features.map((feat) => (
                        <div key={feat} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-primary-500 mr-2 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="text-sm text-gray-500">
                      Expires: 2025-12-31
                    </div>
                    <div className="flex space-x-2">
                      <button className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium">
                        <Download className="h-4 w-4 mr-1" />
                        Certificate
                      </button>
                      <button className="flex items-center text-primary-600 hover:text-primary-700 text-sm font-medium">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Verify
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Compliance Areas Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-display">
              Compliance Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive compliance coverage across all critical healthcare areas.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {complianceAreas.map((area, index) => {
              const IconComponent = area.icon
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card text-center group hover:shadow-2xl"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-primary-100 rounded-xl mb-6 mx-auto group-hover:bg-primary-600 transition-colors duration-200">
                    <IconComponent className="h-8 w-8 text-primary-600 group-hover:text-white transition-colors duration-200" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">
                    {area.title}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {area.description}
                  </p>
                  <div className="space-y-2">
                    {area.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-4 w-4 text-primary-500 mr-2 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Training Programs Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-display">
              Compliance Training Programs
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive training programs to ensure your team maintains compliance 
              and stays updated with regulatory requirements.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {trainingPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card group hover:shadow-2xl"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                      {program.duration}
                    </span>
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                      <Star className="h-5 w-5 text-primary-400" />
                      Certified
                    </span>
                  </div>
                  <Star className="h-5 w-5 text-yellow-400" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 font-display">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-6">
                  {program.description}
                </p>

                <div className="space-y-2 mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm font-display">Training Modules:</h4>
                  {program.modules.map((module) => (
                    <div key={module} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="h-4 w-4 text-primary-500 mr-2 flex-shrink-0" />
                      <span>{module}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full btn-secondary">
                  Enroll in Training
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance Dashboard Preview */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 font-display">
              Compliance Dashboard
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real-time monitoring and reporting of compliance status across all areas.
            </p>
          </motion.div>

          <div className="card p-8">
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              {[
                { label: 'HIPAA Status', value: 'Compliant', color: 'text-primary-600' },
                { label: 'OSHA Status', value: 'Compliant', color: 'text-primary-600' },
                { label: 'SOC 2 Status', value: 'Compliant', color: 'text-primary-600' },
                { label: 'HITRUST Status', value: 'Compliant', color: 'text-primary-600' }
              ].map((status, index) => (
                <motion.div
                  key={status.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {status.label}
                  </div>
                  <div className={`text-lg font-semibold ${status.color}`}>
                    {status.value}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-full flex items-center justify-center mr-4">
                  <Zap className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
              </div>
              <div className="space-y-3">
                {[
                  'Schedule Compliance Review',
                  'Download Policy Templates',
                  'Request Training Materials',
                  'Report Incident'
                ].map((action, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-primary-500 mr-3 flex-shrink-0" />
                    <span>{action}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white mb-6">
            Ready to Achieve Full Compliance?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Let our experts help you navigate the complex world of healthcare compliance with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-50">
              Get Started Today
            </a>
            <a href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default CompliancePage
