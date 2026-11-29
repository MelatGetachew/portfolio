import { useEffect, useRef, useState } from 'react'
import portrait from '@/imports/photo_2026-11-22_17-38-49.jpg'
import aboutPortrait from '@/imports/photo_2026-11-22_19-11-55.jpg'
import resumePdf from './assets/Melat-Getachew-CV-2026 (4).pdf'
import product01 from './assets/work/product-01.jpg.png'
import product02 from './assets/work/product-02.jpg.png'
import product03 from './assets/work/product-03.jpg.png'
import product04 from './assets/work/product-04.jpg.jpg'
import product05 from './assets/work/product-05.jpg.png'
import product06 from './assets/work/product-06.jpg.png'
import product07 from './assets/work/product-07.jpg.png'

import Chronosproduct01 from './assets/work/Chronosproduct01.png'
import Chronosproduct02 from './assets/work/Chronosproduct02.png'
import Chronosproduct03 from './assets/work/Chronosproduct03.png'

import SmartPrepproduct01 from './assets/work/smartprepproduct01.png'
import SmartPrepproduct02 from './assets/work/smartprepproduct02.png'
import SmartPrepproduct03 from './assets/work/smartprepproduct03.png'
import SmartPrepproduct04 from './assets/work/smartprepproduct04.png'

import Weyriayeproduct01 from './assets/work/weyriayeproduct01.png'
import Weyriayeproduct02 from './assets/work/weyriayeproduct02.png'
import Weyriayeproduct03 from './assets/work/weyriayeproduct03.png'
import Weyriayeproduct04 from './assets/work/weyriayeproduct04.png'


import EVAPhoneProduct00 from './assets/work/EVA-phoneproduct00.png'
import EVAPhoneProduct01 from './assets/work/EVA-phoneproduct01.png'
import EVAPhoneProduct02 from './assets/work/EVA-phoneproduct02.png'
import EVAPhoneProduct03 from './assets/work/EVA-phoneproduct03.png'

import EPAproduct01 from './assets/work/EPAproduct01.png'
import EPAproduct02 from './assets/work/EPAproduct02.png'
import EPAproduct03 from './assets/work/EPAproduct03.png'
import EPAproduct04 from './assets/work/EPAproduct04.png'

import Prestigeproduct01 from './assets/work/Prestigeproduct01.png'
import Prestigeproduct02 from './assets/work/Prestigeproduct02.png'
import Prestigeproduct03 from './assets/work/Prestigeproduct03.png'
import Prestigeproduct04 from './assets/work/Prestigeproduct04.png'
import Prestigeproduct05 from './assets/work/prestigeproduct05.png'
import Prestigeproduct06 from './assets/work/Prestigeproduct06.png'


import EVAWebproduct01 from './assets/work/EVA-Webproduct01.png'
import EVAWebproduct02 from './assets/work/EVA-Webproduct02.png'
import EVAWebproduct03 from './assets/work/EVA-Webproduct03.png'

import animation01 from './assets/work/animation-01.png'
import animation02 from './assets/work/animation-02.png'
import animation03 from './assets/work/animation-03.png'
import animation04 from './assets/work/animation-04.png'
import animationVideo01 from './assets/work/animation-01.mp4'
import animationVideo02 from './assets/work/animation-02.mp4'
import animationVideo03 from './assets/work/animation-03.mp4'
import animationVideo04 from './assets/work/animation-04.mp4'
import humanitarianThumb from './assets/work/humanitarian-data.png'
import tatariThumb from './assets/work/Tatari hr.jpg'
import humanityInclusionLogo from './assets/logos/humanity-inclusion-clean.png'
import chronosLogo from './assets/logos/chronos-clean.png'
import pixelAddisLogo from './assets/logos/pixel-addis-clean.png'
import kurazTechLogo from './assets/logos/kuraz-tech-clean.png'
import prestigeAddisLogo from './assets/logos/prestige-addis-dark.png'

type WorkCategory = 'product' | 'animation' | 'personal'

type WorkItem = {
  id: string
  category: WorkCategory
  number: string
  type: string
  title: string
  description: string
  tags: string[]
  color: string
  thumbnail: string
  gallery?: string[]
  video?: string
  driveId?: string
  links?: { label: string; href: string }[]
  caseTitle?: string
  meta?: string
  challenge?: string
  solution?: string
  process?: string[]
  outcome?: string
  atGlance?: string[]
  projectDescription?: string
  introLabel?: string
  processLabel?: string
  linkNote?: string
}

const allWorkItems: WorkItem[] = [
  {
    id: 'chronos',
    category: 'product',
    number: '01',
    type: 'Product design',
    title: 'One app for all your money',
    description:
      'An AI-powered finance super app that brings personal, business, and enterprise money into one place.',
    tags: ['Fintech', 'AI', 'Mobile app', 'Product design'],
    color: 'blue',
    thumbnail: product01,
    gallery: [Chronosproduct01, Chronosproduct02, Chronosproduct03],
    caseTitle:
      'Chronos: an AI-powered finance super app for managing, growing, and securing personal, business, and enterprise money.',
    meta: 'Mobile App / AI Fintech Super App · 2025',
    challenge:
      'Money tools are scattered across separate apps for banking, payments, investing, and business finance. People end up with disconnected experiences, little clarity, and almost no financial intelligence. I needed to design one AI-powered ecosystem that makes money simpler to manage and gives people real insight and control, whether the money is personal, business, or enterprise.',
    solution:
      'I designed Chronos as one seamless ecosystem with AI assistance throughout. It is organized into three modular environments, Atlas, BlockHub, and LifeX, each tailored to a different financial context, while the experience stays unified and familiar across all of them.',
    process: [
      'Researched what frustrates people about fragmented banking and finance apps.',
      'Defined a single ecosystem spanning personal, business, and enterprise needs.',
      'Designed the core structure around Atlas, BlockHub, and LifeX.',
      'Mapped user journeys for onboarding, tracking, investing, and business management.',
      'Designed AI-driven insights for spending behavior, growth, and risk.',
      'Developed interface concepts for secure transactions and multi-account management.',
      'Kept reworking the information architecture to simplify complex financial operations.',
    ],
    outcome:
      'Chronos gives people one place to see and manage their money. It reduces complexity, improves visibility, and adds AI-powered guidance that supports smarter decisions across personal and business use.',
    atGlance: [
      'Modules: Atlas · BlockHub · LifeX',
      'Scope: Personal · Business · Enterprise',
      'Type: AI financial super app',
      'Focus: Unified financial control',
    ],
  },
  {
    id: 'smartprep',
    category: 'product',
    number: '02',
    type: 'Product design',
    title: 'A study plan that knows where you’re stuck',
    description:
      'An AI-powered learning platform for Ethiopian Grade 12 students preparing for university entrance exams.',
    tags: ['EdTech', 'AI', 'UX design', 'Learning analytics'],
    color: 'orange',
    thumbnail: product02,
    gallery: [SmartPrepproduct01, SmartPrepproduct02, SmartPrepproduct03, SmartPrepproduct04],
    caseTitle:
      'SmartPrep e-Learning Platform: an e-learning platform that helps Ethiopian Grade 12 students prepare for university entrance exams.',
    meta: 'UI/UX Design · 2025',
    challenge:
      'Students preparing for entrance exams are buried in study material and often don’t know what to study next. Most platforms give everyone the same experience, so it’s hard to stay engaged, spot your gaps, or keep a steady pace. I wanted to design something simple and personal that points each student to the right topic and lets them see themselves improving.',
    solution:
      'I designed and built a platform that personalizes exam prep. It recommends practice questions and topics based on how each student is doing, gives instant feedback with detailed explanations, tracks progress on clear dashboards, and offers adaptive study plans that focus on weaker subjects without losing engagement.',
    process: [
      'Streamlined onboarding to cut friction between the landing page and the first practice session.',
      'Mapped the whole learning journey to simplify navigation and reduce cognitive load.',
      'Built a scalable design system with reusable components.',
      'Created interactive prototypes and improved them through usability testing.',
      'Designed progress dashboards, mock exam experiences, and detailed performance analytics to encourage steady learning.',
    ],
    outcome:
      'The redesigned platform feels more personal and engaging. Students can study more efficiently, watch their progress, and get targeted recommendations that build confidence and exam readiness.',
    atGlance: ['Practice questions', 'Subjects', 'Recommendations', 'Feedback'],
  },
  {
    id: 'weyriaye',
    category: 'product',
    number: '03',
    type: 'Product design',
    title: 'Moving cargo with trust',
    description:
      'A logistics marketplace connecting cargo owners, truck owners, drivers, and agents across Ethiopia.',
    tags: ['Marketplace', 'Logistics', 'Web design', 'UX/UI'],
    color: 'lavender',
    thumbnail: product03,
    gallery: [Weyriayeproduct01, Weyriayeproduct02, Weyriayeproduct03, Weyriayeproduct04],
    caseTitle:
      'Weyriaye: a logistics platform that connects cargo owners, truck owners, drivers, and transport agents in Ethiopia.',
    meta: 'Web App & Marketplace · 2025',
    challenge:
      'Transport in Ethiopia runs on disconnected channels and informal networks. That makes it hard to find reliable transport, agree on fair prices, and keep track of shipments. The platform had to simplify discovery, build trust, and bring everyone into one system.',
    solution:
      'I designed a platform with two parts: a landing page that explains what Weyriaye offers, and a working marketplace where cargo owners, truck owners, drivers, and agents connect. It’s built around trust, clarity, and efficiency, so posting cargo, finding trucks, negotiating, and managing logistics all feel straightforward.',
    process: [
      'Researched Ethiopia’s logistics ecosystem and the pain points in moving cargo.',
      'Defined four user roles, each with its own journey.',
      'Separated landing-page storytelling from marketplace functionality in the information architecture.',
      'Created a clean, trust-driven UI system suited to logistics transactions.',
      'Designed marketplace flows for listing cargo, browsing trucks, and starting a deal.',
      'Developed onboarding and discovery flows for first-time users.',
      'Refined usability so supply and demand can match quickly.',
    ],
    outcome:
      'Weyriaye becomes a central logistics marketplace. People can find transport options, connect with verified stakeholders, and manage logistics more efficiently.',
    atGlance: [
      'Users: Cargo · Trucks · Drivers · Agents',
      'Type: Landing page + marketplace',
      'Flow: Discover → Connect → Transact',
      'Focus: Trust & efficiency',
    ],
  },
  {
    id: 'eva-mobile',
    category: 'product',
    number: '04',
    type: 'Product design',
    title: 'Find it, compare it, connect',
    description:
      'A mobile app for exploring construction materials, reaching suppliers, and finding the best deals in Ethiopia.',
    tags: ['Mobile app', 'Construction tech', 'Marketplace', 'UX/UI'],
    color: 'lime',
    thumbnail: product04,
    gallery: [EVAPhoneProduct00, EVAPhoneProduct01, EVAPhoneProduct02, EVAPhoneProduct03],
    caseTitle:
      'EVA Engineering: a mobile platform for exploring construction materials, connecting with suppliers, and finding the best deals in Ethiopia.',
    meta: 'Mobile App Design · 2025',
    challenge:
      'Builders and buyers in Ethiopia struggle to find and compare materials. Suppliers are scattered, prices are inconsistent, and product information is hard to get online. I needed to design a mobile experience that makes discovery simple, connects people to suppliers, and surfaces the best deals in one place.',
    solution:
      'I designed a clean, intuitive app where people can browse a wide range of materials, contact verified suppliers directly, and spot competitive deals. It focuses on speed and simplicity, with structured categories, smart filtering, and clear product presentation that make decisions easier.',
    process: [
      'Researched construction workflows and how materials are procured in Ethiopia.',
      'Defined user journeys for buyers, contractors, and suppliers.',
      'Designed a mobile-first interface for quick browsing and discovery.',
      'Created structured material categories with clear visual hierarchy.',
      'Designed supplier profiles and connection flows for direct communication.',
      'Refined usability for fast navigation and minimal friction.',
    ],
    outcome:
      'The app streamlines finding materials and reaching suppliers. It makes product information easier to get, cuts down time spent hunting for deals, and helps connect the construction supply chain.',
    atGlance: [
      'Features: Materials · Suppliers · Deals',
      'Flow: Explore → Compare → Connect',
      'Focus: Fast access',
      'Experience: Simple & efficient',
    ],
  },
  {
    id: 'epa',
    category: 'product',
    number: '05',
    type: 'Product design',
    title: 'Making civic participation feel simple',
    description:
      'A platform where citizens submit environmental complaints, track reports, and see what happens next.',
    tags: ['Civic tech', 'Public service', 'Web design', 'UX/UI'],
    color: 'blue',
    thumbnail: product05,
    gallery: [EPAproduct01, EPAproduct02, EPAproduct03, EPAproduct04],
    caseTitle:
      'Environmental Protection Authority: a civic engagement platform where citizens submit environmental complaints, track their reports, and support environmental protection.',
    meta: 'Web Design · 2025',
    challenge:
      'People often have no clear way to report pollution, waste problems, or ecological damage. Existing systems are confusing or hard to navigate, and they rarely show what happens after a complaint is sent. The platform needed to build trust, encourage participation, and show how a citizen’s report leads to real action.',
    solution:
      'I designed a transparent, easy-to-use website that lets citizens submit complaints and see the impact of their contribution. It explains the reporting process, guides people step by step through submission, and shows how complaints are reviewed, tracked, and turned into action. It also includes support resources and ways to get in touch.',
    process: [
      'Researched what stops citizens from reporting environmental issues.',
      'Defined a clear, step-by-step complaint submission journey.',
      'Built an information architecture around transparency and trust.',
      'Created flows for submitting, tracking, and reviewing complaints.',
      'Designed support and customer service sections to make the platform more accessible.',
      'Developed reporting visualizations that show the impact of citizen actions.',
      'Refined the UI so taking part feels simple and approachable.',
    ],
    outcome:
      'Reporting becomes clearer, more transparent, and easier. It strengthens trust between citizens and the EPA and encourages more active participation.',
    atGlance: [
      'Features: Submit · Track · Report · Support',
      'Flow: Report → Review → Action',
      'Focus: Civic engagement & transparency',
      'Type: Public service platform',
    ],
  },
  {
    id: 'prestige-addis',
    category: 'product',
    number: '06',
    type: 'Product design',
    title: 'One home for Ethiopian entertainment',
    description:
      'A website that brings events, festivals, masterclasses, and cultural experiences together in one place.',
    tags: ['Web design', 'Branding', 'Landing page', 'Information architecture'],
    color: 'orange',
    thumbnail: product06,
    gallery: [Prestigeproduct01, Prestigeproduct02, Prestigeproduct03, Prestigeproduct04, Prestigeproduct05, Prestigeproduct06],
    caseTitle:
      'Prestige Addis: an entertainment platform for Ethiopia showcasing events, festivals, masterclasses, and cultural experiences.',
    meta: 'Web Design · 2025',
    challenge:
      'Ethiopia’s entertainment scene is lively but spread across many channels, so audiences struggle to find events, festivals, and masterclasses in one place. Prestige Addis needed a clear, engaging digital presence that explains what it does, brings its offerings together, and makes exploring easy.',
    solution:
      'I designed and built a modern, visually rich website that presents Prestige Addis as a central hub for entertainment in Ethiopia. Clean layouts, strong visual hierarchy, and storytelling showcase the events, festivals, and masterclasses. A dedicated landing experience helps visitors understand the offering quickly and move into each category.',
    process: [
      'Researched Ethiopia’s entertainment ecosystem and how people find events today.',
      'Defined an information architecture that organizes masterclasses, events, and festivals into clear sections.',
      'Designed an immersive UI system that reflects the energy of entertainment and culture.',
      'Created a responsive layout built for browsing and discovery.',
      'Developed a landing page that states Prestige Addis’ value clearly.',
      'Refined visual hierarchy and storytelling for clarity and engagement.',
    ],
    outcome:
      'The website presents Prestige Addis as one unified entertainment platform. It makes the offering easier to understand and the events easier to explore, and it strengthens the brand’s digital presence.',
    atGlance: [
      'Core sections: Events · Festivals · Masterclasses',
      '10+ pages designed',
      '100% responsive',
      'Brand clarity',
    ],
  },
  {
    id: 'eva-website',
    category: 'product',
    number: '07',
    type: 'Product design',
    title: 'From scattered to structured',
    description:
      'A redesigned website that makes materials, suppliers, and deals easy to find.',
    tags: ['Web design', 'E-commerce', 'Construction tech', 'UX/UI'],
    color: 'lavender',
    thumbnail: product07,
    gallery: [EVAWebproduct01, EVAWebproduct02, EVAWebproduct03],
    caseTitle:
      'EVA Engineering (Website Redesign): a redesign of EVA Engineering’s official website to improve material discovery, supplier connections, and access to deals in Ethiopia.',
    meta: 'Web Design · 2025',
    challenge:
      'The original site lacked structure and clarity. Information was scattered, so it was hard to explore materials, understand what EVA offers, compare options, or reach suppliers. The goal was a clear, structured, intuitive experience for finding materials and engaging with suppliers.',
    solution:
      'I redesigned the website as a structured, easy-to-use platform for exploring materials, connecting with suppliers, and accessing deals. It focuses on clear categories, strong visual hierarchy, and simpler navigation, so people can browse materials, see supplier information, and make informed decisions.',
  },
  {
    id: 'super-mom',
    category: 'animation',
    number: '01',
    type: 'Animation',
    title: 'The strength behind single motherhood',
    description:
      'A 2D animation about the emotional and physical weight mothers carry when they raise children alone.',
    tags: ['2D animation', 'Storytelling', 'Social issues'],
    color: 'blue',
    thumbnail: animation01,
    video: animationVideo01,
    driveId: '1A9FWrfQ52ZVNZloGKRZeGn6epG2VjvGB',
    caseTitle: 'Super Mom',
    meta: '2D Animation · 2025',
    projectDescription:
      'Super Mom follows a single mother balancing love, resilience, and sacrifice. Along the way, she faces financial pressure, social stigma, and personal hardship. I wanted the visuals to carry the emotion, so people could feel what it costs and what it takes, not just be told.',
    atGlance: [
      'Format: 2D animation',
      'Theme: Single motherhood',
      'Focus: Resilience & sacrifice',
    ],
  },
  {
    id: 'taya-ethiopia',
    category: 'animation',
    number: '02',
    type: 'Animation',
    title: 'An animation made to empower girls',
    description:
      'An awareness animation for TaYA Ethiopia that challenges harmful traditional practices.',
    tags: ['2D animation', 'Awareness', 'Team project', 'Social impact'],
    color: 'orange',
    thumbnail: animation02,
    video: animationVideo02,
    driveId: '1kj9Ggj7sXGH7hljPbfdiV_UMk2QoevFi',
    caseTitle: 'TaYA Ethiopia',
    meta: '2D Animation for Girls’ Empowerment · 2026',
    projectDescription:
      'I worked with a group of animators on this piece for TaYA Ethiopia. It’s an awareness tool built to empower girls and challenge harmful traditional practices, using animation to start conversations that are hard to have.',
    atGlance: [
      'Client: TaYA Ethiopia',
      'Format: 2D animation',
      'Made with: A team of animators',
      'Focus: Awareness & empowerment',
    ],
  },
  {
    id: 'numbers-birthday-party',
    category: 'animation',
    number: '03',
    type: 'Animation',
    title: 'Counting is more fun at a party',
    description:
      'A kids’ animation that helps children recognize numbers and learn to count.',
    tags: ['2D animation', 'Kids', 'Education'],
    color: 'lime',
    thumbnail: animation03,
    video: animationVideo03,
    driveId: '1RCshYa0W7bWN9Gv3yUxWplUbhoF7Y0NW',
    caseTitle: 'Numbers Birthday Party',
    meta: 'Kids Animation · 2026',
    projectDescription:
      'A playful animation for young children, built around a birthday party. It helps them identify numbers and learn to count in a way that feels like fun instead of a lesson.',
    atGlance: [
      'Format: Kids’ animation',
      'Audience: Young children',
      'Focus: Learning to count',
    ],
  },
  {
    id: 'course-advertisement',
    category: 'animation',
    number: '04',
    type: 'Animation',
    title: 'A course, explained in motion',
    description:
      'A 2D animated ad for a course, made with a group of animators.',
    tags: ['2D animation', 'Advertising', 'Team project'],
    color: 'lavender',
    thumbnail: animation04,
    video: animationVideo04,
    driveId: '1DwDe21_GpQ9hPhFDS8KLko7yGbnKCwKO',
    caseTitle: 'Course Advertisement',
    meta: '2D Animation · 2025',
    projectDescription:
      'I worked with a group of animators on this animated advertisement for a course. It uses motion to explain the offer quickly and keep people watching.',
    atGlance: [
      'Format: 2D animated ad',
      'Made with: A team of animators',
      'Focus: Promotion',
    ],
  },
  {
    id: 'humanitarian-data-platform',
    category: 'personal',
    number: '01',
    type: 'Personal project',
    title: 'Turning public data into one clear picture',
    description:
      'A data pipeline and dashboard that bring World Bank, WHO, and UNHCR indicators together for 10 East African countries.',
    tags: ['Python', 'SQL', 'Data visualization', 'Personal project'],
    color: 'lime',
    thumbnail: humanitarianThumb,
    caseTitle:
      'Humanitarian Data Intelligence Platform: a pipeline and interactive dashboard for exploring population, health, education, and displacement across 10 East African countries.',
    meta: 'Personal Project · Data & Dashboard',
    introLabel: 'What it is',
    projectDescription:
      'I built this on my own. It pulls humanitarian indicators from three public sources (the World Bank, WHO, and UNHCR) and puts them in one place, so you can see how a country is doing without opening three different websites.',
    processLabel: 'How I built it',
    process: [
      'Built a data pipeline that pulls indicators from the three public APIs for 10 East African countries.',
      'Cleaned and merged three differently shaped datasets into one table using Pandas, handling duplicates and missing values.',
      'Loaded the data into PostgreSQL and wrote SQL queries to analyze population, health, education, and displacement.',
      'Generated reports on population growth, life expectancy gains, and displacement.',
      'Built an interactive dashboard in Dash and Plotly with a regional map and per-country views.',
    ],
    atGlance: [
      'Sources: World Bank · WHO · UNHCR',
      'Coverage: 10 East African countries',
      'Stack: Python · Pandas · PostgreSQL · SQL · Dash · Plotly',
      'Type: Personal project',
    ],
    links: [
      {
        label: 'Open the live app',
        href: 'https://humanitarian-data-intelligence-platform.onrender.com',
      },
      {
        label: 'View on GitHub',
        href: 'https://github.com/MelatGetachew/humanitarian-data-intelligence-platform',
      },
    ],
    linkNote: 'The first load can take 30 to 60 seconds while the server wakes up.',
  },
  {
    id: 'tatari',
    category: 'personal',
    number: '02',
    type: 'Personal project',
    title: 'Hiring without the chaos',
    description:
      'The frontend of an HR management system with automated application filtering, built as my final-year project at AAU.',
    tags: ['React', 'TypeScript', 'Dashboards', 'Final-year project'],
    color: 'blue',
    thumbnail: tatariThumb,
    caseTitle: 'Tatari: a Human Resource Management System with automated application filtering.',
    meta: 'Final-Year Project · Addis Ababa University',
    introLabel: 'What it is',
    projectDescription:
      'Tatari is my final-year project at AAU. It’s an HR system that helps with recruitment, including automatically filtering applications. I built the frontend, the part HR teams and recruiters actually use.',
    processLabel: 'What I built',
    process: [
      'Developed the frontend in React and TypeScript.',
      'Designed and implemented responsive, user-friendly dashboards for HR and recruitment workflows.',
      'Built interactive interfaces for managing job postings, candidate applications, and the recruitment process.',
      'Developed reusable React components to keep the code easier to maintain and scale.',
    ],
    atGlance: [
      'Role: Frontend',
      'Stack: React · TypeScript',
      'Focus: HR & recruitment dashboards',
      'Type: Final-year project, AAU',
    ],
    links: [
      { label: 'Open the live app', href: 'https://tatari-one.vercel.app/login' },
      { label: 'View on GitHub', href: 'https://github.com/MickeyAlemayehu/Tatari/tree/frontend' },
    ],
  },
]

const workOrder = [
  'smartprep',
  'chronos',
  'epa',
  'weyriaye',
  'eva-mobile',
  'prestige-addis',
  'eva-website',
]

const workRank = (id: string) => {
  const position = workOrder.indexOf(id)
  return position === -1 ? 999 : position
}

const workItems = [...allWorkItems].sort((a, b) => workRank(a.id) - workRank(b.id))

const workCategories: { id: WorkCategory; label: string; note: string }[] = [
  { id: 'product', label: 'Product Design', note: 'Research to shipped thinking' },
  { id: 'animation', label: 'Stories & motion', note: 'Motion with a reason' },
  { id: 'personal', label: 'Personal Projects', note: 'Curiosity-led side quests' },
]

const demoLinks = {
  linkedin: 'https://www.linkedin.com/in/melat-getachew-116b88211',
  github: 'https://github.com/MelatGetachew',
  telegram: 'https://t.me/QUEEN_SHEBA_II',
  website: '#top',
  resume: resumePdf,
}

const experienceChapters = [
  {
    id: 'humanity-inclusion',
    period: 'NOW',
    workplace: 'Handicap International (Humanity & Inclusion)',
    role: 'Communication, Visibility & MEL Intern',
    title: 'Communication, Visibility and MEL Intern',
    summary:
      'I turn project information into things people can use: reports, visuals, and stories for donors, partners, and communities. That means being in the field as much as in the spreadsheet.',
    contributions: [
      'Collected, verified, and compiled information with program teams and partners for project reports and results-based monitoring.',
      'Produced donor-compliant infographics, brochures, posters, and flyers with project teams and donor-affiliated stakeholders.',
      'Wrote success stories and learning products for internal and external audiences and shared them on digital platforms.',
      'Planned, scheduled, and published multi-platform social media content.',
      'Joined field monitoring visits in Jigjiga, Bombas, and Gursum, verifying data and collecting photo and video for reporting and outreach.',
      'Helped organize the global seminar on climate risks and resilient livelihoods (AC6) and a workshop on disability inclusion in climate adaptation.',
    ],
    skills: [
      'Data verification',
      'Visual communication',
      'Storytelling',
      'Social media',
      'Power BI',
      'KoboToolbox',
      'SQL',
    ],
    note: 'Where data meets storytelling',
    color: 'yellow',
  },
  {
    id: 'chronos',
    period: 'Feb 2026 — Jul 2026',
    workplace: 'Chronos',
    role: 'Product Designer',
    title: 'Product Designer',
    summary:
      'A remote fintech role where the whole job was helping investors understand their numbers at a glance.',
    contributions: [
      'Turned portfolio performance, market trends, and risk metrics into dashboards and visualizations people could act on.',
      'Designed web and mobile interfaces built around clarity, consistency, and a strong visual identity.',
      'Worked with a remote, international team to design and deliver features, including AI-driven insights.',
    ],
    skills: [
      'UX/UI',
      'Data visualization',
      'Dashboards',
      'Remote collaboration',
      'AI-driven features',
    ],
    note: 'Making dense data feel clear',
    color: 'blue',
  },
  {
    id: 'pixel-addis',
    period: 'Sep 2025 — Jan 2026',
    workplace: 'Pixel Addis Solution',
    role: 'UI/UX & Graphic Designer',
    title: 'UI/UX Designer & Graphic Designer',
    summary:
      'I worked on both the screens and the visuals around them, so the whole company looked and felt like one thing.',
    contributions: [
      'Designed social media graphics that matched the company’s brand identity and vision.',
      'Designed responsive web and mobile interfaces with a focus on user experience, and implemented them.',
      'Applied design principles across digital and visual projects, keeping everything consistent with the brand.',
    ],
    skills: ['UI/UX', 'Graphic design', 'Responsive design', 'Branding', 'Implementation'],
    note: 'One brand, many surfaces',
    color: 'orange',
  },
  {
    id: 'kuraz-tech',
    period: 'Jul 2025 — Oct 2025',
    workplace: 'Kuraz Tech',
    role: 'Front-End Development Intern',
    title: 'Front-end Development Intern',
    summary:
      'I got to build the screens I’d been designing, and found out what happens when an idea meets real browsers and real devices.',
    contributions: [
      'Helped build and maintain responsive web applications using HTML, CSS, and JavaScript.',
      'Built reusable components in React.',
      'Designed and implemented UI/UX for web and mobile applications.',
      'Tested, debugged, and optimized performance across devices and browsers.',
      'Took 2nd place with the Studio Management System project during the internship.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Debugging', 'Responsive design'],
    note: 'Where the design meets the code',
    color: 'yellow',
  },
  {
    id: 'prestige-addis',
    period: 'Apr 2024 — Jul 2025',
    workplace: 'Prestige Addis',
    role: 'Content Manager',
    title: 'Content Manager',
    summary:
      'I planned content for a magazine across print and digital, and learned how many moving parts a good story needs.',
    contributions: [
      'Managed editorial planning across print and digital channels and kept social media content calendars.',
      'Coordinated the Kitfo Film Festival with Kitfo TV, drafting event content and working with the logistics team to deliver it.',
      'Worked with the Satchmo American Center and the Col. John C. Robinson American Center to organize and promote events.',
      'Built relationships with advertisers and sponsors to support revenue and exposure.',
      'Worked with designers to keep materials on brand, and prepared marketing and communication materials.',
    ],
    skills: [
      'Content strategy',
      'Editorial planning',
      'Event coordination',
      'Partnerships',
      'Social media',
    ],
    note: 'Stories, schedules, and a lot of people',
    color: 'yellow',
  },
  {
    id: 'iam-101',
    period: 'Jul 2024 — Dec 2024',
    workplace: 'IAM-101',
    role: 'Assistant Animation Instructor',
    title: 'Assistant Animation Instructor',
    summary:
      'Explaining animation to beginners taught me how to break a craft into steps that make sense.',
    contributions: [
      'Taught 2D animation, storyboarding, character design, and motion principles, supporting the lead instructor in the classroom.',
      'Trained learners on Adobe Animate, OpenToonz, and Inkscape.',
      'Gave feedback and one-on-one support to improve student projects.',
    ],
    skills: ['2D animation', 'Storyboarding', 'Character design', 'Teaching', 'Feedback'],
    note: 'Teaching what I love',
    color: 'orange',
  },
]

const companyMarks: Record<string, string> = {
  'humanity-inclusion': 'HI',
  chronos: 'CH',
  'pixel-addis': 'PA',
  'kuraz-tech': 'KT',
  'prestige-addis': 'PR',
  'iam-101': 'IAM101',
}

const companyLogos: Partial<Record<string, string>> = {
  'humanity-inclusion': humanityInclusionLogo,
  chronos: chronosLogo,
  'pixel-addis': pixelAddisLogo,
  'kuraz-tech': kurazTechLogo,
  'prestige-addis': prestigeAddisLogo,
}

function ProjectSketch({ kind }: { kind: string }) {
  if (kind === 'flow') {
    return (
      <svg viewBox="0 0 480 260" aria-hidden="true">
        <path className="sketch-line" d="M82 76 C148 24 169 137 239 83 S338 29 404 82" />
        <path className="sketch-line" d="M82 178 C150 119 186 231 252 165 S348 117 401 177" />
        <circle cx="82" cy="76" r="23" />
        <rect x="212" y="57" width="58" height="52" rx="9" />
        <circle cx="404" cy="82" r="23" />
        <rect x="54" y="151" width="56" height="54" rx="9" />
        <circle cx="252" cy="165" r="24" />
        <path className="sketch-accent" d="M366 173 l13 13 27-34" />
      </svg>
    )
  }

  if (kind === 'cards') {
    return (
      <svg viewBox="0 0 480 260" aria-hidden="true">
        <rect x="86" y="48" width="190" height="142" rx="16" transform="rotate(-7 86 48)" />
        <rect x="202" y="74" width="190" height="142" rx="16" transform="rotate(6 202 74)" />
        <path className="sketch-line" d="M122 85h94M117 112h61M239 116h109M239 145h78" />
        <circle className="sketch-fill" cx="347" cy="179" r="24" />
        <path className="sketch-accent" d="M331 179l11 10 21-24" />
      </svg>
    )
  }

  if (kind === 'orbit') {
    return (
      <svg viewBox="0 0 480 260" aria-hidden="true">
        <ellipse className="sketch-line" cx="240" cy="130" rx="149" ry="69" transform="rotate(-10 240 130)" />
        <ellipse className="sketch-line" cx="240" cy="130" rx="70" ry="138" transform="rotate(34 240 130)" />
        <circle className="sketch-fill" cx="240" cy="130" r="38" />
        <circle cx="104" cy="102" r="16" />
        <circle cx="328" cy="54" r="12" />
        <circle cx="358" cy="188" r="19" />
        <path className="sketch-accent" d="M225 132c11-21 28-21 35 0-10 20-27 20-35 0Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 480 260" aria-hidden="true">
      <rect x="76" y="58" width="86" height="86" rx="18" />
      <rect x="197" y="87" width="86" height="86" rx="18" />
      <rect x="318" y="116" width="86" height="86" rx="18" />
      <path className="sketch-line" d="M163 101c21 0 16 29 34 29M284 130c20 0 16 29 34 29" />
      <path className="sketch-accent" d="M105 101h28M119 87v28M219 130l15 15 28-32" />
      <circle className="sketch-fill" cx="361" cy="159" r="19" />
    </svg>
  )
}

const projectNames: Record<string, string> = {
  chronos: 'Chronos',
  smartprep: 'SmartPrep',
  weyriaye: 'Weyriaye',
  'eva-mobile': 'EVA Mobile App',
  epa: 'EPA',
  'prestige-addis': 'Prestige Addis',
  'eva-website': 'EVA Website',
  'super-mom': 'Super Mom',
  'taya-ethiopia': 'TaYA Ethiopia',
  'numbers-birthday-party': 'Numbers Birthday Party',
  'course-advertisement': 'Course Advertisement',
  'humanitarian-data-platform': 'Humanitarian Data Platform',
  tatari: 'Tatari',
}

function GalleryScroller({ images }: { images: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [canScroll, setCanScroll] = useState(true)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const check = () => setCanScroll(track.scrollWidth > track.clientWidth + 4)
    check()
    window.addEventListener('resize', check)
    const imgs = Array.from(track.querySelectorAll('img'))
    imgs.forEach((img) => img.addEventListener('load', check))
    return () => {
      window.removeEventListener('resize', check)
      imgs.forEach((img) => img.removeEventListener('load', check))
    }
  }, [images])

  const updateActive = () => {
    const track = trackRef.current
    if (!track) return
    const items = Array.from(track.children) as HTMLElement[]
    if (track.scrollLeft <= 4) {
      setActive(0)
      return
    }
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
      setActive(items.length - 1)
      return
    }
    const center = track.scrollLeft + track.clientWidth / 2
    let nearest = 0
    let smallest = Infinity
    items.forEach((item, index) => {
      const distance = Math.abs(item.offsetLeft + item.offsetWidth / 2 - center)
      if (distance < smallest) {
        smallest = distance
        nearest = index
      }
    })
    setActive(nearest)
  }

  const goTo = (index: number) => {
    const track = trackRef.current
    const item = track?.children[index] as HTMLElement | undefined
    if (!track || !item) return
    track.scrollTo({
      left: item.offsetLeft - (track.clientWidth - item.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }

  return (
    <div className="gallery-scroller">
      <div
        className="project-gallery-grid"
        ref={trackRef}
        onScroll={updateActive}
        tabIndex={0}
        role="region"
        aria-label="Project gallery, scroll sideways"
      >
        {images.map((image, index) => (
          <figure key={`${image}-${index}`}>
            <img src={image} alt={`Project screen ${index + 1}`} />
          </figure>
        ))}
      </div>
      {canScroll && images.length > 1 && (
        <div className="gallery-dots" role="group" aria-label="Gallery position">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              className={index === active ? 'is-active' : ''}
              aria-label={`Show image ${index + 1}`}
              aria-current={index === active}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function WorkSection() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('product')
  const [selectedProject, setSelectedProject] = useState<(typeof workItems)[number] | null>(null)
  const visibleItems = workItems.filter((item) => item.category === activeCategory)

  const categoryItems = selectedProject
    ? workItems.filter((item) => item.category === selectedProject.category)
    : []
  const selectedIndex = selectedProject
    ? categoryItems.findIndex((item) => item.id === selectedProject.id)
    : -1
  const previousProject =
    selectedIndex >= 0
      ? categoryItems[(selectedIndex - 1 + categoryItems.length) % categoryItems.length]
      : null
  const nextProject =
    selectedIndex >= 0 ? categoryItems[(selectedIndex + 1) % categoryItems.length] : null

  const changeCategory = (category: WorkCategory) => {
    setActiveCategory(category)
    setSelectedProject(null)
  }

  const openProject = (project: (typeof workItems)[number]) => {
    setSelectedProject(project)
    requestAnimationFrame(() =>
      document.querySelector('.work-browser')?.scrollIntoView({ block: 'start' }),
    )
  }

  return (
    <section className="work-section site-section" id="work">
      <div className="section-heading">
        <p className="section-kicker">Selected work, experiments, and side quests</p>
        <h2>
          Things I’ve <span>thought through</span>
        </h2>
        <p className="section-intro">
          Design, data, code, and stories. Different outputs, same habit: understand the real
          problem before I make anything.
        </p>
      </div>

      <div className="work-browser">
        <div className="work-tabs" role="tablist" aria-label="Filter projects by type">
          {workCategories.map((category) => {
            const count = workItems.filter((item) => item.category === category.id).length
            const isActive = activeCategory === category.id

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={isActive ? 'is-active' : ''}
                onClick={() => changeCategory(category.id)}
              >
                <span>
                  {category.label}
                  <sup>{count}</sup>
                </span>
                <small>{category.note}</small>
              </button>
            )
          })}
        </div>

        {selectedProject ? (
          <article className={`project-view work-card-${selectedProject.color}`}>
            <button
              type="button"
              className="project-back"
              onClick={() => setSelectedProject(null)}
            >
              ← Back to {workCategories.find((item) => item.id === activeCategory)?.label}
            </button>
            <div className="project-view-hero">
              <div>
                <p className="project-view-type">
                  {selectedProject.meta ??
                    `${selectedProject.type} · Case study ${selectedProject.number}`}
                </p>
                <h3>{projectNames[selectedProject.id] ?? selectedProject.title}</h3>
                <p>{selectedProject.description}</p>
                <ul aria-label="Project skills">
                  {selectedProject.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <div className="project-view-media">
                <img src={selectedProject.thumbnail} alt="" />
                <span>{selectedProject.type}</span>
              </div>
            </div>

            {selectedProject.category === 'product' && selectedProject.gallery && (
              <>
                <section className="case-study-copy">
                  {selectedProject.challenge && (
                    <div className="case-study-block">
                      <span>01</span>
                      <div>
                        <h4>The challenge</h4>
                        <p>{selectedProject.challenge}</p>
                      </div>
                    </div>
                  )}
                  {selectedProject.solution && (
                    <div className="case-study-block">
                      <span>02</span>
                      <div>
                        <h4>The solution</h4>
                        <p>{selectedProject.solution}</p>
                      </div>
                    </div>
                  )}
                  {selectedProject.process && (
                    <div className="case-study-process">
                      <span>03 · How I worked</span>
                      <ol>
                        {selectedProject.process.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {selectedProject.outcome && (
                    <div className="case-study-outcome">
                      <span>04 · Outcome</span>
                      <p>{selectedProject.outcome}</p>
                    </div>
                  )}
                  {selectedProject.atGlance && (
                    <div className="case-study-glance">
                      <span>At a glance</span>
                      <ul>
                        {selectedProject.atGlance.map((fact) => (
                          <li key={fact}>{fact}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </section>

                <section
                  className="project-gallery"
                  aria-label={`${selectedProject.title} gallery`}
                >
                  <div className="project-detail-heading">
                    <span>Project gallery</span>
                    <h4>From structure to final screens.</h4>
                    <p>
                      These demo frames hold the place for the project’s final flows, interfaces,
                      and supporting visuals.
                    </p>
                  </div>
                  <GalleryScroller key={selectedProject.id} images={selectedProject.gallery} />
                </section>
              </>
            )}

            {selectedProject.category === 'animation' && selectedProject.video && (
              <section className="animation-detail">
                <div className="animation-story">
                  <div className="project-detail-heading">
                    <span>Watch the piece</span>
                    <h4>{selectedProject.caseTitle}</h4>
                    <p>{selectedProject.projectDescription}</p>
                  </div>
                  {selectedProject.atGlance && (
                    <div className="animation-glance">
                      <span>At a glance</span>
                      <ul>
                        {selectedProject.atGlance.map((fact) => (
                          <li key={fact}>{fact}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                {selectedProject.driveId ? (
                  <div className="animation-embed">
                    <iframe
                      src={`https://drive.google.com/file/d/${selectedProject.driveId}/preview`}
                      title={`${selectedProject.caseTitle ?? selectedProject.title} video`}
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <video controls playsInline poster={selectedProject.thumbnail}>
                    <source src={selectedProject.video} type="video/mp4" />
                  </video>
                )}
              </section>
            )}

            {selectedProject.category === 'personal' && selectedProject.links && (
              <section className="personal-detail">
                <div className="personal-story">
                  <div className="project-detail-heading">
                    <span>Built beyond the brief</span>
                    <h4>{selectedProject.introLabel}</h4>
                    <p>{selectedProject.projectDescription}</p>
                  </div>

                  {selectedProject.process && (
                    <div className="personal-process">
                      <h5>{selectedProject.processLabel}</h5>
                      <ol>
                        {selectedProject.process.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {selectedProject.atGlance && (
                    <div className="case-study-glance">
                      <span>At a glance</span>
                      <ul>
                        {selectedProject.atGlance.map((fact) => (
                          <li key={fact}>{fact}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <aside className="personal-actions">
                  <span>Explore it</span>
                  <div className="personal-links">
                    {selectedProject.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        {link.label} <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                  {selectedProject.linkNote && (
                    <p className="personal-link-note">{selectedProject.linkNote}</p>
                  )}
                </aside>
              </section>
            )}

            {previousProject && nextProject && categoryItems.length > 1 && (
              <nav className="project-pager" aria-label="More projects">
                <button
                  type="button"
                  className="project-pager-link"
                  onClick={() => openProject(previousProject)}
                >
                  <span className="project-pager-label">← Previous project</span>
                  <strong>{projectNames[previousProject.id] ?? previousProject.title}</strong>
                </button>
                <button
                  type="button"
                  className="project-pager-link project-pager-next"
                  onClick={() => openProject(nextProject)}
                >
                  <span className="project-pager-label">Next project →</span>
                  <strong>{projectNames[nextProject.id] ?? nextProject.title}</strong>
                </button>
              </nav>
            )}
          </article>
        ) : (
          <div className={`work-grid work-grid-${visibleItems.length}`} role="tabpanel">
            {visibleItems.map((item, index) => (
              <article
                className={`work-card work-card-${item.color}`}
                key={item.id}
                onClick={() => openProject(item)}
              >
                <div className="work-thumbnail">
                  <img src={item.thumbnail} alt="" />
                  <div className="work-card-top">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{item.type}</span>
                  </div>
                  {item.category === 'animation' && (
                    <span className="thumbnail-badge thumbnail-play" aria-hidden="true">
                      ▶
                    </span>
                  )}
                  {item.category === 'personal' && (
                    <span className="thumbnail-badge">build + code</span>
                  )}
                </div>
                <div className="work-card-copy">
                  <h3>{projectNames[item.id] ?? item.title}</h3>
                  <p>{item.title}</p>
                  <ul aria-label="Project skills">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  className="work-open"
                  aria-label={`Open ${item.title} case study`}
                >
                  <span>View project</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
      {!selectedProject && (
        <p className="work-footnote">
          Pick a shelf, then open a project—the page stays right here.
        </p>
      )}
    </section>
  )
}

export function AboutSection() {
  const [frontPhoto, setFrontPhoto] = useState<'main' | 'detail'>('main')

  return (
    <section className="about-section site-section" id="about">
      <div className="about-collage" aria-label="A few snapshots of Melat">
        <button
          type="button"
          className={`about-photo about-photo-main ${frontPhoto === 'main' ? 'is-front' : 'is-back'}`}
          onClick={() => setFrontPhoto('main')}
          aria-label={
            frontPhoto === 'main'
              ? 'Main portrait is currently in front'
              : 'Bring main portrait to the front'
          }
        >
          <img src={aboutPortrait} alt="Melat smiling" />
          <span className="about-photo-caption">me, in my natural habitat</span>
          <span className="photo-peek" aria-hidden="true">
            tap me
          </span>
        </button>
        <button
          type="button"
          className={`about-photo about-photo-detail ${frontPhoto === 'detail' ? 'is-front' : 'is-back'}`}
          onClick={() => setFrontPhoto('detail')}
          aria-label={
            frontPhoto === 'detail'
              ? 'Laughing portrait is currently in front'
              : 'Bring laughing portrait to the front'
          }
        >
          <img src={portrait} alt="Melat laughing" />
          <span className="about-photo-caption">big laugh energy</span>
          <span className="photo-peek" aria-hidden="true">
            your turn
          </span>
        </button>
        <span className="about-tape" aria-hidden="true" />
        <svg className="about-arrow" viewBox="0 0 130 100" aria-hidden="true">
          <path d="M118 8C74 16 52 44 47 81" />
          <path d="m31 68 16 15 17-16" />
        </svg>
      </div>

      <div className="about-copy">
        <p className="section-kicker">About me, but not the stiff version</p>
        <h2>
          Curious by default.
          <br />
          <span>Serious about the right things.</span>
        </h2>
        <p className="about-lead">
          I’m Melat. I like messy questions, clear language, and the moment a complicated thing
          finally clicks.
        </p>
        <p>
          I got here the long way. I started with 2D animation, drawing characters and storyboards,
          and kept going while I studied computer science at Addis Ababa University. Along the way
          I ran content for a magazine, designed fintech apps, built interfaces in React, and
          cleaned data for a humanitarian organization. It looks like a zigzag from the outside,
          but it’s one habit in different tools: figure out what someone needs to understand, then
          make it clear.
        </p>
        <p>
          I care about how something feels to the person using it, reading it, or watching it. So
          I listen closely, notice the awkward bits, and keep asking “why?” until the work has a
          reason to exist.
        </p>
        <p className="about-access-note">
          In 2022 I turned high school textbooks into audiobooks with the Ethiopian National
          Association of the Blind, so students who couldn’t read the pages could still learn from
          them. It’s one of the first projects that made me care about access.
        </p>

        <div className="skills">
          <div className="skills-heading">
            <span>What I bring to the table</span>
            <svg viewBox="0 0 120 24" aria-hidden="true">
              <path d="M2 15c23-9 39 6 60-2s34-2 56-7" />
            </svg>
          </div>
          <ul aria-label="Design skills">
            <li>Design & UX</li>
            <li>Data & reporting</li>
            <li>Front-end (React)</li>
            <li>Communication</li>
            <li>2D animation</li>
            <li>Content & storytelling, marketing</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export function ExperienceSection() {
  const [activeChapter, setActiveChapter] = useState(0)
  const chapter = experienceChapters[activeChapter]

  return (
    <section className="experience-section site-section" id="resume">
      <div className="section-heading experience-heading">
        <p className="section-kicker">Professional journey</p>
        <h2>
          Not a ladder.
          <br />
          <span>More like a trail of clues.</span>
        </h2>
        <p className="section-intro">
          Every role added a lens. Together, they help me see the whole picture.
        </p>
      </div>

      <div className="career-desk">
        <div className="career-index" role="tablist" aria-label="Professional experience">
          <p className="career-index-label">Choose a chapter to open</p>
          {experienceChapters.map((item, index) => (
            <button
              type="button"
              role="tab"
              aria-selected={activeChapter === index}
              className={`career-tab career-tab-${item.color} ${activeChapter === index ? 'is-active' : ''}`}
              key={item.id}
              onClick={() => setActiveChapter(index)}
            >
              <span className="career-tab-number">0{index + 1}</span>
              <span className="career-tab-copy">
                <strong>{item.role}</strong>
                <small>{item.workplace}</small>
              </span>
              <span className="career-tab-period">{item.period}</span>
            </button>
          ))}
          <span className="career-index-note">click a file to rummage through it</span>
        </div>

        <article
          key={chapter.id}
          className={`career-file career-file-${chapter.color}`}
          role="tabpanel"
        >
          <span className="career-file-tab">{chapter.period}</span>
          <span className="career-paperclip" aria-hidden="true" />
          <header className="career-brief-header">
            <div>
              <p>{chapter.workplace}</p>
              <h3>{chapter.title}</h3>
              <span>{chapter.period}</span>
            </div>
            <span
              className={`career-paper-logo career-paper-logo-${chapter.id}`}
              aria-hidden="true"
            >
              {companyLogos[chapter.id] ? (
                <img src={companyLogos[chapter.id]} alt="" />
              ) : (
                companyMarks[chapter.id]
              )}
            </span>
          </header>
          <p className="career-summary">{chapter.summary}</p>

          <div className="career-brief-footer">
            <div>
              <h4>Skills in the room</h4>
              <ul>
                {chapter.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
            <a href={demoLinks.resume} target="_blank" rel="noreferrer">
              View details in my résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="career-file-note">{chapter.note}</span>
        </article>
      </div>

      <div className="resume-strip">
        <div>
          <span className="resume-label">The neat, one-page version</span>
          <strong>Kind words from the Chronos CEO and a university lecturer.</strong>
        </div>
        <a
          className="button button-solid"
          href={demoLinks.resume}
          target="_blank"
          rel="noreferrer"
          download="Melat-Getachew-CV-2026.pdf"
        >
          Download my résumé ↗
        </a>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="contact-copy">
          <p className="section-kicker">One last note before you go</p>
          <h2>
            Good ideas usually
            <br />
            <span>start with hello.</span>
          </h2>
          <p>
            Have a knotty product problem, an interesting role, or an idea that is still a
            scribble? I’d love to hear about it.
          </p>
          <div className="availability">
            <span aria-hidden="true" />
            Open to thoughtful conversations and collaborations
          </div>
          <nav className="contact-socials" aria-label="Find Melat online">
            <a href={demoLinks.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={demoLinks.github} target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href={demoLinks.telegram} target="_blank" rel="noreferrer">
              Telegram <span aria-hidden="true">↗</span>
            </a>
            <a href={demoLinks.website}>
              Website <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>

        <div className="contact-mail">
          <div className="envelope-back" aria-hidden="true">
            <span className="envelope-flap" />
            <span className="envelope-pocket" />
          </div>
          <div className="contact-postcard">
            <div className="postcard-stamp" aria-hidden="true">
              <svg viewBox="-35 -35 70 70">
                <g>
                  {Array.from({ length: 10 }, (_, index) => (
                    <line
                      key={index}
                      x1="0"
                      y1="-22"
                      x2="0"
                      y2="-30"
                      transform={`rotate(${index * 36})`}
                    />
                  ))}
                </g>
                <path d="M0-17c10 0 18 8 18 18S10 19 0 19-18 11-18 1-10-18 18-18Z" />
              </svg>
            </div>
            <span className="postcard-mark">LET’S TALK</span>
            <div className="postcard-message">
              <span>To:</span>
              <strong>Someone with a good question</strong>
              <p>
                Tell me what you’re making,
                <br />
                fixing, or figuring out.
              </p>
            </div>
            <div className="postcard-address">
              <span>Write to me at</span>
              <a href="mailto:melatgetachew700@gmail.com?subject=Hello%20Melat">
                melatgetachew700@gmail.com
              </a>
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <i aria-hidden="true" />
            </div>
            <a
              className="postcard-send"
              href="mailto:melatgetachew700@gmail.com?subject=Hello%20Melat"
            >
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="envelope-hint" aria-hidden="true">
            a little note for you
          </span>
        </div>

        <div className="contact-footer">
          <span>Designed with questions, sunshine, and probably too many tabs.</span>
          <a href="#top">Back to the top ↑</a>
        </div>
      </div>
    </footer>
  )
}
