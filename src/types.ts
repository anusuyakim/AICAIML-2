/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId = 'home' | 'membership' | 'events' | 'about';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  category: 'Conference' | 'Seminar' | 'Workshop';
  format: 'In-Person' | 'Virtual' | 'Hybrid';
  location: string;
  image: string;
  featured?: boolean;
}

export interface News {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  image: string;
  content?: string;
  author?: string;
  readTime?: string;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  publications: string[];
  researchFields: string[];
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Tier {
  id: string;
  name: string;
  price: number;
  period: string;
  badge?: string;
  features: string[];
  description: string;
}

export interface MembershipApplication {
  fullName: string;
  email: string;
  affiliation: string;
  tier: string;
  statement: string;
  agreeToTerms: boolean;
}

export interface PaperSubmission {
  title: string;
  abstract: string;
  authors: string;
  email: string;
  researchArea: string;
}

export interface UserRegistration {
  eventId: string;
  eventTitle: string;
  date: string;
  location: string;
  category: string;
  attendeeName: string;
  attendeeEmail: string;
  registrationId: string;
  qrValue: string;
}
