'use client'

import Link from 'next/link'
import { Phone, MapPin, Facebook, Youtube, Linkedin, Instagram, Mail } from 'lucide-react'
import { useState } from 'react'

const footerColumns = [
  {
    title: 'Services',
    links: [
      { label: 'Services Overview', href: '/services' },
      { label: 'Total Care Solutions', href: '/services/total-care-solutions' },
      { label: 'Active Care', href: '/services/active-care' },
      { label: 'Wellness Care', href: '/services/wellness-care' },
      { label: 'Personal Care', href: '/services/personal-care' },
      { label: 'Specialized Care', href: '/services/specialized-care' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Our Caregivers', href: '/caregivers' },
      { label: 'Home Care Tips', href: '/blog' },
      { label: 'Client Reviews', href: '/company/reviews' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Costs & Payment', href: '/about-home-care/paying-for-care' },
    ],
  },
  {
    title: 'Company Info',
    links: [
      { label: 'About Us', href: '/company/about-us' },
      { label: 'Why Choose Us?', href: '/company/why-choose-us' },
      { label: 'Franchise Opportunities', href: '/company/franchise' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
]

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
]

const legalLinks = [
  { label: 'Site Map', href: '/sitemap' },
  { label: 'ADA Notice', href: '/ada-notice' },
  { label: 'HIPAA Disclaimer', href: '/hipaa' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#004146] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h3 className="font-serif text-2xl text-white mb-2">
                Join Our Newsletter
              </h3>
              <p className="text-white/70 font-sans text-sm">
                Subscribe for home care tips, resources &amp; updates!
              </p>
            </div>
            {subscribed ? (
              <div className="bg-white/10 rounded-xl px-6 py-4 text-center">
                <p className="text-white font-semibold font-sans">
                  ✓ Thank you for subscribing!
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
              >
                <div className="flex-1 relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/40 font-sans text-sm focus:outline-none focus:ring-2 focus:ring-[#FFC658] focus:border-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#FFC658] text-[#004146] font-semibold text-sm px-6 py-3 rounded-lg hover:bg-[#FFD47A] transition-colors shrink-0"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand + Phone Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex flex-col mb-6">
              <span className="font-serif text-3xl leading-tight text-white tracking-tight">
                OnTime
              </span>
              <span className="font-serif text-sm italic -mt-1 text-[#FFC658]">
                Care
              </span>
            </Link>

            <div className="mb-6">
              <p className="text-[#FFC658] font-semibold font-sans text-lg mb-1">
                Get Care Today!
              </p>
              <a
                href="tel:8884045191"
                className="inline-flex items-center gap-2 text-white text-2xl font-serif hover:text-[#FFC658] transition-colors"
              >
                <Phone className="w-5 h-5" />
              +44 000 0000
              </a>
            </div>

            <div className="flex items-center gap-2 text-sm text-white/60 mb-6">
              <MapPin className="w-4 h-4" />
              <span className="font-sans">Serving 450+ communities nationwide</span>
            </div>

            <Link
              href="/locations"
              className="inline-flex items-center gap-2 bg-[#FFC658] text-[#004146] font-semibold text-sm px-6 py-3 rounded-lg hover:bg-[#FFD47A] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              Find Your Nearest Location
            </Link>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-8">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FFC658] hover:text-[#004146] text-white transition-all duration-200"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="font-sans font-semibold text-[#FFC658] text-sm uppercase tracking-wider mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70 hover:text-white hover:pl-1 transition-all duration-200 font-sans inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Legal Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-white/40 font-sans text-center md:text-left">
              © {new Date().getFullYear()} OnTimeCare. All rights reserved. OnTimeCare
              is an equal opportunity provider. Quality Care, Right On Time.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {legalLinks.map((link, i) => (
                <span key={link.label} className="flex items-center gap-3">
                  <Link
                    href={link.href}
                    className="text-xs text-white/40 hover:text-white transition-colors font-sans whitespace-nowrap"
                  >
                    {link.label}
                  </Link>
                  {i < legalLinks.length - 1 && (
                    <span className="text-white/20">|</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
