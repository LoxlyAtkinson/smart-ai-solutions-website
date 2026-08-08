'use client';

import Link from 'next/link';
import { useState } from 'react';
import { SERVICES, KEY_LOCATIONS } from '@/lib/constants';
import ThemeToggle from './ThemeToggle';
import posthog from 'posthog-js';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-theme-secondary border-b border-theme-primary sticky top-0 z-50 transition-colors duration-300">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">AI</span>
            </div>
            <span className="font-bold text-xl text-theme-primary">Smart AI Solutions</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-theme-secondary hover:text-accent-cyan transition">Home</Link>

            {/* Services Dropdown - CSS only hover */}
            <div className="relative group">
              <Link
                href="/services"
                className="text-theme-secondary hover:text-accent-cyan transition flex items-center gap-1 py-5"
              >
                Services
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              {/* Dropdown */}
              <div className="absolute left-0 top-full pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="w-64 bg-theme-card border border-theme-primary rounded-lg shadow-lg py-2">
                  {SERVICES.slice(0, 8).map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className="block px-4 py-2 text-theme-secondary hover:bg-theme-tertiary hover:text-accent-cyan transition"
                    >
                      {service.name}
                    </Link>
                  ))}
                  <div className="border-t border-theme-primary my-2"></div>
                  <Link
                    href="/services"
                    className="block px-4 py-2 text-accent-cyan font-medium hover:bg-theme-tertiary transition"
                  >
                    View All Services →
                  </Link>
                </div>
              </div>
            </div>

            {/* Locations Dropdown - CSS only hover */}
            <div className="relative group">
              <Link
                href="/locations"
                className="text-theme-secondary hover:text-accent-cyan transition flex items-center gap-1 py-5"
              >
                Locations
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              {/* Dropdown */}
              <div className="absolute left-0 top-full pt-0 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="w-48 bg-theme-card border border-theme-primary rounded-lg shadow-lg py-2">
                  {KEY_LOCATIONS.map((location) => (
                    <Link
                      key={location.slug}
                      href={`/locations/${location.slug}`}
                      className="block px-4 py-2 text-theme-secondary hover:bg-theme-tertiary hover:text-accent-cyan transition"
                    >
                      {location.name}
                    </Link>
                  ))}
                  <div className="border-t border-theme-primary my-2"></div>
                  <Link
                    href="/locations"
                    className="block px-4 py-2 text-accent-cyan font-medium hover:bg-theme-tertiary transition"
                  >
                    View All Locations →
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/about" className="text-theme-secondary hover:text-accent-cyan transition">About</Link>
            <Link href="/contact" className="text-theme-secondary hover:text-accent-cyan transition">Contact</Link>
          </div>

          {/* Right side: Theme Toggle + CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <a
              href="https://calendly.com/loxly-lbtec/ai-partnership"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gradient"
              onClick={() => posthog.capture('consultation_cta_clicked', { placement: 'header_desktop' })}
            >
              Book Consultation
            </a>
          </div>

          {/* Mobile: Theme Toggle + Menu button */}
          <div className="md:hidden flex items-center space-x-3">
            <ThemeToggle />
            <button
              className="p-2 text-theme-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-theme-primary">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-theme-secondary hover:text-accent-cyan" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/services" className="text-theme-secondary hover:text-accent-cyan" onClick={() => setMobileMenuOpen(false)}>Services</Link>
              <Link href="/locations" className="text-theme-secondary hover:text-accent-cyan" onClick={() => setMobileMenuOpen(false)}>Locations</Link>
              <Link href="/about" className="text-theme-secondary hover:text-accent-cyan" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link href="/contact" className="text-theme-secondary hover:text-accent-cyan" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              <a
                href="https://calendly.com/loxly-lbtec/ai-partnership"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient text-center"
                onClick={() => posthog.capture('consultation_cta_clicked', { placement: 'header_mobile' })}
              >
                Book Consultation
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
