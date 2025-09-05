'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Menu, X, ChevronDown
} from 'lucide-react'
import Link from 'next/link'
import MegaMenu from './MegaMenu'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services', hasMegaMenu: true },
    { name: 'About', href: '/about' },
    { name: 'For Providers', href: '/providers' },
    { name: 'Technology', href: '/technology' },
    { name: 'Contact', href: '/contact' },
  ]

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      // Only hide header on desktop, keep it visible on mobile
      if (!isMobile) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) setIsVisible(false)
        else if (currentScrollY < lastScrollY) setIsVisible(true)
      }
      setLastScrollY(currentScrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY, isMobile])

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && !(event.target as Element).closest('.mobile-menu')) {
        setIsOpen(false)
        setMobileDropdown(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen])

  const handleMegaMenuToggle = () => {
    setIsMegaMenuOpen(!isMegaMenuOpen)
  }

  const handleMegaMenuClose = () => {
    setIsMegaMenuOpen(false)
  }

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdown(mobileDropdown === name ? null : name)
  }

  const closeMobileMenu = () => {
    setIsOpen(false)
    setMobileDropdown(null)
  }

  return (
    <>
      <AnimatePresence>
        {isVisible && (!isMobile || !isOpen) && (
          <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            exit={{ y: -100 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 rounded-t-3xl rounded-b-3xl mx-4 mt-4 shadow-2xl"
          >
            <div className="max-w-[1464px] mx-auto h-[113.6px] px-6">
              <div className="flex items-center justify-between h-full">
                {/* Logo - Left Aligned */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center"
                >
                  <Link href="/" className="flex items-center">
                    <img 
                      src="/images/logo.png" 
                      alt="Synaptiq Health Solutions Logo" 
                      className="w-[400px] h-[100px] object-contain"
                    />
                  </Link>
                </motion.div>

                {/* Desktop Navigation - Center */}
                <nav className="hidden lg:flex items-center justify-center flex-1">
                  <div className="flex items-center space-x-8">
                  {navigation.map((item) => (
                    <div key={item.name} className="relative">
                        {item.hasMegaMenu ? (
                          <div
                            className="flex items-center space-x-1 cursor-pointer group relative"
                            onMouseEnter={() => setIsMegaMenuOpen(true)}
                            onMouseLeave={() => {
                              // Add a small delay to allow moving to the mega menu
                              setTimeout(() => {
                                if (!document.querySelector('.mega-menu:hover')) {
                                  setIsMegaMenuOpen(false);
                                }
                              }, 100);
                            }}
                          >
                            <span className="text-gray-700 group-hover:text-primary-600 transition-colors">
                              {item.name}
                            </span>
                            <ChevronDown className="h-4 w-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                        </div>
                      ) : (
                          <Link
                            href={item.href}
                            className="text-gray-700 hover:text-primary-600 transition-colors"
                          >
                          {item.name}
                        </Link>
                      )}
                    </div>
                  ))}
                  </div>
                </nav>

                {/* CTA - Right Aligned */}
                <div className="hidden lg:flex items-center">
                  <Link href="/contact" className="px-6 py-3 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors">
                    Contact Us
                  </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="lg:hidden p-2 rounded-md text-gray-700 hover:text-primary-600 transition"
                >
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mega Menu */}
      <AnimatePresence>
        {isMegaMenuOpen && (
          <MegaMenu
            isOpen={isMegaMenuOpen}
            onClose={handleMegaMenuClose}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mobile-menu fixed right-0 top-0 h-full w-full bg-white shadow-xl z-40"
            >
              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <div className="flex items-center justify-between mb-8 p-6 border-b border-gray-100 bg-gradient-to-r from-primary-50 to-blue-50 rounded-b-2xl mx-4">
                  <div className="flex items-center space-x-3">
                    <Link href="/" className="flex items-center">
                      <img 
                        src="/images/logo.png" 
                        alt="Synaptiq Health Solutions Logo" 
                        className="w-30 h-30 object-contain"
                      />
                    </Link>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 overflow-y-auto py-6">
                  <div className="px-6 space-y-2">
                    {navigation.map((item) => (
                      <div key={item.name}>
                        {item.hasMegaMenu ? (
                          <div>
                            <button
                              onClick={() => toggleMobileDropdown(item.name)}
                              className="flex items-center justify-between w-full p-3 text-left text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition"
                            >
                              <span className="font-medium">{item.name}</span>
                              <ChevronDown 
                                className={`h-4 w-4 transition-transform ${mobileDropdown === item.name ? 'rotate-180' : ''}`} 
                              />
                            </button>
                            
                            <AnimatePresence>
                              {mobileDropdown === item.name && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden"
                                >
                                  <div className="pl-4 space-y-2 mt-2">
                                    {/* Revenue Cycle Management */}
                                    <div className="mb-3">
                                      <Link
                                        href="/services/rcm"
                                        onClick={closeMobileMenu}
                                        className="block p-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition"
                                      >
                                        Revenue Cycle Management
                                      </Link>
                                      <div className="ml-4 space-y-1 mt-2">
                                        <Link href="/services/eligibility-benefits-verification" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Eligibility & Benefits</Link>
                                        <Link href="/services/medical-coding-charge-entry" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Medical Coding</Link>
                                        <Link href="/services/claims-scrubbing-submission" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Claims Scrubbing</Link>
                                        <Link href="/services/ar-followup-denial-management" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">AR Follow-up</Link>
                                        <Link href="/services/payment-posting-reconciliation" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Payment Posting</Link>
                                        <Link href="/services/reporting-analytics" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Reporting & Analytics</Link>
                                      </div>
                                    </div>

                                    {/* Operations & Compliance */}
                                    <div className="mb-3">
                                      <Link
                                        href="/services/ops"
                                        onClick={closeMobileMenu}
                                        className="block p-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition"
                                      >
                                        Operations & Compliance
                                      </Link>
                                      <div className="ml-4 space-y-1 mt-2">
                                        <Link href="/services/sop-design-documentation" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">SOP Design</Link>
                                        <Link href="/services/hipaa-readiness-audits" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">HIPAA Readiness</Link>
                                        <Link href="/services/quality-assurance-programs" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Quality Assurance</Link>
                                        <Link href="/services/training-onboarding-playbooks" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Training & Onboarding</Link>
                                        <Link href="/services/policy-management-governance" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Policy Management</Link>
                                        <Link href="/services/risk-incident-response" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Risk & Incident Response</Link>
                                      </div>
                                    </div>

                                    {/* AI & Automation */}
                                    <div className="mb-3">
                                      <Link
                                        href="/services/ai"
                                        onClick={closeMobileMenu}
                                        className="block p-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition"
                                      >
                                        AI & Automation
                                      </Link>
                                      <div className="ml-4 space-y-1 mt-2">
                                        <Link href="/services/intake-bots-triage-assist" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Intake Bots</Link>
                                        <Link href="/services/nlp-chatbot" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">NLP Chatbot</Link>
                                        <Link href="/services/ai-data-aggregation" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">AI Data Aggregation</Link>
                                        <Link href="/services/predictive-analytics" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Predictive Analytics</Link>
                                        <Link href="/services/workflow-automation" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Workflow Automation</Link>
                                        <Link href="/services/ai" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">AI Solutions</Link>
                                      </div>
                                    </div>

                                    {/* Staffing Solutions */}
                                    <div className="mb-3">
                                      <Link
                                        href="/services/staff"
                                        onClick={closeMobileMenu}
                                        className="block p-2 text-sm font-medium text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-lg transition"
                                      >
                                        Staffing Solutions
                                      </Link>
                                      <div className="ml-4 space-y-1 mt-2">
                                        <Link href="/services/on-demand-specialists" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">On-Demand Specialists</Link>
                                        <Link href="/services/healthcare-staffing" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Healthcare Staffing</Link>
                                        <Link href="/services/staff" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Staff Solutions</Link>
                                        <Link href="/services/patient-access" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Patient Access</Link>
                                        <Link href="/services/patient-data" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">Patient Data Management</Link>
                                        <Link href="/services/ehr-integration" onClick={closeMobileMenu} className="block p-2 text-xs text-gray-600 hover:text-primary-600 hover:bg-gray-50 rounded transition">EHR Integration</Link>
                                      </div>
                                    </div>
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={closeMobileMenu}
                            className="block p-3 text-gray-700 hover:text-primary-600 hover:bg-gray-50 rounded-lg transition font-medium"
                          >
                            {item.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </nav>

                {/* Mobile CTA */}
                <div className="p-6 border-t border-gray-100 flex justify-center">
                  <Link
                    href="/contact"
                    onClick={closeMobileMenu}
                    className="px-8 py-3 bg-primary-600 text-white text-center font-semibold rounded-lg hover:bg-primary-700 transition max-w-[200px]"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Header
