'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react'
import Link from 'next/link'

const Footer = () => {
  const footerLinks = {
    services: [
      { name: 'Medical Billing', href: '/services/medical-billing' },
      { name: 'HIPAA Compliance', href: '/services/hipaa-training' },
      { name: 'AI Solutions', href: '/services/ai' },
      { name: 'Staffing', href: '/services/staff' },
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'For Providers', href: '/providers' },
      { name: 'Technology', href: '/technology' },
      { name: 'Careers', href: '/careers' },
    ]
  }

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/108154431/admin/dashboard/', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://www.instagram.com/synaptiqhealthsolutions/', label: 'Instagram' },
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center justify-center lg:justify-start mb-6">
              <div className="bg-white rounded-lg p-3 shadow-lg">
                <img 
                  src="/images/logo.png" 
                  alt="Synaptiq Health Solutions Logo" 
                  className="w-48 h-12 sm:w-56 sm:h-14 md:w-64 md:h-16 lg:w-72 lg:h-18 xl:w-80 xl:h-20 object-contain"
                />
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md text-center lg:text-left">
              Leading healthcare management platform providing AI-powered solutions 
              for medical billing, compliance, and patient engagement.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold mb-6 font-display">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold mb-6 font-display">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-lg font-semibold mb-6 font-display">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-6 w-6 text-primary-400" />
                <span>info@synaptiqhealthsolutions.com</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <Phone className="h-4 w-4 text-primary-400" />
                <span>+91 8977025292</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-300">
                <MapPin className="h-4 w-4 text-primary-400" />
                <span>USA</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 Synaptiq Health Solutions. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-primary-400 transition-colors duration-200 p-2 rounded-lg hover:bg-gray-800 transition-all duration-200"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-5 w-5" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
