/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { PageId, MembershipApplication } from '../types';
import { TIERS_DATA, BENEFITS_DATA } from '../data';
import {
  BookOpen,
  Network,
  CalendarRange,
  GraduationCap,
  CheckCircle,
  HelpCircle,
  Award,
  ArrowRight,
  Sparkles,
  Info,
  ChevronDown
} from 'lucide-react';

interface MembershipViewProps {
  setCurrentPage: (page: PageId) => void;
}

export default function MembershipView({ setCurrentPage }: MembershipViewProps) {
  // Pricing toggle state: annual vs lifetime
  const [isLifetime, setIsLifetime] = useState(false);

  // Form state
  const [formData, setFormData] = useState<MembershipApplication>({
    fullName: '',
    email: '',
    affiliation: '',
    tier: 'Professional',
    statement: '',
    agreeToTerms: false
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof MembershipApplication, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{ id: string; timestamp: string } | null>(null);

  // Load draft from localStorage on mount
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem('aicaiml_enrollment_draft');
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        setFormData(parsed);
      }
    } catch (e) {
      // Ignore storage errors
    }
  }, []);

  // Save draft to localStorage on change
  const handleInputChange = (
    key: keyof MembershipApplication,
    value: string | boolean
  ) => {
    const updated = { ...formData, [key]: value };
    setFormData(updated);
    try {
      localStorage.setItem('aicaiml_enrollment_draft', JSON.stringify(updated));
    } catch (e) {
      // Ignore storage errors
    }
  };

  // Helper pricing calculation
  const getDisplayPrice = (basePrice: number) => {
    if (isLifetime) {
      // Lifetime is base annual price * 4
      return basePrice * 4;
    }
    return basePrice;
  };

  const handleSelectTier = (tierName: string) => {
    handleInputChange('tier', tierName);
    const formEl = document.getElementById('enroll');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const validateForm = () => {
    const errors: Partial<Record<keyof MembershipApplication, string>> = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full Legal Name is required.';
    if (!formData.email.trim()) {
      errors.email = 'Academic or Organization Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email format.';
    }
    if (!formData.affiliation.trim()) {
      errors.affiliation = 'Primary academic or professional affiliation is required.';
    }
    if (!formData.statement.trim() || formData.statement.trim().length < 20) {
      errors.statement = 'Statement must highlight research focus (minimum 20 characters).';
    }
    if (!formData.agreeToTerms) {
      errors.agreeToTerms = 'You must agree to the AICAIML Code of Ethics.';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate database write
    setTimeout(() => {
      const confirmationId = `AIML-${Math.floor(100000 + Math.random() * 900000)}`;
      const timestamp = new Date().toLocaleString();
      setSubmitResult({ id: confirmationId, timestamp });
      setIsSubmitting(false);

      // Clear draft
      localStorage.removeItem('aicaiml_enrollment_draft');
      setFormData({
        fullName: '',
        email: '',
        affiliation: '',
        tier: 'Professional',
        statement: '',
        agreeToTerms: false
      });
    }, 1500);
  };

  const iconMapper = (name: string) => {
    switch (name) {
      case 'BookOpen':
        return <BookOpen className="w-8 h-8 text-primary" />;
      case 'Network':
        return <Network className="w-8 h-8 text-primary" />;
      case 'CalendarRange':
        return <CalendarRange className="w-8 h-8 text-primary" />;
      case 'GraduationCap':
        return <GraduationCap className="w-8 h-8 text-primary" />;
      default:
        return <Award className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <div className="bg-background min-h-screen text-on-surface" id="membership-view">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 bg-gradient-to-b from-white to-background border-b border-outline-variant/15">
        {/* Subtle grid layout pattern background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#005138_1px,transparent_1px)] [background-size:24px_24px]" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 bg-primary text-on-primary px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider mb-6">
              Admissions Open 2026
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-serif font-bold text-primary leading-tight mb-6">
              Join the Vanguard of AI Research & Excellence
            </h1>
            <p className="text-lg md:text-xl font-sans text-on-surface-variant mb-8 max-w-2xl leading-relaxed">
              AICAIML provides a prestigious collaborative platform for scholars, technical engineers, and computer society institutes to innovate the future of artificial intelligence under rigorous guidelines.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#tiers"
                className="bg-primary hover:bg-primary-container text-on-primary font-bold px-8 py-3.5 rounded text-sm transition-all shadow-md shadow-primary/10"
              >
                View Tiers
              </a>
              <a
                href="#benefits"
                className="border border-primary text-primary hover:bg-primary/5 font-bold px-8 py-3.5 rounded text-sm transition-all"
              >
                Explore Benefits
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Bento Grid */}
      <section className="py-20 bg-white border-b border-outline-variant/10" id="benefits">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2 font-sans">
              INSTITUTIONAL VALUE
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
              Member Privileges
            </h2>
            <p className="text-sm font-sans text-on-surface-variant mt-1 leading-relaxed">
              Exceptional resources, networking pools, and research credentials tailored for the academic and professional elite.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Exclusive Journals (Bento Double Wide - top left) */}
            <div className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant/20 p-8 rounded-xl flex flex-col md:flex-row gap-6 items-center group hover:border-primary/30 transition-all shadow-sm">
              <div className="flex-1 space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center">
                  {iconMapper('BookOpen')}
                </div>
                <h3 className="text-xl md:text-2xl font-serif font-semibold text-primary">
                  Exclusive Journals
                </h3>
                <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
                  Unlimited digital credentials to access our quarterly &quot;Intelligence Frontier&quot; publication, peer-reviewed monographs, and the complete historic database archives of international machine learning studies.
                </p>
              </div>
              <div className="w-full md:w-64 h-48 rounded-lg overflow-hidden shrink-0 bg-primary/5 border border-outline-variant/10">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDt5buXzkuPTtUIjGI37xnhsTmECoJpxgK9JKvJOLqj1ZrZUYzE94vKIxdlrnaREkSAndxpKFpwBMlwFW1yHSf0SE5df18UPfmAq7HxkotMsA_pmvmpyTF3UN5cNwgSsmw81lFk6zFXKtAVi2Im3Yy9DmRziX8YdW3fgVlCtf7s9IdVrqlA1_-xMPQHe2GlHJptzYTpu9Whw2zibVgxBioHw6FNnLLWlP4FEIgxiTbqvDIOmNS12-m1IUAVtpl_84eL6QmjJpToVeLk"
                  alt="A high-end editorial academic journal layout displaying dense mathematical visualizations."
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Global Network (Bento Normal - top right) */}
            <div className="lg:col-span-4 bg-surface-container-low border border-outline-variant/15 p-8 rounded-xl hover:border-primary/30 transition-all flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center">
                  {iconMapper('Network')}
                </div>
                <h3 className="text-xl font-serif font-semibold text-primary">
                  Global Network
                </h3>
                <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
                  Connect with over 15,000 computer science scholars, university faculty boards, and veteran industry technicians using our directory.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-outline-variant/10 text-xs font-mono text-on-surface-variant/80">
                Active in 42 Country Chapters
              </div>
            </div>

            {/* Discounts (Bento Normal - bottom left) */}
            <div className="lg:col-span-4 bg-surface-container-lowest border border-outline-variant/20 p-8 rounded-xl hover:border-primary/30 transition-all flex flex-col justify-between shadow-sm">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center">
                  {iconMapper('CalendarRange')}
                </div>
                <h3 className="text-xl font-serif font-semibold text-primary">
                  Priority Event Access
                </h3>
                <p className="text-sm font-sans text-on-surface-variant leading-relaxed">
                  Enjoy guaranteed, early-bird registration allocations and a steady 25% pricing discount on all symposium entries, certification programs, and hands-on workshops.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-outline-variant/10 text-xs font-mono text-on-surface-variant/80">
                Concessions Apply Automatically
              </div>
            </div>

            {/* Faculty Mentorship (Bento Double Wide - bottom right) */}
            <div className="lg:col-span-8 bg-primary text-on-primary p-8 rounded-xl flex flex-col justify-between relative overflow-hidden group shadow-sm">
              {/* Subtle visual touch background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full transform translate-x-20 -translate-y-20 pointer-events-none" />
              
              <div className="space-y-4 max-w-xl relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center text-secondary-container">
                  {iconMapper('GraduationCap')}
                </div>
                <h3 className="text-xl md:text-2xl font-serif font-semibold text-white">
                  Faculty Mentorship
                </h3>
                <p className="text-sm font-sans text-white/80 leading-relaxed">
                  Collaborate directly with global leaders, research directors, and computer society mentors. File project abstracts, seek peer-reviews on neural modeling, or join collaborative papers targeting prestigious publication tracks.
                </p>
              </div>
              
              <div className="mt-8 pt-4 border-t border-white/10 text-xs font-mono text-white/70 relative z-10">
                Direct Submission Review Windows
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Membership Tiers & Selector */}
      <section className="py-20 bg-background border-b border-outline-variant/10" id="tiers">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2 font-sans">
              INVESTMENT TIERS
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
              Membership Tiers
            </h2>
            <p className="text-sm font-sans text-on-surface-variant mt-1 leading-relaxed">
              Find the perfect alignment to matches your academic or corporate development phase.
            </p>

            {/* Annual / Lifetime Interactive Toggle */}
            <div className="inline-flex items-center gap-3 bg-surface-container border border-outline-variant/20 p-1.5 rounded-lg mt-8 shadow-inner">
              <button
                onClick={() => setIsLifetime(false)}
                className={`px-4 py-2 text-xs font-bold font-sans rounded-md transition-all ${
                  !isLifetime
                    ? 'bg-primary text-on-primary shadow-md'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                Annual Standard
              </button>
              <button
                onClick={() => setIsLifetime(true)}
                className={`px-4 py-2 text-xs font-bold font-sans rounded-md transition-all flex items-center gap-1.5 ${
                  isLifetime
                    ? 'bg-primary text-on-primary shadow-md'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                Lifetime Access
                <span className="bg-secondary-container text-on-secondary-container text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase">
                  Best Value
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {TIERS_DATA.map((tier) => {
              const isPreferred = tier.badge;
              const displayPrice = getDisplayPrice(tier.price);
              const displayPeriod = isLifetime ? 'lifetime' : tier.period;

              return (
                <div
                  key={tier.id}
                  className={`bg-white rounded-lg flex flex-col h-full transition-all relative ${
                    isPreferred
                      ? 'border-2 border-primary shadow-xl md:-translate-y-4 z-10'
                      : 'border border-outline-variant/20 shadow-sm hover:shadow-lg'
                  }`}
                  id={`tier-card-${tier.id}`}
                >
                  {isPreferred && (
                    <div className="bg-primary text-on-primary text-center py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-t-[5px]">
                      {tier.badge}
                    </div>
                  )}

                  <div className="p-8 border-b border-outline-variant/10">
                    <span className="text-[10px] font-bold text-primary tracking-wider uppercase block">
                      {tier.id === 'student' ? 'Entry Level' : tier.id === 'professional' ? 'Standard Growth' : 'Enterprise'}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-on-surface mt-1">
                      {tier.name}
                    </h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-3xl md:text-4xl font-serif font-bold text-primary">
                        ${displayPrice}
                      </span>
                      <span className="text-on-surface-variant text-xs font-sans">
                        / {displayPeriod}
                      </span>
                    </div>
                    <p className="text-xs text-on-surface-variant font-sans mt-3 leading-normal">
                      {tier.description}
                    </p>
                  </div>

                  <div className="p-8 flex-1 space-y-4">
                    <ul className="space-y-3.5 text-xs">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex gap-3 items-start leading-relaxed">
                          <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-on-surface-variant">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-8 pt-0">
                    <button
                      onClick={() => handleSelectTier(tier.name)}
                      className={`w-full py-3.5 rounded font-bold text-xs uppercase tracking-wider transition-all focus:outline-none ${
                        isPreferred
                          ? 'bg-primary text-on-primary hover:opacity-95 shadow-md shadow-primary/10 active:scale-95'
                          : 'border border-primary text-primary hover:bg-primary/5 active:scale-95'
                      }`}
                      id={`select-tier-${tier.id}`}
                    >
                      Select {tier.name}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Join Now Form Section */}
      <section className="py-20 bg-surface-container-high relative overflow-hidden" id="enroll">
        <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
          
          {submitResult ? (
            <motion.div
              className="bg-white p-8 md:p-12 rounded-xl shadow-2xl border border-primary/10 text-center space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              id="submission-success"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                  Admissions Application Filed
                </h3>
                <p className="text-sm font-sans text-on-surface-variant max-w-md mx-auto">
                  Thank you for applying. Your registration file has been successfully indexed in our computational verification system.
                </p>
              </div>

              <div className="bg-background border border-outline-variant/15 p-6 rounded-lg max-w-md mx-auto text-left space-y-3 font-mono text-xs">
                <div className="flex justify-between border-b border-outline-variant/10 pb-2">
                  <span className="text-on-surface-variant font-sans font-medium">Application ID:</span>
                  <span className="text-primary font-bold">{submitResult.id}</span>
                </div>
                <div className="flex justify-between border-b border-outline-variant/10 pb-2">
                  <span className="text-on-surface-variant font-sans font-medium">Timestamp:</span>
                  <span className="text-on-surface">{submitResult.timestamp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant font-sans font-medium">Verification Status:</span>
                  <span className="text-secondary font-bold">Pending Review</span>
                </div>
              </div>

              <div className="space-y-3 max-w-md mx-auto text-left pt-2 font-sans">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">
                  Next Verification Steps:
                </h4>
                <ul className="space-y-2 text-xs text-on-surface-variant">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>A confirmation email has been dispatched to establish domain validity.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>Admissions directors will evaluate research statements within 48 business hours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    <span>Approved candidates receive secondary links to configure portal dashboard credentials.</span>
                  </li>
                </ul>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setSubmitResult(null)}
                  className="bg-primary hover:bg-primary-container text-on-primary font-bold px-8 py-3 rounded text-xs transition-colors"
                >
                  File Another Application
                </button>
                <button
                  onClick={() => {
                    setCurrentPage('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="border border-outline text-on-surface-variant hover:bg-surface-container-low px-8 py-3 rounded text-xs transition-colors"
                >
                  Return to Home
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white p-8 md:p-12 rounded-xl shadow-2xl border border-outline-variant/20">
              <div className="mb-10 text-center">
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                  Apply for Membership
                </h2>
                <p className="text-sm font-sans text-on-surface-variant mt-1">
                  Enter your credentials below to initiate the scholastic verification process.
                </p>
                
                {/* Draft notification indicator */}
                <div className="mt-4 inline-flex items-center gap-1.5 bg-primary/5 text-primary border border-primary/10 rounded px-3 py-1 text-[11px] font-sans font-medium">
                  <Info className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>Your draft is saved automatically to local storage.</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6" id="admission-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider">
                      Full Legal Name
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Dr. Julian Vane"
                      className="w-full bg-primary/5 border-0 border-b border-primary focus:border-secondary focus:ring-0 transition-colors py-3 px-3 text-sm text-on-surface placeholder:text-on-surface-variant/30 outline-none"
                    />
                    {formErrors.fullName && (
                      <p className="text-xs text-error font-semibold mt-1">{formErrors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider">
                      Academic/Org Email
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="vane@institute.edu"
                      className="w-full bg-primary/5 border-0 border-b border-primary focus:border-secondary focus:ring-0 transition-colors py-3 px-3 text-sm text-on-surface placeholder:text-on-surface-variant/30 outline-none"
                    />
                    {formErrors.email && (
                      <p className="text-xs text-error font-semibold mt-1">{formErrors.email}</p>
                    )}
                  </div>

                  {/* Primary Affiliation */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider">
                      Primary Affiliation
                    </label>
                    <input
                      type="text"
                      value={formData.affiliation}
                      onChange={(e) => handleInputChange('affiliation', e.target.value)}
                      placeholder="Department of Neural Science"
                      className="w-full bg-primary/5 border-0 border-b border-primary focus:border-secondary focus:ring-0 transition-colors py-3 px-3 text-sm text-on-surface placeholder:text-on-surface-variant/30 outline-none"
                    />
                    {formErrors.affiliation && (
                      <p className="text-xs text-error font-semibold mt-1">{formErrors.affiliation}</p>
                    )}
                  </div>

                  {/* Desired Tier */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-primary uppercase tracking-wider">
                      Desired Tier
                    </label>
                    <div className="relative">
                      <select
                        value={formData.tier}
                        onChange={(e) => handleInputChange('tier', e.target.value)}
                        className="w-full bg-primary/5 border-0 border-b border-primary focus:border-secondary focus:ring-0 transition-colors py-3 px-3 text-sm text-on-surface outline-none appearance-none cursor-pointer pr-10"
                      >
                        <option value="Student">Student ($49/year)</option>
                        <option value="Professional">Professional ($199/year)</option>
                        <option value="Institutional">Institutional ($899/year)</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-primary absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Statement */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-primary uppercase tracking-wider">
                    Research Interest Statement
                  </label>
                  <textarea
                    value={formData.statement}
                    onChange={(e) => handleInputChange('statement', e.target.value)}
                    placeholder="Briefly describe your focus, publications, or thesis goals within AI/ML systems..."
                    rows={4}
                    className="w-full bg-primary/5 border-0 border-b border-primary focus:border-secondary focus:ring-0 transition-colors py-3 px-3 text-sm text-on-surface placeholder:text-on-surface-variant/30 outline-none resize-none"
                  />
                  {formErrors.statement ? (
                    <p className="text-xs text-error font-semibold mt-1">{formErrors.statement}</p>
                  ) : (
                    <p className="text-[10px] text-on-surface-variant/70 italic">
                      Provides immediate validation metrics for the admissions board. Minimum 20 characters.
                    </p>
                  )}
                </div>

                {/* Terms checkbox */}
                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="terms-check"
                      checked={formData.agreeToTerms}
                      onChange={(e) => handleInputChange('agreeToTerms', e.target.checked)}
                      className="rounded text-primary focus:ring-primary focus:ring-offset-2 w-4.5 h-4.5 mt-0.5"
                    />
                    <label htmlFor="terms-check" className="text-xs text-on-surface-variant leading-relaxed select-none cursor-pointer">
                      I solemnly agree to conform to the AICAIML Code of Scholarly Ethics and the digital privacy rules.
                    </label>
                  </div>
                  {formErrors.agreeToTerms && (
                    <p className="text-xs text-error font-semibold">{formErrors.agreeToTerms}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed font-bold py-4 rounded shadow-lg hover:opacity-95 transition-all active:scale-[0.99] flex items-center justify-center gap-2 text-sm uppercase tracking-wider disabled:opacity-75 disabled:pointer-events-none"
                  id="submit-admissions-btn"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-on-secondary-container border-t-transparent rounded-full animate-spin" />
                      Processing Verification...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4.5 h-4.5 text-on-secondary-container" />
                      Submit Admissions Application
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
