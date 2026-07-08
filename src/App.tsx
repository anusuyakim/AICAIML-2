/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { PageId } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import MembershipView from './components/MembershipView';
import EventsView from './components/EventsView';
import AboutUsView from './components/AboutUsView';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [preselectedEventId, setPreselectedEventId] = useState<string | null>(null);

  const handleEnrollClick = () => {
    setCurrentPage('membership');
    setTimeout(() => {
      const el = document.getElementById('enroll');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const handleEventRegisterClick = (eventId: string) => {
    setPreselectedEventId(eventId);
    setCurrentPage('events');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearPreselectedEvent = () => {
    setPreselectedEventId(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-on-surface select-none selection:bg-secondary-container selection:text-on-secondary-container">
      {/* Universal Header */}
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onEnrollClick={handleEnrollClick}
      />

      {/* Main View Render */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomeView
            setCurrentPage={setCurrentPage}
            onEnrollClick={handleEnrollClick}
            onEventRegisterClick={handleEventRegisterClick}
          />
        )}
        {currentPage === 'membership' && (
          <MembershipView setCurrentPage={setCurrentPage} />
        )}
        {currentPage === 'events' && (
          <EventsView
            setCurrentPage={setCurrentPage}
            preselectedEventId={preselectedEventId}
            clearPreselectedEvent={clearPreselectedEvent}
          />
        )}
        {currentPage === 'about' && (
          <AboutUsView setCurrentPage={setCurrentPage} />
        )}
      </main>

      {/* Universal Footer */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
