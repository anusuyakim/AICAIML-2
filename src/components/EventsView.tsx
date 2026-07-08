/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { PageId, Event, UserRegistration, PaperSubmission } from '../types';
import { EVENTS_DATA } from '../data';
import {
  Search,
  Calendar,
  MapPin,
  CheckCircle,
  FileText,
  ArrowRight,
  Sparkles,
  Award,
  Download,
  X,
  Ticket,
  User,
  Mail,
  ShieldCheck,
  HelpCircle
} from 'lucide-react';

interface EventsViewProps {
  setCurrentPage: (page: PageId) => void;
  preselectedEventId: string | null;
  clearPreselectedEvent: () => void;
}

export default function EventsView({
  setCurrentPage,
  preselectedEventId,
  clearPreselectedEvent
}: EventsViewProps) {
  // Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Events');
  const [formatFilter, setFormatFilter] = useState('Any Format');

  // Active registrations
  const [registrations, setRegistrations] = useState<UserRegistration[]>([]);
  const [showPassesDrawer, setShowPassesDrawer] = useState(false);

  // Active modal event for registration
  const [registeringEvent, setRegisteringEvent] = useState<Event | null>(null);

  // Prevent background scrolling when registration modal or passes drawer is open
  useEffect(() => {
    if (registeringEvent || showPassesDrawer) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [registeringEvent, showPassesDrawer]);

  // Registration form
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeeEmail, setAttendeeEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [newlyRegisteredPass, setNewlyRegisteredPass] = useState<UserRegistration | null>(null);

  // Call for Papers form state
  const [paperForm, setPaperForm] = useState<PaperSubmission>({
    title: '',
    authors: '',
    email: '',
    abstract: '',
    researchArea: 'Neural Architectures'
  });
  const [paperSubmitted, setPaperSubmitted] = useState(false);
  const [paperError, setPaperError] = useState('');

  // Load registrations from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('aicaiml_registrations');
      if (saved) {
        setRegistrations(JSON.parse(saved));
      }
    } catch (e) {
      // Ignore storage errors
    }
  }, []);

  // Handle preselected event from home CTA
  useEffect(() => {
    if (preselectedEventId) {
      const found = EVENTS_DATA.find((e) => e.id === preselectedEventId);
      if (found) {
        setRegisteringEvent(found);
      }
      clearPreselectedEvent();
    }
  }, [preselectedEventId, clearPreselectedEvent]);

  const saveRegistrations = (updated: UserRegistration[]) => {
    setRegistrations(updated);
    try {
      localStorage.setItem('aicaiml_registrations', JSON.stringify(updated));
    } catch (e) {
      // Ignore storage errors
    }
  };

  // Filter events
  const filteredEvents = EVENTS_DATA.filter((event) => {
    // Exclude featured from the upcoming grid (since it is shown on top)
    if (event.featured) return false;

    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === 'All Events' || event.category === categoryFilter.replace('s', ''); // Plural safety

    const matchesFormat =
      formatFilter === 'Any Format' || event.format === formatFilter;

    return matchesSearch && matchesCategory && matchesFormat;
  });

  const featuredEvent = EVENTS_DATA.find((e) => e.featured);

  // Handle register submission
  const handleRegisterConfirm = (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!attendeeName.trim()) {
      setFormError('Please enter your full legal name.');
      return;
    }
    if (!attendeeEmail.trim() || !/\S+@\S+\.\S+/.test(attendeeEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (!registeringEvent) return;

    setIsRegistering(true);

    setTimeout(() => {
      const regId = `REG-${Math.floor(100000 + Math.random() * 900000)}`;
      const qrVal = `AICAIML:${registeringEvent.id}:${regId}`;

      const newPass: UserRegistration = {
        eventId: registeringEvent.id,
        eventTitle: registeringEvent.title,
        date: registeringEvent.date,
        location: registeringEvent.location,
        category: registeringEvent.category,
        attendeeName,
        attendeeEmail,
        registrationId: regId,
        qrValue: qrVal
      };

      const updated = [newPass, ...registrations];
      saveRegistrations(updated);

      setNewlyRegisteredPass(newPass);
      setIsRegistering(false);
      setAttendeeName('');
      setAttendeeEmail('');
    }, 1200);
  };

  // Cancel pass
  const handleCancelPass = (regId: string) => {
    if (confirm('Are you sure you want to cancel this event registration pass?')) {
      const updated = registrations.filter((r) => r.registrationId !== regId);
      saveRegistrations(updated);
    }
  };

  // Abstract submission
  const handlePaperSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPaperError('');

    if (!paperForm.title.trim() || !paperForm.authors.trim() || !paperForm.abstract.trim()) {
      setPaperError('Please fill out all mandatory submission fields.');
      return;
    }
    if (!paperForm.email.trim() || !/\S+@\S+\.\S+/.test(paperForm.email)) {
      setPaperError('Please enter a valid corresponding author email.');
      return;
    }
    if (paperForm.abstract.trim().split(/\s+/).length < 30) {
      setPaperError('Abstract should provide adequate context (minimum 30 words).');
      return;
    }

    setPaperSubmitted(true);
  };

  return (
    <div className="bg-background min-h-screen text-on-surface" id="events-view">
      {/* Passes Quick Banner */}
      {registrations.length > 0 && (
        <div className="bg-primary/90 text-on-primary py-2.5 px-6 border-b border-white/10 flex justify-between items-center text-xs font-sans">
          <div className="flex items-center gap-2">
            <Ticket className="w-4 h-4 text-secondary-container" />
            <span>
              You have <strong>{registrations.length}</strong> active academic registration pass(es).
            </span>
          </div>
          <button
            onClick={() => setShowPassesDrawer(true)}
            className="bg-white/15 hover:bg-white/20 transition-all font-bold px-3 py-1 rounded text-[11px] uppercase tracking-wider focus:outline-none"
          >
            Review Passes
          </button>
        </div>
      )}

      {/* Hero Section */}
      <section className="bg-white py-16 text-center max-w-4xl mx-auto px-6 border-b border-outline-variant/10">
        <span className="bg-secondary-container/10 text-secondary font-semibold text-xs tracking-widest px-4 py-1 rounded-full border border-secondary/20 mb-4 inline-block font-sans uppercase">
          Academic Calendar
        </span>
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 tracking-tight">
          Empowering Intelligence Through Shared Knowledge
        </h1>
        <p className="text-base md:text-lg text-on-surface-variant font-sans max-w-3xl mx-auto leading-relaxed">
          Join our global community of academic scholars and computer society engineers. Explore upcoming summits, technical seminars, and deep hands-on training labs designed to set safety bounds on neural frameworks.
        </p>
      </section>

      {/* Filters Form */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        <div className="flex flex-col md:flex-row gap-6 items-end bg-white p-6 rounded-xl border border-outline-variant/20 shadow-sm">
          <div className="flex-grow w-full">
            <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2 font-sans">
              Search Academic Events
            </label>
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search topics, speakers, venues, or keywords..."
                className="w-full bg-primary/5 border-0 border-b border-outline-variant focus:border-primary focus:ring-0 py-3.5 px-3 pl-10 text-sm text-on-surface outline-none"
              />
              <Search className="w-4.5 h-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="min-w-[150px] w-full md:w-auto">
              <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2 font-sans">
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full bg-primary/5 border-0 border-b border-outline-variant focus:border-primary focus:ring-0 py-3.5 px-3 text-sm text-on-surface outline-none cursor-pointer"
              >
                <option value="All Events">All Events</option>
                <option value="Conferences">Conferences</option>
                <option value="Seminars">Seminars</option>
                <option value="Workshops">Workshops</option>
              </select>
            </div>
            <div className="min-w-[150px] w-full md:w-auto">
              <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2 font-sans">
                Format
              </label>
              <select
                value={formatFilter}
                onChange={(e) => setFormatFilter(e.target.value)}
                className="w-full bg-primary/5 border-0 border-b border-outline-variant focus:border-primary focus:ring-0 py-3.5 px-3 text-sm text-on-surface outline-none cursor-pointer"
              >
                <option value="Any Format">Any Format</option>
                <option value="In-Person">In-Person</option>
                <option value="Virtual">Virtual</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Event and Call for Papers Section */}
      {featuredEvent && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Featured Event Card */}
            <div className="lg:col-span-8 group relative overflow-hidden rounded-xl h-[420px] bg-primary text-on-primary shadow-lg border border-primary/10">
              <div 
                className="absolute inset-0 z-0 opacity-35 mix-blend-overlay bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.02]"
                style={{ backgroundImage: `url('${featuredEvent.image}')` }}
              />
              <div className="relative z-10 p-8 flex flex-col h-full justify-end">
                <div className="flex gap-2.5 mb-4">
                  <span className="bg-secondary-container text-on-secondary-container px-3 py-1 font-bold text-[10px] tracking-wider rounded uppercase">
                    Featured Event
                  </span>
                  <span className="bg-white/20 backdrop-blur text-white px-3 py-1 font-semibold text-[10px] tracking-wider rounded uppercase border border-white/10">
                    {featuredEvent.category}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3">
                  {featuredEvent.title}
                </h2>
                <p className="text-sm text-white/80 max-w-2xl mb-6 line-clamp-3 leading-relaxed">
                  {featuredEvent.description}
                </p>
                <div className="flex flex-wrap gap-6 text-xs text-white/90 font-mono mb-6">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-secondary-container" />
                    {featuredEvent.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-secondary-container" />
                    {featuredEvent.location}
                  </span>
                </div>
                <button
                  onClick={() => setRegisteringEvent(featuredEvent)}
                  className="w-fit bg-secondary-container hover:bg-secondary-fixed text-on-secondary-container font-bold px-8 py-3.5 rounded text-xs tracking-wider uppercase transition-all shadow-md active:scale-95"
                >
                  Register Now
                </button>
              </div>
            </div>

            {/* Call for Papers Card */}
            <div className="lg:col-span-4 bg-white border border-outline-variant/20 p-8 flex flex-col justify-center rounded-xl shadow-sm">
              {paperSubmitted ? (
                <div className="space-y-4 text-center py-6" id="paper-success">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-primary">
                    Abstract Indexed Successfully
                  </h3>
                  <p className="text-xs font-sans text-on-surface-variant leading-relaxed">
                    Thank you. Your abstract has been logged into our Peer-Review Queue. Corresponding author verification links have been dispatched.
                  </p>
                  <button
                    onClick={() => {
                      setPaperSubmitted(false);
                      setPaperForm({
                        title: '',
                        authors: '',
                        email: '',
                        abstract: '',
                        researchArea: 'Neural Architectures'
                      });
                    }}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    Submit Another Abstract
                  </button>
                </div>
              ) : (
                <div id="cfp-form-block">
                  <span className="text-[10px] font-bold text-primary tracking-wider uppercase block mb-1">
                    ISGA 2024 ABSTRACTS
                  </span>
                  <h3 className="text-xl font-serif font-bold text-primary mb-3">
                    Call for Papers
                  </h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
                    Submissions for ISGA 2024 are now active. We invite original research monographs centering deep generative models and hardware safety alignment constraints.
                  </p>

                  <form onSubmit={handlePaperSubmit} className="space-y-4">
                    <input
                      type="text"
                      placeholder="Paper Title *"
                      value={paperForm.title}
                      onChange={(e) => setPaperForm({ ...paperForm, title: e.target.value })}
                      className="w-full bg-primary/5 border-0 border-b border-primary/25 focus:border-primary py-2 px-2 text-xs text-on-surface outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Co-authors (comma separated) *"
                      value={paperForm.authors}
                      onChange={(e) => setPaperForm({ ...paperForm, authors: e.target.value })}
                      className="w-full bg-primary/5 border-0 border-b border-primary/25 focus:border-primary py-2 px-2 text-xs text-on-surface outline-none"
                    />
                    <input
                      type="email"
                      placeholder="Corresponding Author Email *"
                      value={paperForm.email}
                      onChange={(e) => setPaperForm({ ...paperForm, email: e.target.value })}
                      className="w-full bg-primary/5 border-0 border-b border-primary/25 focus:border-primary py-2 px-2 text-xs text-on-surface outline-none"
                    />
                    <textarea
                      placeholder="Abstract context (min 30 words) *"
                      rows={3}
                      value={paperForm.abstract}
                      onChange={(e) => setPaperForm({ ...paperForm, abstract: e.target.value })}
                      className="w-full bg-primary/5 border-0 border-b border-primary/25 focus:border-primary py-2 px-2 text-xs text-on-surface outline-none resize-none"
                    />
                    {paperError && (
                      <p className="text-[10px] text-error font-semibold leading-normal">{paperError}</p>
                    )}
                    <button
                      type="submit"
                      className="w-full py-3 bg-primary hover:bg-primary-container text-on-primary rounded font-bold text-xs uppercase tracking-wider transition-colors"
                    >
                      File Monograph Abstract
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pb-24">
        <h3 className="text-xl md:text-2xl font-serif font-bold text-primary mb-8 border-b border-outline-variant/10 pb-2">
          Upcoming Events
        </h3>

        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-lg border border-outline-variant/20 p-12 text-center max-w-md mx-auto space-y-4">
            <HelpCircle className="w-12 h-12 text-primary/40 mx-auto" />
            <h4 className="text-base font-serif font-bold text-primary">No Matching Events</h4>
            <p className="text-xs text-on-surface-variant font-sans">
              There are no academic calendar events matching the selected category, format, or search criteria.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setCategoryFilter('All Events');
                setFormatFilter('Any Format');
              }}
              className="text-xs font-bold text-primary hover:underline"
            >
              Reset Search Parameters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => {
              const isRegistered = registrations.some((r) => r.eventId === event.id);

              return (
                <div
                  key={event.id}
                  className="bg-white border border-outline-variant/20 rounded-xl overflow-hidden flex flex-col hover:-translate-y-2 hover:shadow-lg transition-all"
                  id={`event-card-${event.id}`}
                >
                  <div className="h-48 overflow-hidden relative bg-primary/5 shrink-0">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary border border-primary/10 px-3 py-1 text-[10px] font-bold rounded uppercase tracking-wider">
                      {event.category}
                    </span>
                    <span className="absolute bottom-4 right-4 bg-primary text-on-primary px-2.5 py-0.5 text-[9px] font-mono rounded">
                      {event.format}
                    </span>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-serif font-semibold text-on-surface leading-snug mb-2 line-clamp-1">
                        {event.title}
                      </h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed mb-4 line-clamp-3 font-sans">
                        {event.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-outline-variant/10 text-[11px] text-on-surface-variant/90 font-mono">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="truncate">{event.location}</span>
                      </div>

                      {isRegistered ? (
                        <div className="pt-3">
                          <span className="w-full inline-flex items-center justify-center gap-1.5 bg-primary/10 text-primary border border-primary/15 py-3 rounded text-[11px] font-bold">
                            <CheckCircle className="w-3.5 h-3.5" />
                            Pass Activated
                          </span>
                        </div>
                      ) : (
                        <div className="pt-3">
                          <button
                            onClick={() => setRegisteringEvent(event)}
                            className="w-full py-3 bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed transition-colors font-bold rounded text-[11px] uppercase tracking-wider"
                          >
                            Register Pass
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* REGISTRATION FORM MODAL */}
      {registeringEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div
            className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl border border-outline-variant/30 flex flex-col relative"
            id="registration-modal"
          >
            <button
              onClick={() => {
                setRegisteringEvent(null);
                setNewlyRegisteredPass(null);
                setFormError('');
              }}
              className="absolute top-4 right-4 p-1.5 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {newlyRegisteredPass ? (
              /* Success Printable Ticket Pass */
              <div className="space-y-6 text-center py-4" id="pass-success-print">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-serif font-bold text-primary">
                    Registration Confirmed
                  </h3>
                  <p className="text-xs text-on-surface-variant max-w-xs mx-auto font-sans leading-normal">
                    Scholarly credential pass generated. Please present this file for secure verification on-site or during virtual logs.
                  </p>
                </div>

                {/* Styled Ticket */}
                <div className="border border-outline-variant rounded-lg overflow-hidden bg-surface-container-lowest divide-y divide-dashed divide-outline-variant/40">
                  {/* Top Ticket details */}
                  <div className="p-4 text-left space-y-3">
                    <span className="bg-primary/10 text-primary border border-primary/15 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider font-sans">
                      {newlyRegisteredPass.category} Pass
                    </span>
                    <h4 className="text-sm font-serif font-bold text-primary leading-tight">
                      {newlyRegisteredPass.eventTitle}
                    </h4>
                    <div className="grid grid-cols-2 gap-3 pt-2 text-[10px] font-mono text-on-surface-variant">
                      <div>
                        <span className="block text-[8px] font-bold text-outline font-sans uppercase">Attendee:</span>
                        <span className="text-on-surface font-semibold truncate block">{newlyRegisteredPass.attendeeName}</span>
                      </div>
                      <div>
                        <span className="block text-[8px] font-bold text-outline font-sans uppercase">Pass ID:</span>
                        <span className="text-primary font-bold block">{newlyRegisteredPass.registrationId}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-[8px] font-bold text-outline font-sans uppercase">Session Date:</span>
                        <span className="text-on-surface block truncate">{newlyRegisteredPass.date}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="block text-[8px] font-bold text-outline font-sans uppercase">Venue:</span>
                        <span className="text-on-surface block truncate">{newlyRegisteredPass.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Ticket Barcode representer */}
                  <div className="p-4 bg-surface-container-low flex flex-col items-center justify-center space-y-2">
                    {/* Simulated visual QR structure using simple block lines and colors */}
                    <div className="w-24 h-24 bg-white p-2 border border-outline-variant/30 rounded flex flex-col justify-between items-center relative shadow-sm select-none">
                      {/* Stylized QR placeholder blocks */}
                      <div className="grid grid-cols-4 gap-1 w-full h-full opacity-80">
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-primary rounded-xs"></div>
                        <div className="bg-transparent"></div>
                        <div className="bg-primary rounded-xs"></div>
                      </div>
                    </div>
                    <span className="font-mono text-[8px] tracking-widest text-outline">
                      {newlyRegisteredPass.qrValue}
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    onClick={() => {
                      setRegisteringEvent(null);
                      setNewlyRegisteredPass(null);
                    }}
                    className="flex-1 bg-primary text-on-primary py-2.5 rounded font-bold text-xs uppercase tracking-wider transition-all"
                  >
                    Done
                  </button>
                  <button
                    onClick={() => window.print()}
                    className="border border-outline hover:bg-surface-container-low text-on-surface-variant p-2.5 rounded flex items-center justify-center"
                    title="Print pass"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              /* Registration Form */
              <div className="space-y-4 py-2" id="register-form-block">
                <span className="text-[10px] font-bold text-primary tracking-wider uppercase block font-sans">
                  CONFERENCE PASS REGISTRATION
                </span>
                <h3 className="text-xl font-serif font-bold text-primary leading-tight">
                  {registeringEvent.title}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Provide your credential credentials below to request an active pass for this calendar event.
                </p>

                <div className="space-y-2 py-2 text-xs font-mono text-on-surface-variant/90 border-t border-b border-outline-variant/10">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary shrink-0" />
                    <span>{registeringEvent.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    <span>{registeringEvent.location}</span>
                  </div>
                </div>

                <form onSubmit={handleRegisterConfirm} className="space-y-4 pt-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-primary uppercase tracking-wider flex items-center gap-1">
                      <User className="w-3 h-3" />
                      Full Legal Name
                    </label>
                    <input
                      type="text"
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      placeholder="Prof. Elena Vance"
                      className="w-full bg-primary/5 border-0 border-b border-primary focus:border-secondary focus:ring-0 py-2.5 px-3 text-xs text-on-surface outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-primary uppercase tracking-wider flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      Academic/Org Email
                    </label>
                    <input
                      type="email"
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      placeholder="vance@institute.edu"
                      className="w-full bg-primary/5 border-0 border-b border-primary focus:border-secondary focus:ring-0 py-2.5 px-3 text-xs text-on-surface outline-none"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-error font-semibold">{formError}</p>
                  )}

                  <div className="pt-3 flex gap-3">
                    <button
                      type="submit"
                      disabled={isRegistering}
                      className="flex-1 bg-primary hover:bg-primary-container text-on-primary py-3 rounded font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-80"
                    >
                      {isRegistering ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
                          Indexing Credentials...
                        </>
                      ) : (
                        'Confirm Registration'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegisteringEvent(null)}
                      className="border border-outline text-on-surface-variant hover:bg-surface-container-low px-4 rounded text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PASSES DRAWER */}
      {showPassesDrawer && (
        <div className="fixed inset-0 z-50 flex justify-end p-0 bg-black/50 backdrop-blur-xs animate-fade-in">
          <div
            className="bg-surface-container-low max-w-md w-full h-full p-6 shadow-2xl border-l border-outline-variant/30 flex flex-col overflow-y-auto"
            id="passes-drawer"
          >
            <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4 mb-6">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Ticket className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-serif">My Active Passes</h3>
              </div>
              <button
                onClick={() => setShowPassesDrawer(false)}
                className="p-1.5 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 flex-1 overflow-y-auto">
              {registrations.map((pass) => (
                <div
                  key={pass.registrationId}
                  className="bg-white border border-outline-variant/20 rounded-lg p-4 relative flex flex-col justify-between shadow-sm hover:border-primary/20 transition-all"
                  id={`pass-ticket-${pass.registrationId}`}
                >
                  <button
                    onClick={() => handleCancelPass(pass.registrationId)}
                    className="absolute top-3 right-3 text-on-surface-variant/45 hover:text-error transition-colors p-1"
                    title="Cancel pass"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="space-y-2">
                    <span className="bg-primary/5 text-primary border border-primary/10 px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-sans inline-block">
                      {pass.category} Access
                    </span>
                    <h4 className="text-sm font-serif font-bold text-primary leading-tight pr-6">
                      {pass.eventTitle}
                    </h4>
                    <div className="grid grid-cols-2 gap-2 text-[9px] font-mono text-on-surface-variant leading-relaxed">
                      <div>
                        <span className="text-outline block font-sans text-[7px] uppercase font-bold">Attendee:</span>
                        <span className="text-on-surface truncate block">{pass.attendeeName}</span>
                      </div>
                      <div>
                        <span className="text-outline block font-sans text-[7px] uppercase font-bold">Registration ID:</span>
                        <span className="text-primary font-bold block">{pass.registrationId}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-outline block font-sans text-[7px] uppercase font-bold">Date & venue:</span>
                        <span className="text-on-surface truncate block">{pass.date} | {pass.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-outline-variant/10 flex justify-between items-center text-[10px] font-sans">
                    <span className="text-primary font-bold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Active Credential
                    </span>
                    <button
                      onClick={() => window.print()}
                      className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 text-[9px] font-bold"
                    >
                      <Download className="w-3 h-3" /> Print PDF Pass
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-outline-variant/10 mt-6 bg-surface-container-low">
              <button
                onClick={() => setShowPassesDrawer(false)}
                className="w-full py-3 bg-primary text-on-primary font-bold rounded text-xs uppercase tracking-wider"
              >
                Close Passes Portal
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
