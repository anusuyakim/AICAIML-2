/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { PageId } from '../types';
import { Landmark, Mail, Send, CheckCircle, ShieldCheck } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email format appears invalid.');
      return;
    }

    setIsSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setIsSubscribed(false);
    }, 5000);
  };

  const handleLinkClick = (pageId: PageId) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-container border-t border-outline-variant/15 text-on-surface" id="app-footer">
      <div className="w-full py-16 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {/* About column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-secondary-container">
              <Landmark className="w-4 h-4" />
            </div>
            <span className="text-xl font-serif font-bold text-primary tracking-tight">AICAIML</span>
          </div>
          <p className="text-sm font-sans text-on-surface-variant leading-relaxed max-w-xs">
            Advancing the boundaries of human knowledge through computational excellence, academic integrity, and rigorous research methodology in artificial intelligence.
          </p>
          <div className="flex gap-3 pt-2 text-xs font-mono text-on-surface-variant/80">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span>CSI Content Affiliated reference</span>
          </div>
        </div>

        {/* Links column */}
        <div className="grid grid-cols-2 gap-8">
          <div>
            <h4 className="text-xs font-sans font-bold text-primary tracking-widest uppercase mb-4">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <button
                  onClick={() => handleLinkClick('home')}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  Home Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('membership')}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  Membership Tiers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('events')}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  Academic Calendar
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  About AICAIML Council
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-sans font-bold text-primary tracking-widest uppercase mb-4">
              Resources
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  Privacy Mandate
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => e.preventDefault()}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="#faculty"
                  onClick={(e) => e.preventDefault()}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  Faculty Directory
                </a>
              </li>
              <li>
                <a
                  href="#support"
                  onClick={(e) => e.preventDefault()}
                  className="text-on-surface-variant hover:text-primary transition-colors hover:underline"
                >
                  Academic Helpdesk
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter column */}
        <div className="space-y-4">
          <h4 className="text-xs font-sans font-bold text-primary tracking-widest uppercase">
            Subscribe to Academic Pulse
          </h4>
          <p className="text-sm text-on-surface-variant">
            Receive monthly circulars summarizing generative model breakthroughs, workshop access, and peer-review calls.
          </p>

          {isSubscribed ? (
            <div className="bg-primary-container/10 border border-primary/20 rounded p-4 text-primary flex items-start gap-3">
              <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-primary" />
              <div>
                <p className="text-xs font-bold font-sans">Subscription Confirmed</p>
                <p className="text-[11px] text-on-surface-variant leading-normal mt-1">
                  Thank you. You are enrolled to receive academic publications.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex border-b border-primary relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="academic.email@university.edu"
                  className="w-full bg-primary/5 py-2.5 px-3 text-sm outline-none text-on-surface placeholder:text-on-surface-variant/40 border-none focus:ring-0"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-container text-on-primary p-2.5 flex items-center justify-center transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {error && <p className="text-xs text-error font-medium">{error}</p>}
            </form>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 border-t border-outline-variant/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-on-surface-variant/70 font-sans font-medium">
          © 2026 AICAIML. All India Council Artificial Intelligence and Machine Language. All rights reserved.
        </p>
        <p className="text-xs text-on-surface-variant/50 font-serif italic">
          Bridging standard academic rigor with computational excellence.
        </p>
      </div>
    </footer>
  );
}
