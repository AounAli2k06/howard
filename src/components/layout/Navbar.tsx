'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, Phone } from 'lucide-react'
import { NAV_ITEMS, SITE_CONFIG } from '@/lib/constants'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const pathname = usePathname()
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setActiveDropdown(null)
  }, [pathname])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isHomePage = pathname === '/'

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled || !isHomePage
            ? 'bg-ivory-100/95 backdrop-blur-xl shadow-soft border-b border-[#E7DDD2]'
            : 'bg-transparent'
        )}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-18 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col leading-none group">
              <span
                className={cn(
                  'font-serif text-xl font-medium tracking-tight transition-colors duration-300',
                  scrolled || !isHomePage ? 'text-stone-900' : 'text-white'
                )}
              >
                Howard Beach
              </span>
              <span
                className={cn(
                  'font-sans text-[10px] font-medium tracking-[0.2em] uppercase transition-colors duration-300',
                  scrolled || !isHomePage ? 'text-gold-500' : 'text-gold-300'
                )}
              >
                Studios
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav ref={dropdownRef} className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <NavItemComponent
                  key={item.label}
                  item={item}
                  scrolled={scrolled || !isHomePage}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                  pathname={pathname}
                />
              ))}
            </nav>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                className="hidden lg:inline-flex btn-primary text-xs px-6 py-3"
              >
                Book Now
              </Link>

              <a
                href={SITE_CONFIG.phoneHref}
                className={cn(
                  'hidden md:flex lg:hidden items-center gap-1.5 font-sans text-sm font-medium transition-colors duration-300',
                  scrolled || !isHomePage ? 'text-stone-700' : 'text-white'
                )}
              >
                <Phone size={14} />
                {SITE_CONFIG.phone}
              </a>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={cn(
                  'lg:hidden p-2 rounded-lg transition-colors duration-200',
                  scrolled || !isHomePage
                    ? 'text-stone-900 hover:bg-ivory-300'
                    : 'text-white hover:bg-white/10'
                )}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-ivory-100 lg:hidden overflow-y-auto"
          >
            <div className="pt-24 pb-12 px-6">
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, i) => (
                  <MobileNavItem key={item.label} item={item} index={i} />
                ))}
              </nav>

              <div className="mt-8 pt-8 border-t border-[#E7DDD2] space-y-3">
                <Link href="/contact" className="btn-primary w-full justify-center">
                  Book a Consultation
                </Link>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="btn-outline w-full justify-center"
                >
                  <Phone size={16} />
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ── Desktop Nav Item ────────────────────────────────────────────────────────
function NavItemComponent({
  item,
  scrolled,
  activeDropdown,
  setActiveDropdown,
  pathname,
}: {
  item: NavItem
  scrolled: boolean
  activeDropdown: string | null
  setActiveDropdown: (v: string | null) => void
  pathname: string
}) {
  const isActive = pathname === item.href
  const hasChildren = item.children && item.children.length > 0
  const isOpen = activeDropdown === item.label

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'nav-link px-3 py-2 rounded-lg transition-colors duration-200',
          scrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white/80 hover:text-white'
        )}
      >
        {item.label}
      </a>
    )
  }

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className={cn(
          'px-3 py-2 rounded-lg font-sans text-sm font-medium transition-colors duration-200',
          isActive
            ? scrolled ? 'text-gold-600' : 'text-gold-300'
            : scrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white/80 hover:text-white'
        )}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div className="relative">
      <button
        onClick={() => setActiveDropdown(isOpen ? null : item.label)}
        className={cn(
          'flex items-center gap-1 px-3 py-2 rounded-lg font-sans text-sm font-medium transition-colors duration-200',
          scrolled ? 'text-stone-600 hover:text-stone-900' : 'text-white/80 hover:text-white'
        )}
      >
        {item.label}
        <ChevronDown
          size={14}
          className={cn('transition-transform duration-200', isOpen && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-56 bg-white/95 backdrop-blur-xl rounded-2xl shadow-large border border-[#E7DDD2] p-2 z-50"
          >
            {item.children!.map((child) => (
              <DropdownItem key={child.label} item={child} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function DropdownItem({ item }: { item: NavItem }) {
  const hasChildren = item.children && item.children.length > 0
  const [open, setOpen] = useState(false)

  if (!hasChildren) {
    return (
      <Link
        href={item.href}
        className="block px-3 py-2 rounded-xl font-sans text-sm text-stone-600 hover:text-stone-900 hover:bg-ivory-200 transition-colors duration-150"
      >
        {item.label}
      </Link>
    )
  }

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-3 py-2 rounded-xl font-sans text-sm text-stone-600 hover:text-stone-900 hover:bg-ivory-200 transition-colors duration-150"
      >
        {item.label}
        <ChevronDown size={12} className={cn('transition-transform duration-200', open && 'rotate-180')} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden pl-3"
          >
            {item.children!.map((child) => (
              <Link
                key={child.label}
                href={child.href}
                className="block px-3 py-1.5 rounded-lg font-sans text-xs text-stone-500 hover:text-stone-800 hover:bg-ivory-200 transition-colors duration-150"
              >
                {child.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// ── Mobile Nav Item ─────────────────────────────────────────────────────────
function MobileNavItem({ item, index }: { item: NavItem; index: number }) {
  const [open, setOpen] = useState(false)
  const hasChildren = item.children && item.children.length > 0

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      {hasChildren ? (
        <div>
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between w-full px-4 py-3 rounded-xl font-sans text-base font-medium text-stone-800 hover:bg-ivory-200 transition-colors duration-150"
          >
            {item.label}
            <ChevronDown size={16} className={cn('transition-transform duration-200', open && 'rotate-180')} />
          </button>
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden pl-4"
              >
                {item.children!.map((child) => (
                  <div key={child.label}>
                    {child.children ? (
                      <div className="py-1">
                        <p className="px-4 py-1.5 font-sans text-xs font-semibold text-gold-600 uppercase tracking-wider">
                          {child.label}
                        </p>
                        {child.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            className="block px-4 py-2 font-sans text-sm text-stone-600 hover:text-stone-900 hover:bg-ivory-200 rounded-lg transition-colors duration-150"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <Link
                        href={child.href}
                        className="block px-4 py-2 font-sans text-sm text-stone-600 hover:text-stone-900 hover:bg-ivory-200 rounded-lg transition-colors duration-150"
                      >
                        {child.label}
                      </Link>
                    )}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : item.external ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center px-4 py-3 rounded-xl font-sans text-base font-medium text-stone-800 hover:bg-ivory-200 transition-colors duration-150"
        >
          {item.label}
          <span className="ml-1.5 text-xs text-stone-400">↗</span>
        </a>
      ) : (
        <Link
          href={item.href}
          className="block px-4 py-3 rounded-xl font-sans text-base font-medium text-stone-800 hover:bg-ivory-200 transition-colors duration-150"
        >
          {item.label}
        </Link>
      )}
    </motion.div>
  )
}
