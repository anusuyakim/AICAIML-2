/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { PageId } from '../types';
import { Menu, X, Landmark, GraduationCap } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  onEnrollClick: () => void;
}

export default function Header({ currentPage, setCurrentPage, onEnrollClick }: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home' as PageId, label: 'Home' },
    { id: 'membership' as PageId, label: 'Membership' },
    { id: 'events' as PageId, label: 'Events' },
    { id: 'about' as PageId, label: 'About Us' },
  ];

  const handleNavClick = (pageId: PageId) => {
    setCurrentPage(pageId);
    setIsDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 h-20 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-outline-variant/20'
            : 'bg-background/90 backdrop-blur-sm border-b border-outline-variant/15'
        }`}
        id="app-header"
      >
        <div className="flex justify-between items-center w-full px-6 md:px-12 max-w-7xl mx-auto h-full">
          {/* Logo and Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-md p-1 group"
              id="header-logo-btn"
            >
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center text-secondary-container transition-transform group-hover:scale-105">
                <Landmark className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-primary tracking-tight leading-none">
                  AICAIML
                </span>
                <span className="text-[9px] font-sans font-medium text-on-surface-variant tracking-wider uppercase">
                  All India Council
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center h-full" id="desktop-nav">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative font-sans text-sm font-semibold tracking-wide transition-colors h-full flex items-center px-1 focus:outline-none hover:text-primary ${
                    isActive ? 'text-primary' : 'text-on-surface-variant'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-t-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              onClick={onEnrollClick}
              className="hidden md:flex items-center gap-2 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all px-6 py-2.5 rounded text-sm font-bold active:scale-95 shadow-sm"
              id="enroll-cta-btn"
            >
              <GraduationCap className="w-4 h-4" />
              Enroll
            </button>

            <button
              onClick={() => setIsDrawerOpen(!isDrawerOpen)}
              className="md:hidden p-2 text-primary hover:bg-primary/5 rounded-md transition-colors"
              aria-label="Toggle navigation drawer"
              id="mobile-drawer-toggle"
            >
              {isDrawerOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isDrawerOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-300"
          onClick={() => setIsDrawerOpen(false)}
          id="drawer-overlay"
        />
      )}

      {/* Mobile Side Drawer */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-80 max-w-[85vw] bg-surface-container-low z-50 md:hidden flex flex-col h-full rounded-r-xl transition-transform duration-300 ease-in-out shadow-2xl border-r border-outline-variant/20 ${
          isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        id="nav-drawer"
      >
        <div className="p-6 flex items-center justify-between border-b border-outline-variant/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-secondary-container">
              <Landmark className="w-4 h-4" />
            </div>
            <span className="text-lg font-serif font-bold text-primary tracking-tight">
              AICAIML Portal
            </span>
          </div>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="p-1.5 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant"
            aria-label="Close drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto" id="mobile-nav">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-4 rounded-md px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-md'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
                id={`mobile-nav-item-${item.id}`}
              >
                <span className="flex-1">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-outline-variant/10">
          <button
            onClick={() => {
              setIsDrawerOpen(false);
              onEnrollClick();
            }}
            className="w-full flex items-center justify-center gap-3 bg-secondary-container text-on-secondary-container py-3.5 rounded font-bold hover:bg-secondary-fixed transition-all"
            id="mobile-enroll-btn"
          >
            <GraduationCap className="w-5 h-5" />
            Apply for Enrollment
          </button>
          <p className="text-center text-[11px] text-on-surface-variant/60 mt-3 font-sans">
            All India Council Artificial Intelligence and Machine Language
          </p>
        </div>
      </aside>
    </>
  );
}
