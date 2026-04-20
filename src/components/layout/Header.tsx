"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { totalItems, openCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();

  // Pages that need solid header background (no dark hero section)
  const needsSolidHeader = pathname.startsWith('/store');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Update active section
      const sections = ['home', 'products', 'about', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'HOME', href: '/#home' },
    { name: 'STORE', href: '/store' },
    { name: 'ABOUT', href: '/#about' },
    { name: 'CONTACT', href: '/#contact' },
  ];

  // Use solid header style if scrolled OR on a page that needs it
  const useSolidStyle = isScrolled || needsSolidHeader;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${useSolidStyle ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
        }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center">
          <Link href="/" className="block relative h-12 w-40 transition-opacity hover:opacity-80">
            <Image
              src={useSolidStyle ? "/images/logo_dark.png" : "/images/logo_white.png"}
              alt="TOSTINO"
              fill
              className={`object-contain transition-all duration-300 ${useSolidStyle ? 'mix-blend-multiply' : 'mix-blend-screen'}`}
              priority
            />
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-xs tracking-[0.2em] font-medium transition-colors hover:text-accent relative group ${useSolidStyle ? (activeSection === link.href.substring(1) ? 'text-primary' : 'text-secondary') : 'text-white/90 hover:text-white'
                }`}
            >
              {link.name}
              <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-px bg-accent transition-all duration-300 group-hover:w-full ${activeSection === link.href.substring(1) ? 'w-full' : ''
                }`} />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={openCart}
            className={`relative p-2 transition-colors hover:text-accent ${useSolidStyle ? 'text-primary' : 'text-white'}`}
            aria-label="カート"
          >
            <ShoppingCart size={20} strokeWidth={1.5} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-medium px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                {totalItems}
              </span>
            )}
          </button>

          <button
            className={`md:hidden p-2 ${useSolidStyle ? 'text-primary' : 'text-white'}`}
            onClick={toggleMenu}
            aria-label="メニュー"
          >
            {isMenuOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-gray-100 shadow-lg transition-all duration-500 origin-top ${isMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
          }`}
      >
        <div className="flex flex-col p-8 gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-primary hover:text-accent text-sm tracking-widest font-medium py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
