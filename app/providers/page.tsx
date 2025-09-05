'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  TrendingUp, 
  Users, 
  Shield, 
  Clock, 
  DollarSign, 
  CheckCircle,
  Star,
  ArrowRight,
  Play,
  FileText,
  BarChart3,
  Zap,
  Sparkles
} from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const ProvidersPage = () => {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -100])
  const y2 = useTransform(scrollY, [0, 300], [0, 100])
  const y3 = useTransform(scrollY, [0, 300], [0, -50])
  const opacity = useTransform(scrollY, [0, 200], [1, 0.3])

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Increased Revenue',
      description: 'Average 25% increase in collections through AI-powered RCM optimization.',
      metric: '25%'
    },
    {
      icon: Clock,
      title: 'Time Savings',
      description: 'Reduce administrative workload by 40% with automated workflows.',
      metric: '40%'
    },
    {
      icon: Shield,
      title: 'Compliance Assurance',
      description: '100% HIPAA compliance with automated audit trails and monitoring.',
      metric: '100%'
    },
    {
      icon: Users,
      title: 'Patient Satisfaction',
      description: 'Improve patient experience with streamlined processes and better communication.',
      metric: '95%'
    }
  ]

  const caseStudies = [
    {
      title: 'Multi-Specialty Practice',
      specialty: 'Cardiology & Orthopedics',
      challenge: 'High claim denial rates and manual billing processes',
      solution: 'Implemented AI-powered RCM with automated coding assistance',
      results: [
        'Reduced claim denials by 60%',
        'Increased collections by 35%',
        'Reduced billing staff workload by 50%',
        'Improved patient satisfaction scores'
      ],
      image: '/images/Cardiology & Orthopedics.png'
    },
    {
      title: 'Rural Healthcare Network',
      specialty: 'Primary Care & Pediatrics',
      challenge: 'Limited resources and compliance concerns',
      solution: 'Comprehensive compliance management with telehealth integration',
      results: [
        'Achieved full HIPAA compliance',
        'Expanded patient reach by 200%',
        'Reduced operational costs by 30%',
        'Improved care coordination'
      ],
      image: '/images/Primary Care & Pediatrics.png'
    },
    {
      title: 'Specialized Surgery Center',
      specialty: 'Ambulatory Surgery',
      challenge: 'Complex billing requirements and revenue cycle inefficiencies',
      solution: 'Specialized surgical billing with predictive analytics',
      results: [
        'Optimized surgical coding accuracy',
        'Increased revenue per case by 25%',
        'Reduced claim processing time by 70%',
        'Enhanced pre-authorization success rate'
      ],
      image: '/images/Ambulatory Surgery.png'
    }
  ]



  const features = [
    {
      icon: BarChart3,
      title: 'Revenue Analytics',
      description: 'Advanced analytics to identify revenue opportunities and optimize collections.'
    },
    {
      icon: Shield,
      title: 'Compliance Management',
      description: 'Automated compliance monitoring and audit preparation for peace of mind.'
    },
    {
      icon: Users,
      title: 'Staff Optimization',
      description: 'AI-powered staffing recommendations and workflow automation.'
    },
    {
      icon: Zap,
      title: 'Integration Ready',
      description: 'Seamless integration with existing EHR and practice management systems.'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-sky-300/30 to-blue-300/30 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-r from-blue-300/30 to-sky-300/30 rounded-full blur-3xl"
      />
      <motion.div 
        style={{ y: y3 }}
        className="absolute bottom-40 left-1/4 w-80 h-80 bg-gradient-to-r from-sky-200/30 to-blue-200/30 rounded-full blur-3xl"
      />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-sky-300/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <Header />
      
      {/* Hero Section with Parallax */}
      <section className="relative pt-32 pb-20 min-h-screen flex items-center">
        <motion.div 
          style={{ opacity }}
          className="container-custom relative z-10"
        >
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
              className="inline-flex items-center space-x-2 bg-sky-100/80 backdrop-blur-md rounded-full px-6 py-3 mb-8 border border-sky-200"
            >
              <Sparkles className="h-5 w-5 text-sky-600" />
              <span className="text-sky-700 font-medium">For Healthcare Providers</span>
            </motion.div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight font-display">
              For{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-sky-700 bg-clip-text text-transparent">
                Healthcare Providers
              </span>
            </h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed"
            >
              Transform your practice with AI-powered healthcare management solutions. 
              Increase revenue, reduce costs, and improve patient outcomes.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <button className="group relative px-8 py-4 bg-gradient-to-r from-sky-600 to-blue-600 text-white font-semibold rounded-xl hover:from-sky-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="relative z-10 flex items-center">
                  Schedule Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-sky-700 to-blue-700 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
              
              <button className="group relative px-8 py-4 bg-white/80 backdrop-blur-md text-gray-700 font-semibold rounded-xl hover:bg-white transition-all duration-300 border border-sky-200 hover:border-sky-300">
                <span className="relative z-10 flex items-center">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Overview
                </span>
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Proven Results for Healthcare Providers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join hundreds of healthcare providers who have transformed their practices with our solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-sky-200 hover:border-sky-300 transition-all duration-300 shadow-lg text-center"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-600 to-blue-600 rounded-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 font-display">{benefit.title}</h3>
                  <p className="text-gray-600 mb-4">{benefit.description}</p>
                  <div className="text-3xl font-bold text-sky-600">{benefit.metric}</div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 bg-white relative">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from healthcare providers who have implemented our solutions.
            </p>
          </motion.div>

          <div className="space-y-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-sky-200 hover:border-sky-300 transition-all duration-300 shadow-lg"
              >
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="px-3 py-1 bg-sky-100 text-sky-600 rounded-full text-sm font-medium">
                        {study.specialty}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 font-display">{study.title}</h3>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Challenge</h4>
                        <p className="text-gray-600">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Solution</h4>
                        <p className="text-gray-600">{study.solution}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Results</h4>
                        <ul className="space-y-2">
                          {study.results.map((result, idx) => (
                            <li key={idx} className="flex items-center space-x-2 text-gray-600">
                              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-100 rounded-2xl p-6 flex items-center justify-center overflow-hidden">
                    <img 
                      src={study.image} 
                      alt={`${study.specialty} Case Study`} 
                      className="w-full h-auto max-h-96 object-contain rounded-xl"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        const fallback = target.nextElementSibling as HTMLElement;
                        if (target && fallback) {
                          target.style.display = 'none';
                          fallback.style.display = 'flex';
                        }
                      }}
                    />
                    <div className="hidden items-center justify-center w-full h-80 text-gray-500">
                      <div className="text-center">
                        <FileText className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                        <p className="text-lg font-medium">{study.specialty} Case Study</p>
                        <p className="text-sm text-gray-400">Image not available</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>



      {/* Features Section */}
      <section className="py-20 bg-white relative">
        <motion.div 
          style={{ y: y2 }}
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-display">
              Built for Healthcare Providers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions designed specifically for healthcare practices.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-md rounded-2xl p-8 border border-sky-200 hover:border-sky-300 transition-all duration-300 shadow-lg text-center"
                >
                  <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-sky-600 to-blue-600 rounded-2xl mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 font-display">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-sky-600 to-blue-600 relative">
        <motion.div 
          style={{ y: y3 }}
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        />
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 font-display">
              Ready to Transform Your Practice?
            </h2>
            <p className="text-xl text-sky-100 mb-8 max-w-3xl mx-auto">
              Join hundreds of healthcare providers who have already improved their operations, 
              increased revenue, and enhanced patient care with our solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="group relative px-8 py-4 bg-white text-sky-600 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-2xl">
                <span className="relative z-10 flex items-center">
                  Schedule Free Demo
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="group relative px-8 py-4 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl hover:bg-white hover:text-sky-600 transition-all duration-300 border border-white/20 hover:border-white">
                <span className="relative z-10 flex items-center">
                  Download Case Study
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default ProvidersPage
