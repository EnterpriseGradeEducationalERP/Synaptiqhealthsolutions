'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, X } from 'lucide-react'
import Link from 'next/link'

const SERVICES = [
  {
    key: 'rcm',
    title: 'Revenue Cycle Management',
    items: [
      { name: 'Eligibility & Benefits Verification', path: '/services/eligibility-benefits-verification' },
      { name: 'Medical Coding & Charge Entry', path: '/services/medical-coding-charge-entry' },
      { name: 'Claims Scrubbing & Submission', path: '/services/claims-scrubbing-submission' },
      { name: 'AR Follow-up & Denial Management', path: '/services/ar-followup-denial-management' },
      { name: 'Payment Posting & Reconciliation', path: '/services/payment-posting-reconciliation' },
      { name: 'Reporting & Analytics', path: '/services/reporting-analytics' }
    ]
  },
  {
    key: 'ops',
    title: 'Operations & Compliance',
    items: [
      { name: 'SOP Design & Documentation', path: '/services/sop-design-documentation' },
      { name: 'HIPAA Readiness & Audits', path: '/services/hipaa-readiness-audits' },
      { name: 'Quality Assurance Programs', path: '/services/quality-assurance-programs' },
      { name: 'Training & Onboarding Playbooks', path: '/services/training-onboarding-playbooks' },
      { name: 'Policy Management & Governance', path: '/services/policy-management-governance' },
      { name: 'Risk & Incident Response', path: '/services/risk-incident-response' }
    ]
  },
  {
    key: 'ai',
    title: 'AI & Automation',
    items: [
      { name: 'Intake Bots & Triage Assist', path: '/services/intake-bots-triage-assist' },
      { name: 'NLP Chatbot Support', path: '/services/nlp-chatbot' },
      { name: 'AI Data Aggregation', path: '/services/ai-data-aggregation' },
      { name: 'Predictive Analytics', path: '/services/predictive-analytics' },
      { name: 'Workflow Automation', path: '/services/workflow-automation' },
      { name: 'AI Solutions', path: '/services/ai' }
    ]
  },
  {
    key: 'staff',
    title: 'Staffing Solutions',
    items: [
      { name: 'On-Demand Specialists', path: '/services/on-demand-specialists' },
      { name: 'Healthcare Staffing', path: '/services/healthcare-staffing' },
      { name: 'Staff Solutions', path: '/services/staff' },
      { name: 'Patient Access', path: '/services/patient-access' },
      { name: 'Patient Data Management', path: '/services/patient-data' },
      { name: 'EHR Integration', path: '/services/ehr-integration' }
    ]
  }
]

interface Service {
  key: string
  title: string
  items: { name: string; path: string }[]
}

interface MegaMenuProps {
  isOpen: boolean
  onClose: () => void
  onNavigate?: (link: string) => void
}

export const MegaMenu = ({ isOpen, onClose, onNavigate }: MegaMenuProps) => {
  const [activeService, setActiveService] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [mobileOpenService, setMobileOpenService] = useState<number | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const firstServiceRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (isOpen && firstServiceRef.current) {
      firstServiceRef.current.focus()
    }
  }, [isOpen])

  const handleKeyDown = useCallback((event: React.KeyboardEvent, serviceIndex: number) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        const nextIndex = (serviceIndex + 1) % SERVICES.length
        setActiveService(nextIndex)
        break
      case 'ArrowUp':
        event.preventDefault()
        const prevIndex = serviceIndex === 0 ? SERVICES.length - 1 : serviceIndex - 1
        setActiveService(prevIndex)
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        setActiveService(serviceIndex)
        break
      case 'Escape':
        onClose()
        break
    }
  }, [onClose])

  const handleServiceClick = (serviceIndex: number) => {
    setActiveService(serviceIndex)
    if (isMobile) {
      setMobileOpenService(mobileOpenService === serviceIndex ? null : serviceIndex)
    }
  }

  if (!isOpen) return null

  return (
    <motion.div
      ref={menuRef}
      className="mega-menu fixed top-20 left-0 right-0 z-[9999] w-full"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      onMouseLeave={onClose}
    >
      <div className="bg-white border-t border-gray-200 shadow-2xl">
        <div className="px-8 py-6">
          <div className="max-w-7xl mx-auto">
            {/* Desktop Layout */}
            <div className="hidden lg:grid lg:grid-cols-[280px_1fr] gap-8">
              {/* Left Column - Main Services */}
              <div className="space-y-2">
                {SERVICES.map((service, index) => (
                  <button
                    key={service.key}
                    ref={index === 0 ? firstServiceRef : undefined}
                    onClick={() => handleServiceClick(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 ${
                      activeService === index
                        ? 'bg-primary-50 text-primary-700 font-semibold border-l-4 border-primary-600'
                        : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                    role="menuitem"
                    aria-current={activeService === index ? 'page' : undefined}
                  >
                    <div className="flex items-center justify-between">
                      <span>{service.title}</span>
                      <ChevronRight className="h-4 w-4" />
                    </div>
                  </button>
                ))}
              </div>

              {/* Right Panel - Sub-services */}
              <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        {SERVICES[activeService].title}
                      </h3>
                      <p className="text-gray-600">
                        Comprehensive solutions to optimize your {SERVICES[activeService].title.toLowerCase()} operations.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {SERVICES[activeService].items.map((item, index) => (
                        <Link
                          key={item.name}
                          href={item.path}
                          className="group p-4 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-200"
                          onClick={onClose}
                        >
                          <h4 className="font-semibold text-gray-900 group-hover:text-primary-700 mb-2">
                            {item.name}
                          </h4>
                          <p className="text-sm text-gray-600 group-hover:text-primary-600">
                            Learn more about our {item.name.toLowerCase()} services
                          </p>
                        </Link>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-gray-200">
                      <Link
                        href={`/services/${SERVICES[activeService].key}`}
                        className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold"
                        onClick={onClose}
                      >
                        View all {SERVICES[activeService].title} services
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Layout */}
            <div className="lg:hidden space-y-4">
              {SERVICES.map((service, index) => (
                <div key={service.key} className="border border-gray-200 rounded-lg">
                  <button
                    onClick={() => handleServiceClick(index)}
                    className="w-full text-left px-4 py-3 flex items-center justify-between text-gray-700 hover:bg-gray-50"
                    aria-expanded={mobileOpenService === index}
                  >
                    <span className="font-medium">{service.title}</span>
                    <ChevronRight 
                      className={`h-4 w-4 transition-transform duration-200 ${
                        mobileOpenService === index ? 'rotate-90' : ''
                      }`}
                    />
                  </button>
                  
                  <AnimatePresence>
                    {mobileOpenService === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 space-y-2">
                          {service.items.map((item) => (
                            <Link
                              key={item.name}
                              href={item.path}
                              className="block px-3 py-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"
                              onClick={onClose}
                            >
                              {item.name}
                            </Link>
                          ))}
                          <div className="pt-2 border-t border-gray-200">
                            <Link
                              href={`/services/${service.key}`}
                              className="block px-3 py-2 text-primary-600 hover:text-primary-700 font-medium"
                              onClick={onClose}
                            >
                              View all {service.title} services
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default MegaMenu
