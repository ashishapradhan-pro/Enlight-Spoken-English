export type ProgramCategory = 'all' | 'individuals' | 'teams';

export interface ProgramItem {
  id: string;
  index: string;
  title: string;
  category: 'individuals' | 'teams';
  audience: string;
  formatLabel: string;
  duration: string;
  schedule: string;
  summary: string;
  highlights: string[];
  outcome: string;
  featured?: boolean;
  ctaLabel: string;
}

export interface CurriculumModule {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  focusLine: string;
  topics: string[];
  practiceMethod: string;
  outcome: string;
}

export interface ComparisonRow {
  dimension: string;
  traditional: string;
  enlight: string;
}

export interface OutcomePhase {
  month: string;
  title: string;
  focus: string;
  milestones: string[];
}

export interface StudentReview {
  id: string;
  quote: string;
  authorLabel: string;
  track: string;
  platform: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_IMAGES = {
  heroCoaching: '/src/assets/images/hero_coaching_session_1797698662748.jpg',
  curriculumDiscussion: '/src/assets/images/curriculum_discussion_1797698662395.jpg',
  corporateWorkshop: '/src/assets/images/corporate_workshop_1797698662906.jpg',
} as const;

export const CONTACT_INFO = {
  brandName: 'Enlight Spoken English',
  establishedYear: '2017',
  phonePrimary: '+91 9975075127',
  phonePrimaryRaw: '919975075127',
  whatsappNumber: '+91 9923377325',
  whatsappRaw: '919923377325',
  email: 'info@enlightspokenenglish.com',
  hours: 'Monday – Friday, 9:00 AM – 9:00 PM',
  addressLine1: 'Shree Ganesh, Behind Cummins College',
  addressLine2: 'Shahu Colony, Lane No. 2, Karve Nagar',
  cityPostal: 'Pune 411052, Maharashtra, India',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Enlight+Spoken+English+Karve+Nagar+Pune',
};

export const HERO_FACTS = [
  {
    value: '4.7 / 5',
    label: 'Justdial & 4.6 Google rating',
    detail: 'Nearly 200 verified student reviews',
  },
  {
    value: '44 Sessions',
    label: '3-month flagship track',
    detail: '55 to 66 hours of live guided practice',
  },
  {
    value: '10–15',
    label: 'Learners per batch',
    detail: 'Dedicated speaking time every session',
  },
  {
    value: '15+ Years',
    label: 'Training & corporate background',
    detail: 'TEFL certified · M.A. in English',
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'group-batch',
    index: '01',
    title: 'Spoken English & Fluency Batch',
    category: 'individuals',
    audience: 'Working professionals, graduates & business owners',
    formatLabel: 'Online · Offline · Hybrid',
    duration: '3 Months · 44 Sessions',
    schedule: 'Monday – Friday (flexible morning & evening batches)',
    summary:
      'Our flagship "One Course, Many Skills" program combining practical grammar, pronunciation, vocabulary, public speaking, and workplace communication inside a small peer group.',
    highlights: [
      'Capped at 10–15 learners for active daily speaking',
      'Practical grammar & all 12 tenses without rote drills',
      'Guided role plays, group discussions & presentation rounds',
      'Dedicated peer practice group for ongoing daily fluency',
    ],
    outcome: 'Speak clearly in stand-ups, meetings, interviews, and social conversations without hesitation.',
    featured: true,
    ctaLabel: 'Book Free Demo',
  },
  {
    id: 'personal-coaching',
    index: '02',
    title: 'Personal 1-on-1 Coaching',
    category: 'individuals',
    audience: 'Executives, managers & job seekers on a tight timeline',
    formatLabel: 'Online · In-Person (Pune)',
    duration: 'Custom pace & session count',
    schedule: 'Scheduled around your office hours',
    summary:
      'Private coaching tailored to your exact communication bottlenecks — whether leading client calls, preparing for senior leadership interviews, or fixing persistent mother-tongue hesitation.',
    highlights: [
      'Individual diagnostic assessment before session one',
      'Direct feedback on pronunciation, tone & sentence clarity',
      'Targeted prep for upcoming presentations or HR rounds',
      'Private scheduling for busy project & shift calendars',
    ],
    outcome: 'Fast, measurable progress on your highest-stakes workplace conversations.',
    ctaLabel: 'Enquire for 1-on-1',
  },
  {
    id: 'corporate-training',
    index: '03',
    title: 'Corporate Communication Workshops',
    category: 'teams',
    audience: 'IT teams, BPOs, engineering firms & MNC departments',
    formatLabel: 'On-Site (Pune) · Live Virtual',
    duration: 'Half-day, multi-week & custom retainers',
    schedule: 'Aligned to team sprint & calendar availability',
    summary:
      'Built on Ashish Pradhan’s corporate BPO and project management background to help client-facing teams write sharper emails, run concise meetings, and represent their brand with polish.',
    highlights: [
      'Business email writing & structured status updates',
      'Client call etiquette, active listening & objection handling',
      'Cross-cultural clarity & neutral pronunciation habits',
      'Interactive facilitation instead of passive slide lectures',
    ],
    outcome: 'Fewer misunderstandings, crisper client communication, and more confident team contributors.',
    ctaLabel: 'Request Team Proposal',
  },
  {
    id: 'ielts-toefl',
    index: '04',
    title: 'IELTS & TOEFL Personal Prep',
    category: 'teams',
    audience: 'Students & professionals planning study abroad or migration',
    formatLabel: '1-on-1 Online · Karve Nagar',
    duration: 'Goal-based preparation tracks',
    schedule: 'Flexible weekday slots',
    summary:
      'Focused one-on-one exam readiness across speaking, writing, reading, and listening with timed feedback and structural strategies rather than generic template memorization.',
    highlights: [
      'Speaking mock interviews with detailed band-style critique',
      'Task 1 & Task 2 writing structure, coherence & grammar polish',
      'Listening & reading speed techniques under exam timing',
      'Direct feedback on recurring vocabulary & tense slips',
    ],
    outcome: 'Calm, structured execution across all four proficiency sections on test day.',
    ctaLabel: 'Enquire for IELTS',
  },
];

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'grammar',
    index: '01',
    title: 'Practical Grammar & 12 Tenses',
    shortTitle: 'Practical Grammar',
    focusLine: 'Sentence architecture built for spontaneous speech, not written worksheets.',
    topics: [
      'Core mastery of all 12 tenses in everyday workplace contexts',
      'Subject-verb agreement, prepositions & common Indian-English pitfalls',
      'Framing crisp questions, polite requests & conditional statements',
      'Eliminating word-for-word translation from your first language',
    ],
    practiceMethod: 'Rapid-fire spoken sentence drills and real-time trainer correction during live conversations.',
    outcome: 'Form grammatically accurate sentences instinctively while speaking at a natural pace.',
  },
  {
    id: 'fluency',
    index: '02',
    title: 'Fluency, Vocabulary & Phonetics',
    shortTitle: 'Fluency & Phonetics',
    focusLine: 'Expand active vocabulary and refine pronunciation so listeners understand you the first time.',
    topics: [
      'Active everyday & professional phrasing to replace repetitive filler words',
      'Phonetic awareness, word stress, intonation & pacing control',
      'Structured dialogue writing and conversational turn-taking',
      'Audio-visual comprehension exercises for natural listening flow',
    ],
    practiceMethod: 'Guided dialogue rounds, audio playback reviews, and daily peer speaking prompts.',
    outcome: 'Speak smoothly with varied vocabulary, clearer diction, and steady vocal pace.',
  },
  {
    id: 'confidence',
    index: '03',
    title: 'Confidence & Body Language',
    shortTitle: 'Public Speaking',
    focusLine: 'Move past stage anxiety and speak with composure in front of colleagues and rooms.',
    topics: [
      'Overcoming hesitation, fear of judgment & blanking out mid-sentence',
      'Open posture, eye contact, vocal projection & purposeful pauses',
      'Structuring impromptu talks in 30 seconds under pressure',
      'Handling Q&A sessions and unexpected follow-up questions',
    ],
    practiceMethod: 'Weekly mini-presentations, impromptu speaking prompts, and supportive peer feedback.',
    outcome: 'Deliver structured updates and presentations with visible confidence and poise.',
  },
  {
    id: 'business',
    index: '04',
    title: 'Workplace & Business Etiquette',
    shortTitle: 'Business Etiquette',
    focusLine: 'Practical corporate polish for emails, client calls, and daily project meetings.',
    topics: [
      'Concise email etiquette: tone, subject lines, escalations & follow-ups',
      'Telephone & video-call etiquette for domestic and international clients',
      'Running stand-ups, sharing status updates & stating blockers clearly',
      'Diplomatic disagreement and professional negotiation phrasing',
    ],
    practiceMethod: 'Simulated client-call role plays and live review of anonymized workplace email drafts.',
    outcome: 'Communicate like a reliable, senior team member across written and spoken channels.',
  },
  {
    id: 'interviews',
    index: '05',
    title: 'Interviews & Group Discussions',
    shortTitle: 'Interviews & GD',
    focusLine: 'Articulate your experience clearly under scrutiny and contribute effectively in group rounds.',
    topics: [
      'Structuring "Tell me about yourself" and project walkthrough answers',
      'Behavioral interview storytelling using clear, concise frameworks',
      'Initiating, supporting & summarizing points in Group Discussions',
      'Handling salary discussions, strengths/weaknesses & curveball questions',
    ],
    practiceMethod: 'Mock HR interviews and moderated group discussion panels with actionable scorecards.',
    outcome: 'Walk into placement drives and lateral interviews with tested, natural answers.',
  },
];

export const METHOD_COMPARISON: ComparisonRow[] = [
  {
    dimension: 'Grammar Focus',
    traditional: 'Long lectures on rules memorized for written tests',
    enlight: 'Applied grammar practiced aloud inside real workplace sentences',
  },
  {
    dimension: 'Batch Size',
    traditional: 'Crowded rooms of 30–60 students where few get to speak',
    enlight: 'Small batches of 10–15 learners with speaking time every class',
  },
  {
    dimension: 'Practice Environment',
    traditional: 'Passive note-taking with minimal feedback on hesitation',
    enlight: 'Role plays, audio-visual exercises, GDs & daily peer practice groups',
  },
  {
    dimension: 'Trainer Background',
    traditional: 'Scripted slides detached from corporate meeting realities',
    enlight: 'TEFL-certified M.A. English trainer with corporate & BPO experience',
  },
];

export const LEARNING_TIMELINE: OutcomePhase[] = [
  {
    month: 'Month 1',
    title: 'Foundation & Sentence Clarity',
    focus: 'Stop translating mentally and build clean, reliable sentence habits.',
    milestones: [
      'Master practical usage of all 12 tenses',
      'Correct frequent grammar and preposition slips',
      'Build comfort speaking every day inside a small peer group',
    ],
  },
  {
    month: 'Month 2',
    title: 'Workplace Fluency & Pronunciation',
    focus: 'Expand active expression for emails, client calls, and team meetings.',
    milestones: [
      'Refine pacing, intonation & phonetic clarity',
      'Practice business email and telephone etiquette',
      'Replace filler words with concise professional phrasing',
    ],
  },
  {
    month: 'Month 3',
    title: 'Stage, GD & Interview Readiness',
    focus: 'Apply everything under real speaking pressure with structured feedback.',
    milestones: [
      'Lead mini-presentations and moderated group discussions',
      'Complete mock HR & role-specific interview drills',
      'Leave with a repeatable habit for lifelong fluency',
    ],
  },
];

export const TRAINER_PROFILE = {
  name: 'Ashish Pradhan',
  role: 'Founder & Head Trainer',
  location: 'Karve Nagar, Pune',
  quote:
    'Fluency is rarely a knowledge problem — most adults already know far more English than they trust themselves to speak. Our classroom replaces hesitation with daily guided practice.',
  bio: [
    'Before founding Enlight Spoken English full-time in 2017, Ashish built more than a decade of corporate experience spanning BPOs and project management. That dual background shapes every lesson: theory is stripped down to what genuinely helps you sound clear during a real client call, stand-up, or appraisal meeting.',
    'Holding an M.A. in English (2006) and an international TEFL certification, he personally leads small-batch, 1-on-1, and corporate training programs so learners receive attentive feedback rather than generic textbook lectures.',
  ],
  credentials: [
    { label: 'Education', value: 'M.A. in English (2006)' },
    { label: 'Certification', value: 'International TEFL Certified Trainer' },
    { label: 'Experience', value: '15+ Years in Corporate & Language Training' },
    { label: 'Institute', value: 'Enlight Spoken English, est. 2017' },
  ],
};

export const STUDENT_REVIEWS: StudentReview[] = [
  {
    id: 'rev-1',
    quote:
      'I understood English well but hesitated every time I had to unmute during client calls. The small batch size meant I had to speak in every single class, and Ashish sir corrected my sentence structure gently without making me self-conscious.',
    authorLabel: 'Working Professional, IT Services',
    track: 'Spoken English Batch · Hybrid',
    platform: 'Justdial Review Theme',
  },
  {
    id: 'rev-2',
    quote:
      'Instead of handing us grammar sheets to memorize, every rule was tied to daily conversation, group discussions, and role plays. By the end of the 3-month batch, I cleared my campus interviews with far more confidence than when I started.',
    authorLabel: 'Engineering Graduate, Karve Nagar',
    track: 'Group Batch & Interview Prep',
    platform: 'Google Review Theme',
  },
  {
    id: 'rev-3',
    quote:
      'Flexible morning and evening timings made it realistic to attend alongside office hours. Ashish sir brings practical corporate context into email etiquette, presentations, and team discussions — very different from school-level classes.',
    authorLabel: 'Team Lead, Pune',
    track: 'Personal & Business Communication',
    platform: 'Community Feedback Theme',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are batch timings suitable for working professionals?',
    answer:
      'Yes. Because many learners work corporate or IT schedules, batches run Monday to Friday with morning and evening options. You can choose online, in-person at Karve Nagar, or a hybrid format.',
  },
  {
    id: 'faq-2',
    question: 'How long is the flagship Spoken English course?',
    answer:
      'The group batch spans 3 months (approximately 44 structured sessions totaling 55 to 66 hours). It covers practical grammar, pronunciation, vocabulary, public speaking, business etiquette, group discussions, and interview preparation.',
  },
  {
    id: 'faq-3',
    question: 'How many students are in one batch?',
    answer:
      'Group batches are kept small — typically 10 to 15 learners — so everyone participates actively in conversations, role plays, and presentations with individual trainer feedback.',
  },
  {
    id: 'faq-4',
    question: 'How do I know the fees and right batch level for me?',
    answer:
      'Fees depend on whether you select group training, hybrid offline sessions, personal 1-on-1 coaching, corporate workshops, or IELTS prep. Book a free demo session first so we can assess your current comfort level and share exact batch schedules and fees.',
  },
  {
    id: 'faq-5',
    question: 'Is there speaking practice outside regular class hours?',
    answer:
      'Yes. Learners join dedicated peer practice groups alongside the 5-day weekly classes, giving you consistent daily speaking reps that help build lasting fluency faster.',
  },
  {
    id: 'faq-6',
    question: 'Where is the Pune classroom located?',
    answer:
      'Our institute is located at Shree Ganesh, Behind Cummins College, Shahu Colony, Lane No. 2, Karve Nagar, Pune – 411052, Maharashtra. Online learners can join live from anywhere in India or abroad.',
  },
];
