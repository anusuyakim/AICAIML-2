/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { PageId, News } from '../types';
import { NEWS_DATA } from '../data';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  MapPin,
  ChevronRight,
  Sparkles,
  School,
  Share2,
  GitFork,
  X,
  FileText,
  Landmark
} from 'lucide-react';

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
  onEnrollClick: () => void;
  onEventRegisterClick: (eventId: string) => void;
}

export default function HomeView({
  setCurrentPage,
  onEnrollClick,
  onEventRegisterClick
}: HomeViewProps) {
  const [selectedNews, setSelectedNews] = useState<News | null>(null);

  // Stagger animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  return (
    <div className="bg-background min-h-screen text-on-surface" id="home-view">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-16 md:py-24 border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
          
          {/* Hero Content */}
          <motion.div 
            className="lg:col-span-7 z-10 order-2 lg:order-1"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5 text-secondary-container" />
              Pioneering AI Research
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-serif font-bold text-primary leading-[1.1] mb-6 tracking-tight">
              All India Council of Artificial Intelligence & Machine Learning
            </h1>
            <p className="text-lg md:text-xl font-sans text-on-surface-variant max-w-2xl mb-8 leading-relaxed">
              AICAIML is the premier apex body dedicated to standardizing education, promoting research, and setting ethical benchmarks in Artificial Intelligence and Machine Language across India.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onEnrollClick}
                className="bg-primary hover:bg-primary-container text-on-primary font-bold px-8 py-3.5 rounded text-sm active:scale-95 transition-all shadow-md shadow-primary/10 flex items-center gap-2"
                id="hero-start-learning"
              >
                Start Learning
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  setCurrentPage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="border border-primary text-primary hover:bg-primary/5 font-bold px-8 py-3.5 rounded text-sm transition-all"
                id="hero-view-faculty"
              >
                View Our Faculty
              </button>
            </div>
          </motion.div>

          {/* Hero Image Block */}
          <motion.div 
            className="lg:col-span-5 relative order-1 lg:order-2 w-full flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative h-[250px] sm:h-[320px] md:h-[480px] w-full rounded-xl overflow-hidden shadow-2xl border border-primary/15">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7Y-LHmlblJ8-DpNyZlG2pTsRjUKYLsUT3_l-1J7dtOjgri7Q5Rq-Sd1i_r8V19Ds10lZqzGe4Zf1tm3e_CxdOFnfP3adgzHDKYMm4i9YD5sWPQrQXq5eYTGisLJI-3YBIf02-wAufukQbzE-E5d7oRykUglb5Q_FMqpWS3XLacGKt8Mr5UvURRxffh2dA0X2lfQO2_BgZvAdCrLPWrLNVKHiO_FXf89CP6GTCvBaCkWbaGhjXltFohxlePUFFRtRy3GmPzEC1qs-Z"
                alt="Researchers and academic minds collaborating over high-fidelity mathematical data displays."
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
            </div>

            {/* Floating overlay badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-xl border border-outline-variant/20 hidden md:flex items-center gap-4">
              <div className="bg-primary/10 p-3 rounded text-primary">
                <School className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="text-sm font-sans font-bold text-primary leading-tight">Academic Excellence</p>
                <p className="text-xs font-sans text-on-surface-variant mt-0.5">Global Computer Society Aligned</p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Bento Grid Section */}
      <section className="py-20 bg-surface-container-low border-b border-outline-variant/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-2 font-sans">
                INSTITUTIONAL METRICS
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
                Academic Pulse
              </h2>
              <p className="text-sm font-sans text-on-surface-variant mt-1">
                Latest updates, publications, and upcoming milestones in the machine intelligence landscapes.
              </p>
            </div>
            <button
              onClick={() => {
                setCurrentPage('events');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-primary hover:text-primary-container text-sm font-bold flex items-center gap-2 group transition-colors focus:outline-none"
            >
              View All Milestones
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Staggered Bento Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {/* Featured Research (Bento Big 1 - Left) */}
            <motion.div 
              className="col-span-12 lg:col-span-8 bg-white rounded-xl p-6 border border-outline-variant/20 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 group"
              variants={itemVariants}
            >
              <div className="w-full md:w-1/2 h-64 rounded-lg overflow-hidden shrink-0 relative bg-primary/5">
                <img
                  src={NEWS_DATA[0].image}
                  alt={NEWS_DATA[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-between py-1">
                <div>
                  <span className="text-xs font-bold text-secondary tracking-wider block mb-2">
                    {NEWS_DATA[0].category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-serif font-semibold text-on-surface leading-snug mb-3">
                    {NEWS_DATA[0].title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed mb-4 line-clamp-3">
                    {NEWS_DATA[0].description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedNews(NEWS_DATA[0])}
                  className="text-primary hover:text-primary-container text-sm font-bold flex items-center gap-1.5 group/btn transition-colors focus:outline-none text-left w-fit"
                >
                  <FileText className="w-4 h-4" />
                  Read Full Briefing
                  <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>

            {/* Featured Event Promo Box (Bento Big 2 - Right) */}
            <motion.div 
              className="col-span-12 md:col-span-6 lg:col-span-4 bg-primary text-on-primary rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group"
              variants={itemVariants}
            >
              {/* Abstract decorative graphic background */}
              <div className="absolute top-0 right-0 opacity-10 text-on-primary transform translate-x-10 -translate-y-10">
                <Calendar className="w-[180px] h-[180px]" />
              </div>

              <div className="relative z-10">
                <span className="text-xs font-bold text-on-primary/70 bg-white/10 border border-white/20 w-fit px-3 py-1 rounded mb-6 inline-block uppercase">
                  Featured Event
                </span>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-white mb-3">
                  AI Ethics & Policy Symposium 2024
                </h3>
                <p className="text-sm text-primary-fixed-dim/90 mb-6 leading-relaxed">
                  Join global technology leaders and academic scholars debating the policy bounds of generative autonomous systems.
                </p>
              </div>

              <div className="relative z-10 space-y-3 pt-4 border-t border-white/10 text-xs text-on-primary/80">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 shrink-0 text-secondary-container" />
                  <span>Oct 12-14, 2024</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0 text-secondary-container" />
                  <span>Harvard Innovation Lab / Hybrid</span>
                </div>
                <button
                  onClick={() => onEventRegisterClick('isga-2024')}
                  className="w-full mt-4 py-3 bg-secondary-container text-on-secondary-container font-bold rounded hover:bg-secondary-fixed transition-colors active:scale-95 text-xs tracking-wider uppercase text-center"
                >
                  Register Now
                </button>
              </div>
            </motion.div>

            {/* Admissions Banner Card (Bento Small 1) */}
            <motion.div 
              className="col-span-12 md:col-span-6 lg:col-span-4 bg-white rounded-xl p-6 border border-outline-variant/20 shadow-sm flex flex-col justify-between"
              variants={itemVariants}
            >
              <div className="h-40 rounded overflow-hidden relative mb-4 bg-primary/5">
                <img
                  src={NEWS_DATA[1].image}
                  alt={NEWS_DATA[1].title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 bg-white/90 text-primary border border-primary/15 px-2 py-0.5 text-[10px] font-bold rounded">
                  {NEWS_DATA[1].category}
                </span>
              </div>
              <div>
                <h4 className="text-lg font-serif font-semibold text-on-surface mb-2">
                  {NEWS_DATA[1].title}
                </h4>
                <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                  {NEWS_DATA[1].description}
                </p>
              </div>
              <button
                onClick={() => setSelectedNews(NEWS_DATA[1])}
                className="w-full py-2.5 border border-primary text-primary hover:bg-primary/5 rounded font-bold text-xs transition-colors"
              >
                Read Admissions Overview
              </button>
            </motion.div>

            {/* Industry Partners banner (Bento Small 2) */}
            <motion.div 
              className="col-span-12 md:col-span-12 lg:col-span-8 bg-surface-container-highest rounded-xl p-6 border border-outline-variant/25 flex flex-col md:flex-row gap-6 items-center"
              variants={itemVariants}
            >
              <div className="md:w-2/3">
                <span className="text-[10px] font-bold text-primary tracking-wider uppercase block mb-1">
                  COLLABORATIVE ECOSYSTEM
                </span>
                <h4 className="text-xl font-serif font-bold text-primary mb-2">
                  Partnering with Industry Giants
                </h4>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-4">
                  AICAIML operates joint academic fellowships, student training clusters, and research initiatives alongside leading international technology hubs.
                </p>
                <div className="flex flex-wrap gap-4 items-center pt-2 text-xs text-on-surface-variant/80 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Share2 className="w-4 h-4 text-primary" />
                    <span>12 Global Strategic Partners</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GitFork className="w-4 h-4 text-primary" />
                    <span>$15M Funded Grants Program</span>
                  </div>
                </div>
              </div>
              <div className="md:w-1/3 flex justify-center shrink-0">
                <div className="w-24 h-24 bg-primary text-secondary-container rounded-full flex items-center justify-center shadow-lg border border-primary-container/20">
                  <Landmark className="w-10 h-10" />
                </div>
              </div>
            </motion.div>

          </motion.div>

        </div>
      </section>

      {/* CTA section (Join the vanguard) */}
      <section className="py-24 relative overflow-hidden bg-white border-b border-outline-variant/10">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full transform translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 md:px-12 text-center relative z-10">
          <span className="text-xs font-sans font-bold text-secondary tracking-widest uppercase block mb-3">
            Join the Vanguard
          </span>
          <h2 className="text-3xl md:text-[40px] font-serif font-bold text-primary leading-tight mb-6">
            Become a Registered Member Today
          </h2>
          <p className="text-base md:text-lg text-on-surface-variant leading-relaxed mb-10 max-w-2xl mx-auto">
            Gain immediate credentialed access to peer-reviewed research papers, premium calendar event concessions, and list in our global directory of expert AI practitioners.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => {
                setCurrentPage('membership');
                setTimeout(() => {
                  const el = document.getElementById('enroll');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="w-full sm:w-auto bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-all px-8 py-4 rounded font-bold text-sm shadow-md active:scale-95"
            >
              Become a Member Now
            </button>
            <button
              onClick={() => {
                setCurrentPage('membership');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto border border-outline text-on-surface-variant hover:bg-surface-container-low transition-colors px-8 py-4 rounded font-semibold text-sm"
            >
              Explore Tiers & Benefits
            </button>
          </div>
          <p className="text-[11px] font-sans text-on-surface-variant/60 mt-6">
            Trusted and certified by over 15,000+ researchers, engineers, and computer society scholars globally.
          </p>
        </div>
      </section>

      {/* Interactive Research/News Detail Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div 
            className="bg-white rounded-xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-outline-variant/30 flex flex-col"
            id="news-detail-modal"
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-secondary uppercase tracking-wider block mb-1">
                  {selectedNews.category}
                </span>
                <h3 className="text-xl md:text-2xl font-serif font-bold text-primary">
                  {selectedNews.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-xs text-on-surface-variant/80 font-medium mt-2">
                  <span>Published: {selectedNews.date}</span>
                  {selectedNews.author && <span>Lead Scholar: {selectedNews.author}</span>}
                  {selectedNews.readTime && <span>{selectedNews.readTime}</span>}
                </div>
              </div>
              <button
                onClick={() => setSelectedNews(null)}
                className="p-1.5 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant shrink-0"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image & Body */}
            <div className="p-6 space-y-6 overflow-y-auto">
              <div className="h-64 rounded-lg overflow-hidden bg-primary/5">
                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="font-sans text-sm text-on-surface-variant leading-relaxed space-y-4">
                <p className="font-semibold text-on-surface text-base italic">
                  &quot;{selectedNews.description}&quot;
                </p>
                <p>
                  {selectedNews.content || 
                    "AICAIML publishes comprehensive briefings and peer-reviewed studies on optimization frameworks, ethical policies, hardware constraints, and training benchmarks. Members can view structural parameters, complete code repos, and author correspondences in the Digital Library directory."}
                </p>
                <p>
                  Our research cohorts work continuously to standardize AI methodologies and build trustworthy platforms. For further research papers, please browse our Digital Library or register for our membership tracks.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-outline-variant/10 bg-surface-container-lowest flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-xs text-on-surface-variant/60 font-medium">
                © 2026 AICAIML Research Publications
              </span>
              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    setSelectedNews(null);
                    onEnrollClick();
                  }}
                  className="w-full sm:w-auto bg-primary hover:bg-primary-container text-on-primary font-bold px-5 py-2.5 rounded text-xs transition-colors"
                >
                  Apply to AICAIML
                </button>
                <button
                  onClick={() => setSelectedNews(null)}
                  className="w-full sm:w-auto border border-outline text-on-surface-variant hover:bg-surface-container-low px-5 py-2.5 rounded text-xs transition-colors"
                >
                  Close Document
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
