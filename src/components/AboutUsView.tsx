/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { PageId, Leader } from '../types';
import { LEADERSHIP_DATA } from '../data';
import {
  Rocket,
  Eye,
  MapPin,
  Mail,
  Phone,
  Landmark,
  CheckCircle,
  FileText,
  ChevronRight,
  Sparkles,
  Info,
  X,
  Compass
} from 'lucide-react';

interface AboutUsViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function AboutUsView({ setCurrentPage }: AboutUsViewProps) {
  // Contact us form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Leadership bio modal state
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);

  // Active office location for simulated routing
  const [activeOffice, setActiveOffice] = useState<'mumbai' | 'chennai' | 'delhi'>('mumbai');

  // Prevent background scrolling when leader bio modal is open
  useEffect(() => {
    if (selectedLeader) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedLeader]);

  const offices = {
    mumbai: {
      name: 'CSI National Headquarters (Navi Mumbai)',
      address: 'Samruddhi Venture Park, MIDC, Andheri East, Mumbai, Maharashtra 400093',
      phone: '+91 (22) 2929-1111',
      email: 'hq@csiindia.org',
      route: 'Located in Andheri East, close to MIDC Police Station. 15 mins drive from Chhatrapati Shivaji Maharaj International Airport.'
    },
    chennai: {
      name: 'CSI Education & Activity Directorate (Chennai)',
      address: 'CIT Campus, 4th Cross Road, Taramani, Chennai, Tamil Nadu 600113',
      phone: '+91 (44) 2254-2850',
      email: 'education.hq@csiindia.org',
      route: 'Situated near the Tidel Park, Taramani. Direct connectivity via Chennai MRTS Taramani Station (5 mins walking distance).'
    },
    delhi: {
      name: 'CSI National Capital Chapter & Public Relations Office',
      address: 'Core 4B, 4th Floor, India Habitat Centre, Lodhi Road, New Delhi 110003',
      phone: '+91 (11) 2468-2001',
      email: 'delhi.chapter@csiindia.org',
      route: 'Inside the prestigious India Habitat Centre complex. Accessible via Jawaharlal Nehru Stadium metro station (Violet Line).'
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill out all mandatory contact fields.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setFormError('Please provide a valid email format.');
      return;
    }
    if (message.trim().length < 10) {
      setFormError('Please provide a descriptive inquiry (minimum 10 characters).');
      return;
    }

    setIsSending(true);

    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setFullName('');
      setEmail('');
      setMessage('');
    }, 1200);
  };

  return (
    <div className="bg-background min-h-screen text-on-surface" id="about-us-view">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-20 border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 tracking-tight">
              All India Council Artificial Intelligence & Machine Language
            </h1>
            <p className="text-lg md:text-xl font-sans text-on-surface-variant leading-relaxed max-w-xl">
              AICAIML is committed to establishing academic standardisation, fostering scientific breakthrough, and bridging the gap between classical computer society conventions and modern neural system architectures.
            </p>
          </motion.div>

          <div className="relative h-[380px] rounded-xl overflow-hidden border border-primary/10 shadow-lg">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh2rPg9ST5epo_7fJoXLXTNDCv4IX3odU2r7BHjpYio0YLNeMbV1a2uGHXmUFWRL_8wrFOzLbe3fkMf0kAxMGq9ZeHHOPJkEgUxvCHlphrGS-qa6HdktOciMETfmwZztEKmIfNjxAyFozfcGkfD2UN7odvfZ9UQ5Q4c2qexVvfd3cJQoDo146COrWv5sPmM0P0O5fpilKsJm38czTJbuErQI9vM80D-fkKMOXxJzpbgOwsCkguanecFwO__D1OmG4OhbLwL5zGSA-B"
              alt="Sophisticated clean architectural facade of AICAIML headquarters during bright daylight."
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision Bento Grid */}
      <section className="py-20 bg-surface-container-low border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Mission */}
            <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-xl border border-outline-variant/20 relative overflow-hidden group shadow-sm flex flex-col justify-between">
              {/* Giant abstract watermark vector icon in background */}
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity text-primary pointer-events-none">
                <Rocket className="w-[180px] h-[180px]" />
              </div>

              <div className="space-y-6 relative z-10">
                <span className="text-[10px] font-bold text-primary bg-primary-fixed/30 border border-primary-fixed-dim/20 px-3 py-1 rounded-full uppercase tracking-wider block w-fit font-sans">
                  Institutional Purpose
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                  Our Mission
                </h2>
                <p className="text-base font-sans text-on-surface-variant leading-relaxed">
                  To empower the next generation of technological leaders through rigorous education, collaborative research, and ethically grounded AI implementation. We strive to demystify complex neural systems and provide the tools necessary for sustainable innovation in global industries.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-outline-variant/10 text-xs text-on-surface-variant/70 font-mono">
                Standardized Peer Review Protocols
              </div>
            </div>

            {/* Vision */}
            <div className="lg:col-span-5 bg-primary text-on-primary p-8 md:p-12 rounded-xl relative overflow-hidden group shadow-sm flex flex-col justify-between">
              <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-105 text-white pointer-events-none">
                <Eye className="w-[200px] h-[200px]" />
              </div>

              <div className="space-y-6 relative z-10">
                <span className="text-[10px] font-bold text-primary-fixed-dim border border-primary-fixed-dim/20 px-3 py-1 rounded-full uppercase tracking-wider block w-fit font-sans">
                  Future Aspiration
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
                  Our Vision
                </h2>
                <p className="text-sm font-sans text-on-primary/80 leading-relaxed">
                  A world where artificial intelligence acts as a democratized force for human flourishing, structured and managed by credentialed practitioners who possess both high computational mastery and profound ethical accountability.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 text-xs text-white/70 font-mono">
                Ethical Safeguards Embedded
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-white border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-16 text-center max-w-xl mx-auto">
            <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2 font-sans">
              SCHOLASTIC DIRECTORS
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
              Our Leadership
            </h2>
            <div className="w-12 h-1 bg-secondary-container mx-auto mt-4"></div>
            <p className="text-xs text-on-surface-variant font-sans mt-3">
              Click on any director to inspect their active publications record and research fields.
            </p>
          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEADERSHIP_DATA.map((leader) => (
              <button
                key={leader.id}
                onClick={() => setSelectedLeader(leader)}
                className="group text-left focus:outline-none focus:ring-2 focus:ring-primary/20 rounded-xl p-2 transition-all hover:bg-primary/5"
                id={`leader-card-${leader.id}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-4 border border-outline-variant/15 bg-primary/5 shrink-0">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>
                <h3 className="text-lg font-serif font-bold text-primary group-hover:underline">
                  {leader.name}
                </h3>
                <p className="text-xs font-sans text-on-surface-variant font-semibold tracking-wider uppercase mt-0.5">
                  {leader.role}
                </p>
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Contact & Map Directions Section */}
      <section className="py-20 bg-surface-container border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Office Directory and Directions (col 5) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2 font-sans">
                  GLOBAL DIRECTORY
                </span>
                <h2 className="text-3xl font-serif font-bold text-primary mb-4">
                  Contact Us
                </h2>
                <p className="text-sm font-sans text-on-surface-variant leading-relaxed max-w-sm mb-6">
                  Whether you are a prospective fellow student, a researcher seeking grants, or an industrial sponsor, our doors stand open.
                </p>

                {/* Office Interactive Selector Buttons */}
                <div className="flex flex-wrap gap-2 border-b border-outline-variant/25 pb-3">
                  <button
                    onClick={() => setActiveOffice('mumbai')}
                    className={`px-3 py-1.5 text-xs font-sans font-bold rounded transition-colors ${
                      activeOffice === 'mumbai'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    Mumbai (HQ)
                  </button>
                  <button
                    onClick={() => setActiveOffice('chennai')}
                    className={`px-3 py-1.5 text-xs font-sans font-bold rounded transition-colors ${
                      activeOffice === 'chennai'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    Chennai
                  </button>
                  <button
                    onClick={() => setActiveOffice('delhi')}
                    className={`px-3 py-1.5 text-xs font-sans font-bold rounded transition-colors ${
                      activeOffice === 'delhi'
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-primary hover:bg-primary/5'
                    }`}
                  >
                    New Delhi
                  </button>
                </div>
              </div>

              {/* Active Office Details Frame */}
              <div className="bg-white p-6 rounded-lg border border-outline-variant/20 space-y-4 flex-1 flex flex-col justify-between shadow-sm">
                <div className="space-y-4">
                  <h4 className="text-sm font-sans font-bold text-primary flex items-center gap-1.5">
                    <Landmark className="w-4 h-4" />
                    {offices[activeOffice].name}
                  </h4>

                  <div className="space-y-3 text-xs text-on-surface-variant font-sans">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <address className="not-italic leading-relaxed">{offices[activeOffice].address}</address>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Phone className="w-4 h-4 text-primary shrink-0" />
                      <span>{offices[activeOffice].phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-primary shrink-0" />
                      <a href={`mailto:${offices[activeOffice].email}`} className="underline hover:text-primary transition-colors">
                        {offices[activeOffice].email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/10 p-3.5 rounded text-[11px] font-sans leading-relaxed text-on-surface-variant space-y-1.5 mt-4">
                  <div className="flex items-center gap-1 font-bold text-primary">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Access Routes:</span>
                  </div>
                  <p>{offices[activeOffice].route}</p>
                </div>
              </div>
            </div>

            {/* Inquiries Contact Form (col 7) */}
            <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-xl border border-outline-variant/20 shadow-sm flex flex-col justify-between">
              {isSent ? (
                <div className="text-center py-16 space-y-4 flex-grow flex flex-col justify-center items-center" id="contact-success">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-serif font-bold text-primary">Inquiry Lodged</h3>
                  <p className="text-xs font-sans text-on-surface-variant max-w-sm leading-relaxed">
                    Thank you. Your academic inquiry file has been generated and dispatched to the correspond admissions or research branch.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5" id="contact-form">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-wider font-sans">
                      Full Legal Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-primary/5 border-0 border-b border-primary/25 focus:border-primary py-3 px-3 text-xs text-on-surface outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-wider font-sans">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@example.com"
                      className="w-full bg-primary/5 border-0 border-b border-primary/25 focus:border-primary py-3 px-3 text-xs text-on-surface outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-wider font-sans">
                      Inquiry Message
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your research interest, collaboration terms, or admission query..."
                      rows={5}
                      className="w-full bg-primary/5 border-0 border-b border-primary/25 focus:border-primary py-3 px-3 text-xs text-on-surface placeholder:text-on-surface-variant/30 outline-none resize-none"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-error font-semibold font-sans">{formError}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full bg-primary hover:bg-primary-container text-on-primary py-4 font-bold rounded text-xs uppercase tracking-widest transition-all shadow-md active:scale-[0.99] disabled:opacity-80"
                    id="submit-contact-btn"
                  >
                    {isSending ? 'Lodging Message...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* LEADERSHIP PORTAL DETAIL MODAL */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div
            className="bg-white rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-outline-variant/30 flex flex-col"
            id="leader-bio-modal"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-start">
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border border-outline-variant/20 bg-primary/5">
                  <img
                    src={selectedLeader.image}
                    alt={selectedLeader.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-primary">
                    {selectedLeader.name}
                  </h3>
                  <p className="text-xs font-sans text-on-surface-variant font-bold uppercase tracking-wider">
                    {selectedLeader.role}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedLeader(null)}
                className="p-1.5 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-6 overflow-y-auto">
              {/* Bio description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-sans">
                  Biography & Scholarly Profile
                </h4>
                <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
                  {selectedLeader.bio}
                </p>
              </div>

              {/* Research Fields */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-sans">
                  Areas of Active Research
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedLeader.researchFields.map((field, idx) => (
                    <span
                      key={idx}
                      className="bg-primary/5 border border-primary/10 text-primary text-[10px] font-bold px-3 py-1 rounded"
                    >
                      {field}
                    </span>
                  ))}
                </div>
              </div>

              {/* Publications citation list */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider font-sans flex items-center gap-1.5">
                  <FileText className="w-4 h-4" />
                  Key Monograph Publications
                </h4>
                <ul className="space-y-3">
                  {selectedLeader.publications.map((pub, idx) => (
                    <li
                      key={idx}
                      className="text-xs font-sans text-on-surface-variant pl-4 border-l-2 border-primary/20 leading-relaxed py-0.5"
                    >
                      {pub}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-outline-variant/10 bg-surface-container-lowest flex justify-end gap-3">
              <button
                onClick={() => {
                  setSelectedLeader(null);
                  setCurrentPage('membership');
                  setTimeout(() => {
                    const el = document.getElementById('enroll');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
                className="bg-primary hover:bg-primary-container text-on-primary font-bold px-5 py-2.5 rounded text-xs transition-colors"
              >
                Consult Faculty Admissions
              </button>
              <button
                onClick={() => setSelectedLeader(null)}
                className="border border-outline text-on-surface-variant hover:bg-surface-container-low px-5 py-2.5 rounded text-xs transition-colors"
              >
                Close Faculty Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
