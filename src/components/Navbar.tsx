import { useState, useEffect, useRef } from "react";
import { MapPin, Phone, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

interface DropdownItem {
  label: string;
  desc: string;
  href: string;
}

interface NavItem {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
}

const navItems: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    dropdown: [
      { label: "Total Care Solutions", desc: "Comprehensive care plans for every need.", href: "/services/total-care-solutions" },
      { label: "Active Care", desc: "Virtual visits and appointment reminders.", href: "/services/active-care" },
      { label: "Wellness Care", desc: "Companionship, meals, and transportation.", href: "/services/wellness-care" },
      { label: "Personal Care", desc: "Assistance with dressing, mobility, and more.", href: "/services/personal-care" },
      { label: "Transition Care", desc: "Recovery support after hospital discharge.", href: "/services/transitional-care" },
      { label: "Care on Demand", desc: "Occasional help for emergencies or gaps.", href: "/services/care-on-demand" },
      { label: "Specialized Care", desc: "Advanced care for chronic conditions.", href: "/services/specialized-care" },
    ],
  },
  {
    label: "Caregivers",
    href: "/caregivers",
    dropdown: [
      { label: "About Our Caregivers", desc: "Meet our trained and compassionate team.", href: "/caregivers/about" },
      { label: "Caregiver Training", desc: "Industry-leading training programs.", href: "/caregivers/training" },
      { label: "Caregiver Jobs", desc: "Join our team and make a difference.", href: "/careers" },
    ],
  },
  {
    label: "About Home Care",
    href: "/about-home-care/what-is-home-care",
    dropdown: [
      { label: "What is Home Care?", desc: "Learn about the benefits of in-home care.", href: "/about-home-care/what-is-home-care" },
      { label: "Home Care Advantage", desc: "Compare home care to facilities.", href: "/about-home-care/home-care-advantage" },
      { label: "Paying for Home Care", desc: "Insurance, VA benefits, and private pay.", href: "/about-home-care/paying-for-care" },
      { label: "Homewatch Connect", desc: "Our innovative care technology platform.", href: "/about-home-care/homewatch-connect" },
    ],
  },
  {
    label: "Company Info",
    href: "/company/about-us",
    dropdown: [
      { label: "About Us", desc: "Our origin story and mission.", href: "/company/about-us" },
      { label: "Why Choose Us?", desc: "Home care tailored to your exact needs.", href: "/company/why-choose-us" },
      { label: "Client & Caregiver Reviews", desc: "Real feedback from real people.", href: "/company/reviews" },
      { label: "Media Features", desc: "Local and national press coverage.", href: "/company/media" },
      { label: "Locations", desc: "Find a Homewatch CareGivers near you.", href: "/locations" },
      { label: "Franchise Opportunities", desc: "Own a Homewatch CareGivers franchise.", href: "/company/franchise" },
    ],
  },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card shadow-md border-b border-border"
          : "bg-card/95 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-20 px-4 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0">
          <div className="flex flex-col">
            <span className="font-serif text-2xl text-primary leading-tight tracking-tight">
              Homewatch
            </span>
            <span className="font-serif text-sm text-teal italic -mt-1">
              CareGivers
            </span>
          </div>
        </Link>

        {/* Contact info */}
        <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground border-l border-border pl-4 ml-4">
          <MapPin className="w-4 h-4 text-teal" />
          <span>Find Home Care Near You</span>
          <span className="mx-2">|</span>
          <Phone className="w-4 h-4 text-teal" />
          <a href="tel:8884045191" className="font-semibold text-primary hover:text-teal transition-colors">
            888-404-5191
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
                to={item.href}
                className={`flex items-center gap-1 text-sm font-medium px-3 py-2 rounded-md transition-colors ${
                  activeDropdown === item.label
                    ? "text-teal bg-teal/5"
                    : "text-foreground hover:text-teal"
                }`}
              >
                {item.label}
                {item.dropdown && (
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      activeDropdown === item.label ? "rotate-180" : ""
                    }`}
                  />
                )}
              </Link>
            </div>
          ))}
          <Link
            to="/contact"
            className="bg-accent text-accent-foreground font-semibold text-sm px-5 py-2.5 rounded-lg hover:brightness-105 transition-all ml-4"
          >
            Contact Us Today
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Mega Dropdown */}
      <AnimatePresence>
        {activeDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="hidden lg:block absolute left-0 right-0 top-20 bg-card border-t border-border shadow-xl"
            onMouseEnter={() => {
              if (timeoutRef.current) clearTimeout(timeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div className="container mx-auto px-4 lg:px-8 py-8">
              {navItems.map((item) =>
                item.dropdown && activeDropdown === item.label ? (
                  <div key={item.label} className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {item.dropdown.map((subItem, i) => (
                      <motion.div
                        key={subItem.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.03, duration: 0.3, ease: [0.2, 0, 0, 1] }}
                      >
                        <Link
                          to={subItem.href}
                          onClick={() => setActiveDropdown(null)}
                          className="group flex items-start gap-3 p-4 rounded-xl hover:bg-secondary/60 transition-colors duration-200"
                        >
                          <div className="w-10 h-10 rounded-lg bg-teal/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-teal/20 transition-colors">
                            <div className="w-2 h-2 rounded-full bg-teal" />
                          </div>
                          <div>
                            <span className="text-sm font-semibold text-foreground group-hover:text-teal transition-colors">
                              {subItem.label}
                            </span>
                            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                              {subItem.desc}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                    {/* Footer link */}
                    <div className="col-span-full mt-4 pt-4 border-t border-border">
                      <Link
                        to={item.href}
                        onClick={() => setActiveDropdown(null)}
                        className="text-sm font-semibold text-teal hover:underline inline-flex items-center gap-1"
                      >
                        View all {item.label.toLowerCase()} →
                      </Link>
                    </div>
                  </div>
                ) : null
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-card border-t border-border overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <nav className="flex flex-col gap-1 p-4">
              {navItems.map((item) => (
                <div key={item.label}>
                  <button
                    className="w-full flex items-center justify-between text-sm font-medium text-foreground hover:text-teal px-3 py-2.5 rounded-md hover:bg-secondary transition-colors"
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === item.label ? null : item.label)
                    }
                  >
                    {item.label}
                    {item.dropdown && (
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          mobileExpanded === item.label ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>
                  <AnimatePresence>
                    {item.dropdown && mobileExpanded === item.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 py-1 space-y-0.5">
                          {item.dropdown.map((sub) => (
                            <Link
                              key={sub.label}
                              to={sub.href}
                              className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-secondary/60 transition-colors"
                              onClick={() => setMobileOpen(false)}
                            >
                              <div className="w-8 h-8 rounded-md bg-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-teal" />
                              </div>
                              <div>
                                <span className="text-sm font-medium text-foreground">
                                  {sub.label}
                                </span>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                  {sub.desc}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <Link
                to="/contact"
                className="bg-accent text-accent-foreground font-semibold text-sm px-5 py-2.5 rounded-lg text-center mt-2"
                onClick={() => setMobileOpen(false)}
              >
                Contact Us Today
              </Link>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-teal" />
                <a href="tel:8884045191" className="font-semibold text-primary">
                  888-404-5191
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
