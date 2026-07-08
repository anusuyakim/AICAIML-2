/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Event, News, Leader, Benefit, Tier } from './types';

export const EVENTS_DATA: Event[] = [
  {
    id: 'csi-annual-2024',
    title: '58th CSI National & International Annual Convention',
    description: 'The flagship annual gathering of computing experts, industry leaders, and academic researchers in India, debating "Quantum Computing, Cyber Security & GenAI Governance" in the global landscape.',
    date: 'Dec 15-17, 2024',
    category: 'Conference',
    format: 'Hybrid',
    location: 'New Delhi, India',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjtANS6q0GtE7gWVOqqS_3NYd0DBUEaLtdAgVteZn38ZW-5etrGQKp6h59Wds8qHZvTEW8wxo4TENqHiQRIP1nSRktyTdjss5jJvASYqPgxwJn3L6SzTt2DlbWzmjerptOOikqn5DdWEz9OytLhSMcDhjyY-UeqhRG-Jwn3NFJBVi_kBKL8JNpZaCRkBSy1Te_p4jcIhzL8kvg7ovtE9VIopLZBHivkwJhXLwRoVACXt0KM5oGi5trD7h2jAjOUpvxAucrvUns-dZ6',
    featured: true,
  },
  {
    id: 'csi-student-conv',
    title: 'National Student Convention & Coding Hackathon',
    description: 'Empowering over 500 CSI student branches across India. Features paper presentation contests, real-time algorithmic coding challenges, and hands-on developer workshops.',
    date: 'August 24, 2024',
    category: 'Workshop',
    format: 'In-Person',
    location: 'CSI Academic Center, Chennai',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCE4lLuwX8XgyhRtwQT0HQ2J89-Kb-sCmzwGdtDcYO9_o_YqOurNZhfsg1RnhnJfghxZJRbXwvCWyOQDtvaIu99g9GZdVpxaiFCljnMg2RH6nxiTnYfecCIIMv9OsupuaEp2Z7lWL-saV8SHZxbuKp5-Uj_AFfsTzyvhY8BE5SbxvlDUuZhoJaEfUcCwWp6r_rpinbeTK0YwMojWXGHaYOXxgDE88NItinfDM25S8EQgifeZyXdi0EdcnwcI2v5GhovhqVNaTqPJyq8',
  },
  {
    id: 'sig-cybersec-seminar',
    title: 'CSI Special Interest Group (SIG) on Cyber Security Summit',
    description: 'A critical interactive seminar exploring cryptography, digital forensics, and proactive defense protocols in highly vulnerable critical infrastructure systems.',
    date: 'September 05, 2024',
    category: 'Seminar',
    format: 'Hybrid',
    location: 'Mumbai IT Chapter Hub & Virtual',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtE6IzjbW4w6TwU9kMFjZB7EyJDtTUOOu7fQ0ZoNtO9DP2ErIvdPeYV-E76WsMMAcMv2WnY5Mo72D_s-ADJ6krRVybBpXQvy7CB6kYbeK6lfvArXVhYY0ITnI1uvzoZhg3WkNiBONtAsEl2JlpBc5hKkKF74aprVeTU4QLK-Dme5Oxx3wtcrAzXNswU5pZMigMyNggVHYJAJcjN9qSunK7zJSawtOJJ59kcJZAAkdCtFo14CglqNtlZA8qSSv_zS5l1-5BFFb6_z6E',
  },
  {
    id: 'sig-data-workshop',
    title: 'Specialist Workshop: Big Data Analytics & IoT Architectures',
    description: 'A deep-dive technical workshop on stream processing, edge intelligence, and distributed databases under Division II (Software Systems).',
    date: 'September 18, 2024',
    category: 'Workshop',
    format: 'Virtual',
    location: 'Online Portal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdzq3gClq4AB80ENI6O-qbB5a07qISHSK88cCP1qs8pVxumephNa7yhW28klan2zaeXhz_YIHDDvWPP9bCVNSFBEtZAJqeiGFPUASr24joxaiK8xZdkh10LNxBVJVSQ4NlE2Q-2YjTXqdiQ4C8JwNdpAI0wQ1F7VoemEg9oTw5Z7wT5tyvc1poz8W6CHCBudvZZQOSinLc1Sl8JuKipjFLDDdIQJHRfLyo_VD79azqnlBWWx2-RXZ0Krxh7C5Q5SWj8JUq_x6it9EB',
  },
  {
    id: 'div5-edu-con',
    title: 'National Conference on Computing Pedagogy & Research',
    description: 'Hosted by CSI Division V (Education & Research), exploring AI-driven tutoring frameworks, open academic curricula standards, and collaborative research funding strategies.',
    date: 'October 02, 2024',
    category: 'Seminar',
    format: 'In-Person',
    location: 'Indian Institute of Science, Bengaluru',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPXbr_Pqgu3vqgPX5nV2JOpitAVyE1gLca1RtZvxdJrqf8oaFF9T5xO9le8V_tryxnRZq0t1pe5wFv__Q6wodfwt3qRpcE8dlU6ZFRr0_oihvCP6OxqFC6D5NbcZwtDMuRSufA5VDe_KFsdvbeJJgljOHySKeVE4uwmrZth4di9gw-ROTawn6Alm2oRRYzh381fj3AgZZxZ5EaHKpNUEqzimGXreal94BQAjWx3b8CGmGEjpZSFoWgP0HZIrEH4vvVno2EV-7CeEPf',
  },
  {
    id: 'csi-regional-meet',
    title: 'CSI Region-III Technical Paper Symposium',
    description: 'Bringing together computing professionals, academics, and research fellows across regional chapters to evaluate cutting-edge monographs in engineering sciences.',
    date: 'October 25, 2024',
    category: 'Conference',
    format: 'In-Person',
    location: 'Pramukh Swami Science College, Gujarat',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCJSMmn2da_5Y7zh1FHLQ4FVAhvdap_boLgbYjD1A5KVKOKM_jEFh-Ykm3By79tv503xRl3fp5WbDbt1j8jwCmwPWWZ-Fw81URQwTvZHdqbf2ZX6VbfV5AXMAS5h4T_9mESF3o5tTwoMb2d7As8qQwfKZ9n1GokPD1bJWi8F7AZQ9k9bgglwFYN6FDrIpr9v7_OVTvB4nUmmA2nL9dfNKWZ4CIzYdYSnJkTeBs2qOu0julZfbfZ6oKOiaCK4ncB42MFOSOCjD0r5gjt',
  },
  {
    id: 'div4-telecom',
    title: 'Division IV Symposium: 6G Systems & Edge Computing Standards',
    description: 'Analyzing computational efficiency, green communication protocols, unified cellular standards, and low-latency network constraints for scalable computing grids.',
    date: 'November 12, 2024',
    category: 'Workshop',
    format: 'Virtual',
    location: 'CSI Webinar Hub',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD7dnuiYXKOqgTzOZaR1g3p8IXphkATxp0tMHivUoTv0zMbZddBqtEGy0qtIOWDGFHPYaUIqwQg_4kWYHpjCcTY_jTZipyJRiy2qw6mm-12cw5pbMbnmSbNa6bsxJxwQX4OckmgI0X347yXAmaeyHYqlwAsMzXKv_04mULP1x1Dk1uFot-Pn69sNMVUbv1gBthAm2HQBUprveO9nA0BoswKjsHApb8H8qFrA-HNnKER7rtl7neo6FEhhqEotr_nDO_7qwucE4oUUz33',
  }
];

export const NEWS_DATA: News[] = [
  {
    id: 'news-1',
    title: 'July Issue of CSI Communications Monthly Journal Released',
    description: 'Our flagship publication features breakthrough monographs on quantum neural networks, digital public infrastructure (DPI) standards, and AI safety framework alignments.',
    category: 'CSI COMMUNICATIONS',
    date: 'July 05, 2026',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzXomq5jFMKOB2s_xLUee2DPeUeC2VitcVlp_TXpITPNzGecQI7aW0Yr-o-3ATKTu3VXnmJ-4REQARw6YP6cjIKAy0wrRVsj9DlkFURUuJUiqOEUD7w2xBgCvDr-rLHFyl4wvuRazZuBtc2iEnaSCSH1H9a0NuINn1-f7yZFhWTF6cAgPOlJ4fS6t3WWqVdhk4Np-RJz0XfoTNkAKSLHofBdIo2xb6_Ji0LtR6sLt4m1rdvV8ZW7CPOWYpZu-0ZqpRkpysmsZR8GEd',
    readTime: '6 min read',
    author: 'Prof. Vipin Tyagi, Hon. Chief Editor',
    content: 'The July 2026 edition of CSI Communications stands fully digitized. It includes peer-reviewed reviews of national cryptographic protocols, neural architecture search breakthroughs, and detailed administrative reports from active regional student conventions. Members can download their complimentary copies from the digital repository portal.'
  },
  {
    id: 'news-2',
    title: 'Admissions Open for CSI Accredited Certification Programs',
    description: 'Enrolment slots are now open for CSI professional qualifications, including the prestigious Certified Software System Analyst and Advanced Intelligence Practitioner designations.',
    category: 'PROFESSIONAL EDUCATION',
    date: 'June 28, 2026',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTKlOyCLS6a-G8EIU319Wc7m8oXN6XJPAb-ZEk4dvpVvcimIc9B7x6KtNk4c1VVwgnLY9-DK3rDX-UU56MVc9M1Jf6D2Poj2CxryaxIsbDoT3pvE5sO1AKpKicc7Diz4gkJHNU9IIo2LYyJ_NU6Bwp8qw1o30_K8BDVb4_EDMfc3h9GxKsYBr9GGtP_XC0eovLSTobdMyLvO79a9JULraBhR-azadqknMaSJo-E0-CtolzwP1GFDzUzblhsnjtZvFELHLHa7gILGZ0',
    readTime: '4 min read',
    author: 'Prof. M. N. Hoda, Division V Chair',
    content: 'Candidates can now register for the professional certifications and advanced fellowship programs slated for Fall 2026. Aligned with computing industry requirements, the CSI credential program provides rigorous training modules, dedicated cluster compute hours, and mentorship from recognized academic fellows.'
  }
];

export const LEADERSHIP_DATA: Leader[] = [
  {
    id: 'vipin-tyagi',
    name: 'Prof. Vipin Tyagi',
    role: 'National President & Academic Chair',
    bio: 'An esteemed researcher in parallel processing, computer graphics, and distributed systems, Prof. Tyagi has chaired several national steering panels on ICT framework policies and standards.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZQY1Fjl9JGxXeTy5SQIaWKdTY7rIIxY3nARSbRlGINlf4KXfS39oGDSyxYN0Tz19dAlixRRbpeGBPLedJ1LbwJTs2PooSUKec-DhhV6HUxdRFQ_o29_epWw_9eD93YGSzlZFPy7a2f8vezNAALCeWbA96xIpV-WCwHPTXWIxnbUdDEiD-NNFecShlxW8s3ZoYv1miOBav9pDfjduoKdVaJajVWAK1BRo2QieTru0V6VABUD5Hx_zqx8fNQC6mmzKjXRf4wK8yNQXy',
    publications: [
      'Advanced Parallel Architectures for Cryptographic Protocols (IEEE Transactions on Computing, 2024)',
      'A Comprehensive Framework for Distributed Public Systems in Developing Regions (ACM Digital, 2022)'
    ],
    researchFields: ['Parallel Processing', 'Distributed Computing', 'ICT Policy Standards']
  },
  {
    id: 'mn-hoda',
    name: 'Prof. M. N. Hoda',
    role: 'Vice President & Head of SIGs',
    bio: 'Pioneering software systems engineering scholar, Prof. Hoda oversees the coordination of CSI Special Interest Groups (SIGs) across artificial intelligence, cybersecurity, cloud platforms, and cyber-physical systems.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6unJolgBLKsI1HAPIS6apkdo1fOrxgOIoXQ4kR2C6LFfRJj72aJsQkzI_M8K6f8FE_4RK4m3Y7CGMC7nof2fIiaf1YldiP6r_0eQl6l7XiCdgUBGyoKgp_msxsmgUsHdtklXso392IAEOyHkBkcyfNFzNZfy4gKtXDhQ2teSGOZ2RsXeASOIZLGc8OQnV2FvW9WwClaKyHxTzp3ccPxoHepQoaluVtE5tSsF5onKkj5Zb4UFrVyG9J4ZnlcZm-a98kQ0Z9wIbzqPw',
    publications: [
      'Evolution of Agile Methodologies in Large-Scale Indian IT Labs (Software Systems Journal, 2025)',
      'AI Alignment Policies for Public Sector Digital Services (CSI Transactions on ICT, 2023)'
    ],
    researchFields: ['Software Systems Engineering', 'Special Interest Group Coordination', 'Ethical AI Policies']
  },
  {
    id: 'alistair-thorne',
    name: 'Dr. Alistair Thorne',
    role: 'International Chapter Liaison',
    bio: 'Coordinating international standard alignment, Dr. Thorne integrates CSI’s professional chapters with international bodies including IEEE, ACM, and IFIP (International Federation for Information Processing).',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmxJsbHRLu35HN482ucyHmpwqbi7pGXAwmIxd7mYSO7BZSl1qKeIbEvr_PQRfAFhlzZhfHKtGbLKrWTT16v9aacbD1ElL6KHoou9eRGzQS52JF5bwOANnEan1sCz2DJ-uHOOFKxYK3reGHFNFPEKcrDCXastqkcHr8MEczB-X8K-oF59_I0jdCbXsme2JZmQKtkNroDcAiU-d_E2ugyykQdihGPNg8jMoDKE0J_luaLVtM56Z-USdj8XbFFDuxwHZZbukXevHrj067',
    publications: [
      'Global Computing Standards and Interoperability Paradigms (IFIP Annals, 2024)',
      'Cross-Border Digital Architecture: Bridges and Safeguards (Global Policy Review, 2023)'
    ],
    researchFields: ['Global Computing Standards', 'IFIP Interoperability', 'Joint Research Grants']
  },
  {
    id: 'sarah-chen',
    name: 'Dr. Sarah Chen',
    role: 'National Student Branch Director',
    bio: 'Oversees development, membership, and technical event compliance across all 500+ student branches of the Computer Society of India, supporting academic fellowships and student paper contests.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAkfsptpkiBE4vSNueWA2nHKMhwL1CyBBj3LKTyjogBT0iY9Xy5_nb0kivvvmiuDccc-BfJF3SndVWb2n4EgJx2oIWVMGjtioRmDsXQHWZ5p9Nht_VYHH1XdkI9g0xX2XqezqfTGoy8Ap3vaUKChc9P5pd8w1Cpw9FvPtEbIeMj9R-hCXkTxTb4nAwN0KnodytCeum5a5R-EXbovZs7kNrpBxWZG_JZpOq3VNKvpxROh6xGr4hVQnUdgW5ZvPWlAW7gOeH8tqpzEQzD',
    publications: [
      'Bridging Industry Gaps via Hands-on Coding Bootcamps (Journal of Engineering Education, 2023)',
      'Pedagogical Progress Models in Computer Science Student Chapters (Computing Studies, 2021)'
    ],
    researchFields: ['Computer Science Pedagogy', 'Student Branch Development', 'Equity in Technical Education']
  }
];

export const BENEFITS_DATA: Benefit[] = [
  {
    id: 'csi-publications',
    title: 'CSI Publications & Journals',
    description: 'Get free monthly digital access to CSI Communications and direct peer-review opportunities in CSI Journal of Computing and CSI Transactions on ICT (published in partnership with Springer).',
    iconName: 'BookOpen',
  },
  {
    id: 'regional-network',
    title: '72+ Chapters & SIG Network',
    description: 'Connect with over 100,000 computing professionals, veterans, and academics across our 72 local professional chapters and niche Special Interest Groups.',
    iconName: 'Network',
  },
  {
    id: 'concession-access',
    title: 'Priority Convention Entry',
    description: 'Enjoy priority registration slots and a 25% pricing concession across the CSI Annual Convention, National Student Conventions, and regional technical paper presentations.',
    iconName: 'CalendarRange',
  },
  {
    id: 'awards-recognition',
    title: 'Fellowships & Service Awards',
    description: 'Gain eligibility for prestigious CSI Fellowships, National Young IT Professional awards, and professional excellence recognitions honored at our conventions.',
    iconName: 'GraduationCap',
  }
];

export const TIERS_DATA: Tier[] = [
  {
    id: 'student',
    name: 'Student Member',
    price: 15,
    period: 'year',
    features: [
      'Digital Access to CSI Communications',
      'Affiliation with local CSI Student Branch',
      'Eligibility for CSI National Coding Contests',
      'Concession rates on Student Chapter workshops',
      'Participation in Technical Paper competitions'
    ],
    description: 'Highly affordable introductory access tailored for active graduate, undergraduate, and school computing scholars.',
  },
  {
    id: 'professional',
    name: 'Individual Life Member',
    price: 120,
    period: 'lifetime',
    badge: 'MOST PREFERRED',
    features: [
      'Lifetime Membership Credentials & Certificate',
      'Voting Rights in CSI National Elections',
      'Special Interest Group (SIG) Active Participation',
      'Eligibility to chair Regional Chapters & Divisions',
      'Springer CSI Transactions on ICT digital access',
      '25% pricing concession across all conferences'
    ],
    description: 'The legendary lifetime credential of computer science pioneers, software directors, and academic scholars in India.',
  },
  {
    id: 'institutional',
    name: 'Institutional Member',
    price: 450,
    period: 'year',
    features: [
      'Affiliation for 10 core faculty representatives',
      'Right to establish an active CSI Student Branch',
      'Accreditation assistance & national curriculum reviews',
      'Jointly host regional computing symposia',
      'Access to CSI talent recruitment rosters',
      'Institutional logo listed on the national directory'
    ],
    description: 'Designed for engineering colleges, technology institutions, and enterprises seeking national computer science synergy.',
  }
];
