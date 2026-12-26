import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Lock, Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSchool } from '../context/SchoolContext';
import { SchoolCrest } from './SchoolCrest';
import { LUXURY_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Academics', id: 'academics' },
  { label: 'Residential Life', id: 'residential' },
  { label: 'Hostel & Facilities', id: 'facilities' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Reviews', id: 'reviews' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const { state } = useSchool();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const isAdminRoute = location.pathname.startsWith('/admin');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (location.pathname !== '/') return;
      const scrollPos = window.scrollY + 180;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_LINKS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (isAdminRoute) return null;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav-scrolled py-3' : 'glass-nav py-4 md:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="group flex items-center gap-3 text-left focus:outline-none"
            aria-label="Vidyabharati Abashik School Home"
          >
            <SchoolCrest
              size={scrolled ? 38 : 42}
              className="transition-transform duration-500 group-hover:scale-105"
            />
            <div className="leading-none">
              <span className="block font-display text-lg font-semibold tracking-[0.14em] text-white sm:text-xl">
                VIDYABHARATI
              </span>
              <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.26em] text-gold-light">
                Abashik School
              </span>
            </div>
          </button>

          {/* Desktop navigation */}
          <nav
            className="hidden items-center gap-5 xl:flex 2xl:gap-7"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative whitespace-nowrap py-1 text-[13px] font-medium tracking-[0.03em] transition-colors ${
                    isActive ? 'text-gold-light' : 'text-white/85 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-gold"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/admin"
              className="hidden h-9 w-9 items-center justify-center rounded-sm border border-white/20 text-white/80 transition-all hover:border-gold hover:text-gold sm:flex"
              title="Admin Dashboard"
              aria-label="Admin Dashboard"
            >
              <Lock className="h-3.5 w-3.5" />
            </Link>

            <button
              onClick={() => handleNavClick('admissions')}
              className="group hidden items-center gap-2 rounded-sm bg-gold px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-forest-deep transition-all duration-300 hover:bg-gold-light sm:inline-flex"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/25 text-white transition-colors hover:border-gold hover:text-gold xl:hidden"
              aria-label="Open Navigation Menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-gold-dark via-gold to-gold-light"
        />
      </header>

      {/* Full-screen editorial dark-green mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-forest-deep px-6 pb-10 pt-6 text-ivory sm:px-10"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-3">
                <SchoolCrest size={38} />
                <div>
                  <span className="block font-display text-lg font-semibold tracking-[0.14em] text-white">
                    VIDYABHARATI
                  </span>
                  <span className="font-bengali text-xs text-gold-light">
                    {state.siteContent.bengaliName}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-gold hover:text-gold"
                aria-label="Close Navigation Menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ delay: 0.04 * idx + 0.08, duration: 0.48, ease: LUXURY_EASE }}
                  onClick={() => handleNavClick(link.id)}
                  className="group flex items-baseline justify-between border-b border-white/10 py-2.5 text-left"
                >
                  <span className="font-display text-[1.65rem] font-normal tracking-wide text-ivory transition-colors group-hover:text-gold sm:text-4xl">
                    {link.label}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.22em] text-gold/70">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.45, ease: LUXURY_EASE }}
              className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <button
                onClick={() => handleNavClick('admissions')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-deep sm:w-auto"
              >
                Admission Enquiry
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.16em] text-ivory/85 hover:border-gold hover:text-gold"
              >
                <Lock className="h-3.5 w-3.5" />
                Admin Dashboard
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
