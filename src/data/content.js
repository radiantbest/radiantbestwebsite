// Site copy for the home intro, What Sets Us Apart, AI Smart Coaching, testimonials and the coach profile.

export const COACHING_INTRO = {
  title: 'What is leadership coaching?',
  paragraphs: [
    'A title and a team make you a manager. Leadership asks for more: knowing yourself, bringing out the best in the people around you and making a difference that reaches beyond your own desk.',
    'Leadership coaching is a one-to-one partnership with a trained coach. Together you look at the challenges in front of you, recognise the strengths you already have, question the beliefs that hold you back and find options you had not considered.',
    'A coach won’t hand you ready-made answers or tell you what to do, and that is where coaching differs from training and mentoring. The coach listens closely, asks questions that make you think and gives you room to reflect. You work out your own answers, choose deliberately and follow through.',
    'The point is practical. What you work out in a session should show up the following week, in how you run a meeting, handle a difficult colleague or make the decision you have been putting off.',
  ],
  benefitsTitle: 'What can coaching help with?',
  benefitsLead: 'Leaders usually come to coaching to work on one or more of these:',
  benefits: [
    { title: 'Making better decisions', text: 'Weigh up complex situations and alternatives, get past indecision and make choices you can stand behind.', icon: 'Scale' },
    { title: 'Handling difficult conversations', text: 'Deal with conflict, sensitive discussions and feedback, and disagree with people without damaging the relationship.', icon: 'MessagesSquare' },
    { title: 'Building a team that delivers', text: 'Delegate properly, develop your people, address performance gaps and build a team where people take ownership.', icon: 'Users' },
    { title: 'Communicating clearly', text: 'Present ideas convincingly, influence stakeholders and get your team behind shared goals.', icon: 'Megaphone' },
    { title: 'Leading through change', text: 'Manage reorganisations, competing priorities and new responsibilities, and keep your team steady while things shift.', icon: 'Waves' },
    { title: 'Getting the right work done', text: 'Prioritise, manage your time, clear bottlenecks and put your effort into the work that moves results.', icon: 'Gauge' },
    { title: 'Preparing for a bigger role', text: 'Step up into senior leadership, build executive presence and develop what you will need for larger responsibilities.', icon: 'Mountain' },
    { title: 'Keeping work and life in balance', text: 'Handle the pressure that comes with leadership, set healthy boundaries and keep performing without wearing yourself down.', icon: 'HeartPulse' },
  ],
  closing: 'You don’t need to work on all eight. Pick the one or two that matter most right now, and we will agree how progress will be measured before we begin.',
};

// What Sets Us Apart: eight items, shown two per row.
export const USP = {
  title: 'What sets us apart',
  items: [
    { title: 'Built around you', points: ['Each programme is designed around the leader’s goals, context and style. There is no standard curriculum.', 'We start with a diagnostic, so the coaching is based on evidence rather than assumptions.'], icon: 'Fingerprint' },
    { title: 'Tied to business outcomes', points: ['Each engagement is linked to measurable goals that we agree with you at the start.', 'Progress is tracked with before-and-after assessments, and you get clear reports.'], icon: 'Target' },
    { title: 'An ongoing relationship', points: ['Coaching runs as a continuous relationship rather than a one-off workshop, so new habits have time to form and show up in daily work.', 'Short check-ins between sessions keep things moving.'], icon: 'Infinity' },
    { title: 'Experienced, ICF-credentialed coaches', points: ['Our coaches have been leaders in their own fields. They bring experience from different industries as well as coaching expertise, and hold International Coaching Federation credentials.', 'Each leader is matched with a coach for fit, not for whoever happens to be free.'], icon: 'BadgeCheck' },
    { title: 'More than skills', points: ['We also work on mindset, relationships and wellbeing, because leaders who look after these keep performing well for longer.'], icon: 'Sun' },
    { title: 'Linked to your organisation’s plans', points: ['We align coaching with your strategy, culture and succession needs, so one leader’s progress benefits the team around them.'], icon: 'Network' },
    { title: 'Confidential and ethical', points: ['What is said in coaching stays private.', 'We follow recognised professional ethics and tell you plainly how any data is used.'], icon: 'ShieldCheck' },
    { title: 'Human-led, AI-enabled', points: ['We use AI to prepare better and to make coaching easier to access. The relationship is still between you and your coach.'], icon: 'Sparkles' },
  ],
};

// AI Smart Coaching page
export const AI_COACHING = {
  title: 'AI Smart Coaching',
  subtitle: 'AI takes care of the preparation and the admin. The coaching itself stays with people.',
  aiTitle: 'Where AI helps',
  ai: [
    { title: 'Better preparation', text: 'Notes from past sessions, assessments and goals are summarised, so your coach walks in prepared.', icon: 'ClipboardList' },
    { title: 'Practice between sessions', text: 'Rehearse a tough conversation or a piece of feedback whenever you like.', icon: 'Repeat' },
    { title: 'Personalised nudges', text: 'Timely prompts and short lessons keep your goals in front of you.', icon: 'BellRing' },
    { title: 'Clearer progress', text: 'Patterns in feedback and engagement show what is changing.', icon: 'LineChart' },
    { title: 'Less admin, more coaching', text: 'Notes, scheduling and reports are automated.', icon: 'CalendarCheck' },
    { title: 'Human judgement first', text: 'AI supports the work. It does not replace your coach’s insight, empathy or ethics.', icon: 'UserCheck' },
  ],
  humanTitle: 'What stays 100% human',
  human: [
    { title: 'The conversation itself', text: 'A person, not a prompt. Your coach listens, responds in the moment and pushes back when it helps.', icon: 'MessagesSquare' },
    { title: 'What isn’t said', text: 'We notice pauses, tone and shifts in energy. As ICF points out, AI can’t evoke awareness through silence, and silence is one of the most useful tools we have.', icon: 'Ear' },
    { title: 'Trust and safety', text: 'Earned over time through presence, consistency and confidentiality.', icon: 'ShieldCheck' },
    { title: 'Challenging with care', text: 'Knowing when to push, when to pause and when to simply listen.', icon: 'HeartHandshake' },
    { title: 'Sensitive moments', text: 'Setbacks, conflict and burnout need empathy and discretion.', icon: 'HandHeart' },
    { title: 'Ethical decisions', text: 'We help you weigh priorities and the effect on people. The final call is yours.', icon: 'Scale' },
    { title: 'Your context', text: 'Culture, office politics and the realities of your industry, read with nuance.', icon: 'Globe' },
    { title: 'Progress and accountability', text: 'Encouragement and honest feedback from someone who wants you to succeed.', icon: 'Target' },
  ],
};

// Client testimonials. Quotes and highlights are verbatim from clients: do not edit them.
export const TESTIMONIALS = [
  {
    name: 'Anushree Tendolkar',
    role: 'Co-Founder, Dhirty Hands',
    tag: 'Entrepreneur',
    photo: '/images/t-anushree.jpg',
    highlight: 'Rohini is great at holding space, where I feel safe and can open up about anything.',
    quote: 'Rohini is a wonderful person, which reflects in the way she has been coaching me as well. She is very encouraging and has been patient with the progress we are making; guiding me with the process of evaluating my dormant goals. There is a certain clarity and a structure to the way I am analysing situations now. Her way of coaching would certainly empower one to think on their own feet and respond positively rather than react. I shall always be grateful to her for being a part of this journey of exploring my potential. Rohini is great at holding space, where I feel safe and can open up about anything, which is extremely important if one needs to grow holistically.',
    color: 'mint',
  },
  {
    name: 'Ashwini Gavali',
    role: 'Head-Contracts, Marathon Group',
    tag: 'Senior Leader',
    photo: '/images/t-ashwini.jpg',
    highlight: 'Because of this change in my thinking the problem does not look as big as it used to.',
    quote: 'Coaching with Rohini gave me different views to look at various situations. Like during the discussion it was an eye opener for me like; what is my final goal or purpose / or what actually I want myself to be. In routine life I have never thought about this and never planned anything thinking about this. So life was going without much meaning to it. Rohini has a fantastic way to make one realize and get convinced on accepting reality. Her coaching paved ways for me to think around situations and split the issues into different baskets and think about solutions. Because of this change in my thinking the problem does not look as big as it used to be perceived by me earlier. Coaching helped me to build my time management skills as well. Now I spend quality time with my little son. I have also started looking at life in a very positive manner. All the coaching sessions are in a structured manner, simplified with live examples.',
    color: 'magenta',
  },
  {
    name: 'Sanjeev Kumar',
    role: 'General Manager-Projects, Sanvo Resorts Pvt. Ltd.',
    tag: 'Senior Leader',
    photo: '/images/t-sanjeev.jpg',
    highlight: 'A series of coaching sessions have actually helped me overcome stress.',
    quote: 'I approached Ms. Rohini for Coaching as I was undergoing lot of stress in my personal and professional life. A series of coaching sessions have actually helped me overcome Stress. I am a happier person now and am able to manage stress habitually. Apart from that I could get insights to plan goals in other areas of my life that I am working upon. As a Coach she is a very good listener. She makes it interesting by create awareness to take actions. She is very professional and systematic in her coaching style.',
    color: 'gold',
  },
  {
    name: 'Kuldeep J. Puri',
    role: 'Head of Sales, Swayam Realty Pvt. Ltd.',
    tag: 'Senior Leader',
    photo: '/images/t-kuldeep.jpg',
    highlight: 'Coaching with Rohini turned out to be a totally life-changing experience.',
    quote: 'Coaching with Rohini turned out to be a totally life-changing experience in professional as well as personal life. The coaching sessions were an eye-opener for me. They brought a new way of looking at things. Rohini is an extremely good listener; that is so important as she allows you to speak out everything that you’ve been carrying around for so long. Her questions made me dig deeper and think about things I had never paid attention to before. She has a knack to make one breakdown overwhelming situations into achievable goals and ensures we are tracking progress together. It’s a journey she chooses to be on. I am so glad to have met her, she is someone who can help you break your old patterns and provide you the structured process and coaching tools so that you can achieve your dreams.',
    color: 'sky',
  },
  {
    name: "Harshita Singh",
    role: "HR at PhysicsWallah",
    tag: "HR Leader",
    photo: "/images/t-harshita.jpg",
    highlight: "Through Rohini ma'am's guidance and support, I have experienced significant personal and professional growth.",
    quote: "I am pleased to highly recommend Rohini ma'am as an exceptional coach. I had the privilege of participating in coaching sessions with her, which have been profoundly beneficial. Rohini ma'am has a remarkable ability to provide insightful advice, practical strategies, and an empathetic approach tailored to individual needs. The sessions were consistently well-structured, engaging, and focused on my specific goals, making me feel understood and empowered. Through Rohini ma'am's guidance and support, I have experienced significant personal and professional growth. Her dedication and expertise are evident in every interaction, and she truly made a positive impact on my journey. I am confident that anyone seeking professional coaching will greatly benefit from Rohini ma'am's exceptional skills and compassionate approach. I wholeheartedly recommend her to anyone looking to achieve their personal and professional aspirations.",
    color: "mint",
  },
  {
    name: "Simran Hada",
    role: "People and Culture Leader, PhysicsWallah Ltd",
    tag: "HR Leader",
    photo: "/images/t-simran.jpg",
    highlight: "Her sessions demonstrated a deep understanding of my dynamics and her approach helped me grow as a person.",
    quote: "I am thankful to Rohini Ma’am for always being there for me as a Coach and a trusted partner in my leadership journey. Her sessions demonstrated a deep understanding of my dynamics and her approach helped me grow as a person. Her constructive feedback and actionable insights made me become a better listener, I started giving attention to details, became more patient, and managed the team effectively with empathy, fostering a more people-centric approach in my leadership. Coaching with Rohini Ma’am, Leaders can expect to gain valuable insights to make effective work strategies and navigate complex situations with more understanding, clarity and confidence.",
    color: "magenta",
  },
];

// Coach profile (About page and home teaser)
export const COACH = {
  name: 'Rohini Basangar',
  title: 'Lead Coach & Founder',
  credential: 'ICF Professional Certified Coach (PCC)',
  portrait: '/images/coach-portrait.jpg',
  summary: 'Rohini is an ICF-certified coach, HR leader, mentor-coach and an unshakable optimist. She works with high achievers who want to become the leaders they aspire to be at work, and happier in their personal lives. Her focus is the innermost shift that helps you become your Radiant Best.',
  bio: [
    'Rohini spent about two decades in corporate roles across industries, and worked through major organisational change at Gunnebo India Ltd., the Raymond Group (engineering business) and the Marathon Group (real estate, MMR).',
    'As an HR leader she has worked across talent acquisition and management, learning and organisation development, rewards and recognition, employee engagement and performance management systems. She has led HR for workforces of 1,000+ people, and designed extensive training modules for young leaders moving into lateral roles as successors to critical positions.',
    'Coaching comes naturally to her, and it is the work she cares about most. She coaches leaders and high-potential managers, helping them find their personal “best” and reach the goals closest to their heart, faster, bringing out their Radiant Best.',
  ],
  philosophy: {
    lead: 'Leadership failure is rarely about competence. More often it comes from outdated leadership styles and the gap between how leaders see themselves and how others experience them.',
    quote: 'You can’t stop the waves, but you can learn to surf.',
    quoteBy: 'Jon Kabat-Zinn', // from Wherever You Go, There You Are (1994): always credit him, not Rohini
    phases: [
      { title: 'Awareness', text: 'Closing the gap between how you see yourself and how others experience you. Blind spots come up safely, through powerful questions, reflection and feedback.' },
      { title: 'Action', text: 'Turning insight into experiments on the job. Small, deliberate changes in behaviour, tried between sessions and reviewed together.' },
      { title: 'Acceptance', text: 'Owning the change so it lasts. The new habits become part of how you lead, at work and at home.' },
    ],
  },
  stats: [
    { value: '20', suffix: '+', label: 'Years of corporate & HR leadership experience' },
    { value: '1,000', suffix: '+', label: 'Workforce led as an HR leader' },
    { value: 'PCC', suffix: '', label: 'ICF Professional Certified Coach' },
    { value: 'Top 10', suffix: '', label: 'Prominent Business Coaches 2024, SiliconIndia' },
  ],
  topics: [
    ['Creating purposefulness', 'See the value of putting your effort into what matters most to you.'],
    ['Evolving a vision', 'Dream big and find a path that gives your life and career direction.'],
    ['Clarity on goals', 'Introspect, filter your actions and keep only what is required.'],
    ['Being resilient', 'Overcome setbacks and bounce back stronger.'],
    ['Discipline of time', 'Control your time instead of letting it control you.'],
    ['Being balanced and whole', 'Give time and energy to what builds you up.'],
    ['Building resources and people support', 'Strengthen your network of family, friends and co-workers.'],
    ['Pursuing excellence', 'Spot your talents and build the skills, knowledge and abilities to grow them.'],
  ],
  experience: ['Gunnebo India Ltd.', 'Raymond Group', 'Marathon Group'],
  credentials: [
    { src: '/images/cert-icf-pcc.jpg', title: 'Professional Certified Coach (PCC)', issuer: 'ICF Credentials and Standards', year: 'Awarded January 2022' },
    { src: '/images/cert-siliconindia-award.jpg', title: 'Top 10 Prominent Business Coaches 2024', issuer: 'SiliconIndia Magazine', year: 'Recognised 2024' },
    { src: '/images/cert-icf-acc-2022.jpg', title: 'Associate Certified Coach (ACC)', issuer: 'ICF Credentials and Standards', year: 'Awarded December 2018' },
    { src: '/images/cert-icf-acc-2018.jpg', title: 'Associate Certified Coach (ACC)', issuer: 'International Coach Federation', year: 'Awarded December 2018' },
  ],
  feature: {
    title: 'Featured on the cover of SiliconIndia',
    text: 'Named among SiliconIndia’s Top 10 Prominent Business Coaches of 2024, for coaching methods that address complex client and business needs.',
    link: 'https://www.siliconindia.com/digital-magazine/business-coaches-september-2024/#page=14',
    image: '/images/siliconindia-cover.jpg',
  },
  gallery: [
    { src: '/images/coach-stage.jpg', alt: 'Rohini Basangar speaking on stage at a leadership event' },
    { src: '/images/workshop-session.jpg', alt: 'Rohini facilitating a leadership workshop' },
    { src: '/images/workshop-flipchart.jpg', alt: 'Rohini coaching a team at a flip chart' },
    { src: '/images/event-group.jpg', alt: 'Group photo at a leadership programme' },
    { src: '/images/workshop-group.jpg', alt: 'Participants of a team coaching programme' },
  ],
};
