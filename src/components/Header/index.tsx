'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { MapPin, Phone, Menu, X, ChevronDown, Search, User as UserIcon, LogOut, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'

interface DropdownItem {
  label: string
  description: string
  href: string
}

interface NavItem {
  label: string
  href: string
  dropdown?: DropdownItem[]
}

const navItems: NavItem[] = [
  {
    label: 'Services',
    href: '/services',
    dropdown: [
      {
        label: 'Total Care Solutions',
        description: 'Comprehensive care plans for every need.',
        href: '/services/total-care-solutions',
      },
      {
        label: 'Active Care',
        description: 'Virtual visits and appointment reminders.',
        href: '/services/active-care',
      },
      {
        label: 'Wellness Care',
        description: 'Companionship, meals, and transportation.',
        href: '/services/wellness-care',
      },
      {
        label: 'Personal Care',
        description: 'Assistance with dressing, mobility, and more.',
        href: '/services/personal-care',
      },
      {
        label: 'Transition Care',
        description: 'Recovery support after hospital discharge.',
        href: '/services/transition-care',
      },
      {
        label: 'Care on Demand',
        description: 'Occasional help for emergencies or gaps.',
        href: '/services/care-on-demand',
      },
      {
        label: 'Specialized Care',
        description: 'Advanced care for chronic conditions.',
        href: '/services/specialized-care',
      },
    ],
  },
  {
    label: 'Caregivers',
    href: '/caregivers',
    dropdown: [
      {
        label: 'About Our Caregivers',
        description: 'Meet our trained and compassionate team.',
        href: '/caregivers/about',
      },
      {
        label: 'Caregiver Training',
        description: 'Industry-leading training programs.',
        href: '/caregivers/training',
      },
      {
        label: 'Caregiver Jobs',
        description: 'Join our team and make a difference.',
        href: '/careers',
      },
    ],
  },
  {
    label: 'About Home Care',
    href: '/about-home-care',
    dropdown: [
      {
        label: 'What is Home Care?',
        description: 'Learn about the benefits of in-home care.',
        href: '/about-home-care/what-is-home-care',
      },
      {
        label: 'Home Care Advantage',
        description: 'Compare home care to facilities.',
        href: '/about-home-care/home-care-advantage',
      },
      {
        label: 'Paying for Home Care',
        description: 'Insurance, VA benefits, and private pay.',
        href: '/about-home-care/paying-for-care',
      },
      {
        label: 'OnTime Connect',
        description: 'Our innovative care technology platform.',
        href: '/about-home-care/ontime-connect',
      },
    ],
  },
  {
    label: 'Company Info',
    href: '/company',
    dropdown: [
      {
        label: 'About Us',
        description: 'Our origin story and mission.',
        href: '/company/about-us',
      },
      {
        label: 'Why Choose Us?',
        description: 'Home care tailored to your exact needs.',
        href: '/company/why-choose-us',
      },
      {
        label: 'Client & Caregiver Reviews',
        description: 'Real feedback from real people.',
        href: '/company/reviews',
      },
      {
        label: 'Media Features',
        description: 'Local and national press coverage.',
        href: '/company/media',
      },
      {
        label: 'Locations',
        description: 'Find an OnTimeCare near you.',
        href: '/locations',
      },
      {
        label: 'Franchise Opportunities',
        description: 'Own an OnTimeCare franchise.',
        href: '/company/franchise',
      },
    ],
  },
]

import { useAuth } from '@/providers/Auth'
import { User as UserIcon, LogOut, Settings } from 'lucide-react'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const { user, logout } = useAuth()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveDropdown(label)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150)
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-card shadow-md border-b border-border'
          : 'bg-card/95 backdrop-blur-sm'
      )}
    >
      <div className="container mx-auto flex items-center justify-between h-20 px-4 lg :px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="flex flex-col">
            <span className="font-serif text-2xl text-brand leading-tight tracking-tight">
              OnTime
            </span>
            <span className="font-serif text-sm text-warm italic -mt-1">
              Care
            </span>
          </div>
        </Link>

        {/* Contact info */}
        <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground border-l border-border pl-4 ml-4">
          <MapPin className="w-4 h-4 text-brand" />
          <span>Find Home Care Near You</span>
          <span className="mx-2">|</span>
          <Phone className="w-4 h-4 text-brand" />
          <a
            href="tel:8884045191"
            className="font-semibold text-foreground hover:text-brand transition-colors"
          >
          +44 000 0000
          </a>
        </div>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1 ml-auto">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => handleMouseEnter(item.label)}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-1 text-sm font-medium px-3 py-2 rounded-md transition-colors',
                  activeDropdown === item.label
                    ? 'text-brand bg-brand/5'
                    : 'text-foreground hover:text-brand'
                )}
              >
                {item.label}
                {item.dropdown && (
                  <ChevronDown
                    className={cn(
                      'w-3.5 h-3.5 transition-transform duration-200',
                      activeDropdown === item.label ? 'rotate-180' : ''
                    )}
                  />
                )}
              </Link>
            </div>
          ))}

          <div className="flex items-center gap-2 ml-4 border-l border-border pl-4">
            <ThemeToggle />
            <Link
              href="/search"
              className="p-2 text-muted-foreground hover:text-brand transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>

            {user !== undefined && (
              {user ? (
                <div 
                  className="relative"
                  onMouseEnter={() => handleMouseEnter('User')}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={cn(
                      'flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-full transition-colors border border-border hover:bg-secondary/60',
                      activeDropdown === 'User' ? 'border-brand text-brand' : ''
                    )}
                  >
                    <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center">
                      <UserIcon className="w-3.5 h-3.5" />
                    </div>
                    {user.name || user.email.split('@')[0]}
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-semibold text-brand hover:text-brand/80 transition-colors"
                >
                  Sign In
                </Link>
              )}
              
              <Link
                href="/contact"
                className="bg-warm text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-warm-dark transition-all"
              >
                Contact Us
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Mega Dropdown */}
      {activeDropdown && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-20 bg-card border-t border-border shadow-xl animate-in fade-in-0 slide-in-from-top-2 duration-200"
          onMouseEnter={() => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current)
          }}
          onMouseLeave={handleMouseLeave}
        >
          <div className="container mx-auto px-4 lg:px-8 py-8">
            {activeDropdown === 'User' && user && (
              <div className="max-w-xs ml-auto">
                <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-xl">
                  <div className="p-4 bg-brand/5 border-b border-border">
                    <p className="text-sm font-semibold text-foreground">{user.name || 'User'}</p>
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                  </div>
                  <div className="p-2">
                    <Link
                      href="/account"
                      onClick={() => setActiveDropdown(null)}
                      className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-secondary/60 text-sm transition-colors"
                    >
                      <Settings className="w-4 h-4 text-muted-foreground" />
                      Account Settings
                    </Link>
                    <button
                      onClick={async () => {
                        await logout()
                        setActiveDropdown(null)
                      }}
                      className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-destructive/10 text-destructive text-sm transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Log Out
                    </button>
                  </div>
                </div>
              </div>
            )}

            {navItems.map((item) =>
              item.dropdown && activeDropdown === item.label ? (
                <div
                  key={item.label}
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-2"
                >
                  {item.dropdown.map((subItem) => (
                    <Link
                      key={subItem.label}
                      href={subItem.href}
                      onClick={() => setActiveDropdown(null)}
                      className="group flex items-start gap-3 p-4 rounded-xl hover:bg-secondary/60 transition-colors duration-200"
                    >
                      <div className="w-10 h-10 rounded-lg bg-brand/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand/20 transition-colors">
                        <div className="w-2 h-2 rounded-full bg-brand" />
                      </div>
                      <div>
                        <span className="text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                          {subItem.label}
                        </span>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                          {subItem.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                  {/* Footer link */}
                  <div className="col-span-full mt-4 pt-4 border-t border-border">
                    <Link
                      href={item.href}
                      onClick={() => setActiveDropdown(null)}
                      className="text-sm font-semibold text-brand hover:underline inline-flex items-center gap-1"
                    >
                      View all {item.label.toLowerCase()} →
                    </Link>
                  </div>
                </div>
              ) : null
            )}
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border overflow-hidden max-h-[80vh] overflow-y-auto animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-1 p-4">
            {navItems.map((item) => (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between text-sm font-medium text-foreground hover:text-brand px-3 py-2.5 rounded-md hover:bg-secondary transition-colors"
                  onClick={() =>
                    setMobileExpanded(
                      mobileExpanded === item.label ? null : item.label
                    )
                  }
                >
                  {item.label}
                  {item.dropdown && (
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 transition-transform duration-200',
                        mobileExpanded === item.label ? 'rotate-180' : ''
                      )}
                    />
                  )}
                </button>
                {item.dropdown && mobileExpanded === item.label && (
                  <div className="overflow-hidden animate-in slide-in-from-top-2 duration-200">
                    <div className="pl-4 py-1 space-y-0.5">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-secondary/60 transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          <div className="w-8 h-8 rounded-md bg-brand/10 flex items-center justify-center shrink-0 mt-0.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand" />
                          </div>
                          <div>
                            <span className="text-sm font-medium text-foreground">
                              {sub.label}
                            </span>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {sub.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="border-t border-border mt-2 pt-2 space-y-1">
              <Link
                href="/search"
                className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-secondary text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                <Search className="w-5 h-5 text-brand" />
                Search
              </Link>
              
              {user !== undefined && (
                <>
                  {user ? (
                    <>
                      <Link
                        href="/account"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-secondary text-sm font-medium"
                        onClick={() => setMobileOpen(false)}
                      >
                        <UserIcon className="w-5 h-5 text-brand" />
                        Account ({user.name || user.email.split('@')[0]})
                      </Link>
                      <button
                        onClick={async () => {
                          await logout()
                          setMobileOpen(false)
                        }}
                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md hover:bg-destructive/10 text-destructive text-sm font-medium text-left"
                      >
                        <LogOut className="w-5 h-5" />
                        Log Out
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/login"
                      className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-secondary text-sm font-medium"
                      onClick={() => setMobileOpen(false)}
                    >
                      <UserIcon className="w-5 h-5 text-brand" />
                      Sign In
                    </Link>
                  )}
                </>
              )}
            </div>

            <Link
              href="/contact"
              className="bg-warm text-white font-semibold text-sm px-5 py-2.5 rounded-lg text-center mt-2"
              onClick={() => setMobileOpen(false)}
            >
              Contact Us Today
            </Link>
             <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
               <div className="flex items-center gap-2 text-sm text-muted-foreground">
                 <Phone className="w-4 h-4 text-brand" />
                 <a href="tel:8884045191" className="font-semibold text-foreground">
                 +44 000 0000
                 </a>
               </div>
               <ThemeToggle />
             </div>
          </nav>
        </div>
      )}
    </header>
  )
}
