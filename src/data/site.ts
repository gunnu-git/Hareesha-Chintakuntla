export const SITE = {
  businessName: 'FirstBell',
  founderName: 'Allu Harisha',
  founderFirstName: 'Harisha',
  whoWeHelp: 'Schools',
  city: 'Hyderabad',
  bookingUrl: 'https://cal.com/free-20-minute-school-ai-demo',
  aboutFallback:
    'We help private schools in Hyderabad reply to parents on WhatsApp and turn late messages into ready enquiries.',
} as const;

export interface ChatMessage {
  sender: 'parent' | 'school';
  text: string;
  label?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  shortLabel: string;
  changeHeading: string;
  changeDescription: string;
  bonusNote: string;
  iconKey: 'moon' | 'desk';
  image: string;
  imageAlt: string;
  sampleTitle: string;
  whatYouGet: string;
  whatChanges: string;
  overlaySender: string;
  overlayMessage: string;
  overlayMeta: string;
  chatMessages: ChatMessage[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'night-replies',
    name: 'The Night Replies Fix',
    shortLabel: 'Night Replies',
    changeHeading: 'Your night enquiries go quiet until morning',
    changeDescription:
      'A WhatsApp bot answers parents at night with your fees and age limits, then takes their name and number. You wake up to ready enquiries.',
    bonusNote:
      'We write the answers with you, and you check the bot before it goes live.',
    iconKey: 'moon',
    image: '/images/work-1.jpg',
    imageAlt:
      'Front desk staff member at a sunlit private school reception in Hyderabad smiling while checking her phone',
    sampleTitle: 'The Night Replies Fix',
    whatYouGet:
      'A WhatsApp bot set up with your fees, age limits, and class details. We write every answer with you, and you approve it before it goes live.',
    whatChanges:
      'Parents who message after school hours get clear answers right away and leave their name and number. You wake up to ready enquiries.',
    overlaySender: 'New parent enquiry',
    overlayMessage: 'Shared name and number for morning callback.',
    overlayMeta: 'WhatsApp reply saved',
    chatMessages: [
      {
        sender: 'parent',
        text: 'Hello, do you have seats open for Grade 1? What are your fees and age limit?',
      },
      {
        sender: 'school',
        text: 'Hello. Thank you for writing to our school. We can share our fee details and age criteria for Grade 1 right here.',
      },
      {
        sender: 'school',
        text: 'May I take your name and phone number so our admission desk can call you back?',
      },
      {
        sender: 'parent',
        text: 'Sure, I am Kavitha Reddy. Please call me on my mobile number.',
      },
      {
        sender: 'school',
        text: 'Thank you, Kavitha. Your enquiry is saved for our team. We will reach out when the desk opens.',
      },
    ],
  },
  {
    id: 'admission-desk',
    name: 'The Admission Desk Fix',
    shortLabel: 'Admission Desk',
    changeHeading: 'Your front desk answers the same questions all day',
    changeDescription:
      'A WhatsApp flow handles repeat admission questions and shares visit timings so your staff can focus on families standing in front of them.',
    bonusNote:
      'We match every reply to your admission process, and you review it before launch.',
    iconKey: 'desk',
    image: '/images/work-2.jpg',
    imageAlt:
      'Private school owner pausing in a calm sunlit school courtyard in Hyderabad while glancing at his phone',
    sampleTitle: 'The Admission Desk Fix',
    whatYouGet:
      'A WhatsApp admission flow covering repeat questions, campus visit details, and parent contact collection built for your private school.',
    whatChanges:
      'Your front desk stops repeating the same basics over messages and spends more attention on walk-ins and scheduled family visits.',
    overlaySender: 'Admission desk update',
    overlayMessage: 'Parent received visit details and left contact info.',
    overlayMeta: 'Ready for follow-up',
    chatMessages: [
      {
        sender: 'parent',
        text: 'Hi, when can we visit the campus and what documents should we bring?',
      },
      {
        sender: 'school',
        text: 'We would be glad to welcome you. I have shared our visiting hours and the simple checklist for your visit.',
      },
      {
        sender: 'parent',
        text: 'That helps a lot. Can someone confirm our slot before we come?',
      },
      {
        sender: 'school',
        text: 'Yes. Share your preferred day and child’s class, and our admission desk will confirm with you.',
      },
    ],
  },
];

export const PARENT_EXPERIENCE_PHOTO = {
  image: '/images/work-3.jpg',
  alt: 'Smiling mother leaving a modern sunlit private school entrance in Hyderabad with her phone in hand',
  overlayTitle: 'Campus visit ready',
  overlayBody: 'Clear answers shared on WhatsApp before the visit.',
};

export const CLOSING_PHOTO = {
  image: '/images/place.jpg',
  alt: 'Wide calm interior view of a modern private school reception atrium in Hyderabad with warm wood and daylight',
};

export const MARQUEE_ROW_ONE = [
  'The Night Replies Fix',
  'The Admission Desk Fix',
  'The Night Replies Fix',
  'The Admission Desk Fix',
];

export const MARQUEE_ROW_TWO = [
  'For Schools',
  'Hyderabad',
  'Runs on your WhatsApp',
  'For Schools',
  'Hyderabad',
  'Runs on your WhatsApp',
];

export const STEPS = [
  {
    number: '1',
    title: 'Book your free audit call',
    body: 'Pick a time that suits your school day. We talk through how parents reach you now.',
  },
  {
    number: '2',
    title: 'Get your plan',
    body: 'You leave the call knowing where enquiries slip away and what to automate first on WhatsApp.',
  },
  {
    number: '3',
    title: 'We set it up on your WhatsApp',
    body: 'We write the replies with you, you check every message, and then it goes live for your parents.',
  },
];

export const AUDIT_TAKEAWAYS = [
  'Where you lose parents and enquiries today',
  'What to automate first on your WhatsApp',
  'A clear price for your school',
];

export const FAQS = [
  {
    question: 'Who is this for?',
    answer:
      'FirstBell is built for private schools in Hyderabad that receive parent admission enquiries on WhatsApp.',
  },
  {
    question: 'What does it cost?',
    answer:
      'It depends on your school. You get a plan and a clear price on the free audit call.',
  },
  {
    question: 'What do you set up?',
    answer:
      'We set up The Night Replies Fix and The Admission Desk Fix on your WhatsApp. We write the answers with you, and you check the bot before it goes live.',
  },
  {
    question: 'How do we start?',
    answer:
      'Book a free audit call using the button on this page. It is a free 1:1 call with Harisha, and you leave with a plan for your school.',
  },
];
