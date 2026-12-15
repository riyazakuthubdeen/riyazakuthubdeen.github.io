/**
 * ALL SITE CONTENT LIVES HERE.
 * Everything below is taken from Riyaza's LinkedIn profile (exported Dec 2026).
 * Items marked `pending: true` are waiting for details — they render with a
 * neutral "details coming soon" state instead of invented text.
 */

/** Colour system — one colour per idea, reused across the site. */
export const palette = {
  cyan: '#22D3EE',
  violet: '#A78BFA',
  mint: '#34D399',
  amber: '#FBBF24',
  coral: '#FB7185',
  sky: '#60A5FA',
}

export const profile = {
  name: 'Riyaza Kuthubdeen',
  firstName: 'Riyaza',
  title: 'Business Analyst',
  currentRole: 'Product Associate, CC Solutions, AI & Automation',
  currentOrg: 'Daraz · Alibaba Group',
  location: 'Colombo, Sri Lanka',
  email: 'kuthubdeenriyaza@gmail.com',
  linkedin: 'https://www.linkedin.com/in/riyaza-kuthubdeen/',
  /** Drop a PDF at public/cv/Riyaza-Kuthubdeen-CV.pdf and set this to './cv/Riyaza-Kuthubdeen-CV.pdf' to show the Download CV button. */
  cvUrl: '' as string,
  /** Optional: a Formspree / Web3Forms endpoint. Empty = the form opens the visitor's email app instead. */
  formEndpoint: '' as string,
  headline: 'From ground-level insight to product decisions.',
  intro:
    'I’m a Business Analyst working in product at Daraz, part of Alibaba Group. I find out what is really happening for users, through testing, interviews and root-cause analysis, and turn it into clear requirements, documentation and insight that product teams can act on.',
}

export const about = {
  lead: 'Analytics training, field-tested habits.',
  paragraphs: [
    'I hold a BBSc (Hons) in Business Analytics from the University of Moratuwa. I have a solid foundation in data analysis, statistics, business analysis and business intelligence, with hands-on experience in Excel, SQL, Python, R and Power BI.',
    'My path has moved steadily closer to the product. At Vega Innovations I worked on market research, feasibility analysis and strategic planning for innovation-driven projects. At PickMe I joined product and operations teams as a Business Analyst intern: testing the driver and passenger apps end to end, running root-cause analysis on product issues, and going out on road tests and user interviews to see the problems first-hand.',
    'Today I work in product at Daraz (Alibaba Group), in the CC Solutions, AI & Automation team.',
  ],
  strengths: [
    { title: 'Analytical thinking', text: 'Root-cause analysis, requirement validation and structured problem-solving.' },
    { title: 'Close to the user', text: 'Road tests and interviews with drivers and passengers, not just dashboards.' },
    { title: 'Clear communication', text: 'Documentation, walkthroughs and presentations that teams can use.' },
    { title: 'Cross-functional', text: 'Working alongside product, operations and stakeholders across teams.' },
  ],
  interests: ['Business Analysis', 'Product', 'Business Analytics', 'Data Analytics', 'Project Management'],
}

/** "How I work" — every stage is backed by documented work. */
export const process = [
  {
    key: 'discover',
    color: palette.cyan,
    name: 'Discover',
    question: 'What is actually happening?',
    text: 'Start with the people using the product and the market around it.',
    evidence: [
      { what: 'Road testing and user interviews with drivers and passengers', where: 'PickMe' },
      { what: 'Competitive research for product teams', where: 'PickMe' },
      { what: 'Market research and feasibility analysis', where: 'Vega Innovations' },
    ],
  },
  {
    key: 'investigate',
    color: palette.violet,
    name: 'Investigate',
    question: 'Why is it happening?',
    text: 'Trace issues back to their cause before anyone writes a fix.',
    evidence: [
      { what: 'Root-cause analysis on product issues', where: 'PickMe' },
      { what: 'Managing Jira and L2 tickets', where: 'PickMe' },
      { what: 'Language-issue investigations', where: 'PickMe' },
    ],
  },
  {
    key: 'validate',
    color: palette.mint,
    name: 'Validate',
    question: 'Does it do what was required?',
    text: 'Check features against requirements and against real use.',
    evidence: [
      { what: 'End-to-end testing of the driver and passenger apps', where: 'PickMe' },
      { what: 'Validating requirements for revamped features', where: 'PickMe' },
      { what: 'Tamil and Sinhala UI translations in Figma', where: 'PickMe' },
    ],
  },
  {
    key: 'communicate',
    color: palette.amber,
    name: 'Communicate',
    question: 'Does everyone understand it?',
    text: 'Make the findings easy to act on.',
    evidence: [
      { what: 'Training documents and feature walkthroughs', where: 'PickMe' },
      { what: 'Internal process documentation', where: 'PickMe' },
      { what: 'Presentations for product teams and at a research conference', where: 'PickMe · Conference' },
    ],
  },
]

export type Role = {
  org: string
  orgNote?: string
  title: string
  period: string
  location: string
  current?: boolean
  summary: string
  points: string[]
  tags: string[]
  pending?: boolean
  color: string
}

export const experience: Role[] = [
  {
    org: 'Daraz',
    color: palette.coral,
    orgNote: 'Alibaba Group',
    title: 'Product Associate, CC Solutions, AI & Automation',
    period: 'Feb 2026 to present',
    location: 'Colombo, Sri Lanka',
    current: true,
    summary: 'Working in product at Daraz (Alibaba Group) as part of the CC Solutions, AI & Automation team.',
    points: [],
    tags: ['Product', 'AI & Automation', 'Solutions'],
    pending: true,
  },
  {
    org: 'PickMe',
    color: palette.mint,
    title: 'Business Analyst Intern',
    period: 'Jun 2025 to Dec 2025',
    location: 'Colombo, Sri Lanka',
    summary: 'Worked closely with product and operations teams on the driver and passenger apps.',
    points: [
      'Performed end-to-end testing of the driver and passenger apps and validated requirements for revamped features.',
      'Carried out root-cause analysis and managed Jira and L2 tickets for product issues.',
      'Ran road tests and interviewed drivers and passengers to gather real-world insight.',
      'Supported multilingual UI/UX improvements through Tamil and Sinhala translations in Figma.',
      'Prepared training documents, feature walkthroughs and internal process documentation.',
      'Conducted competitive research and created presentations for product teams.',
      'Worked on feature analysis, public pickup points and language-issue investigations.',
    ],
    tags: ['Requirements', 'Testing', 'Root-cause analysis', 'Jira', 'Figma', 'User research'],
  },
  {
    org: 'Vega Innovations',
    color: palette.violet,
    title: 'Business Development Intern',
    period: 'Jun 2024 to Dec 2024',
    location: 'Colombo, Sri Lanka',
    summary: 'Supported business development and analytics within innovation-driven projects.',
    points: [
      'Contributed to market research and feasibility analysis.',
      'Coordinated with stakeholders and supported strategic planning.',
      'Built a working understanding of business processes, analytics-driven decision-making and cross-functional collaboration.',
    ],
    tags: ['Market research', 'Feasibility', 'Stakeholders', 'Strategy'],
  },
]

export const leadership = [
  { org: 'AIESEC in Sri Lanka', title: 'CR Team Leader, oGT', period: 'Jan 2024 to Sep 2024' },
  { org: 'AIESEC in Sri Lanka', title: 'B2B Team Member, oGT', period: 'Oct 2023 to Apr 2024' },
  { org: 'University of Moratuwa', title: 'Business Development Team Member', period: 'Apr 2023 to Nov 2023' },
  { org: 'University of Moratuwa', title: 'B2B Team Member', period: 'Feb 2023 to Aug 2023' },
]

export const skillGroups = [
  {
    name: 'Business Analysis',
    color: palette.cyan,
    blurb: 'Turning what people need into what teams build.',
    skills: ['Requirements validation', 'Root-cause analysis', 'Feature analysis', 'App & feature testing', 'Process documentation', 'Performance analysis'],
    seenAt: 'PickMe internship · core profile skills',
  },
  {
    name: 'User & Market Research',
    color: palette.mint,
    blurb: 'Getting the real picture before deciding.',
    skills: ['User interviews', 'Road testing', 'Competitive research', 'Market research', 'Feasibility analysis'],
    seenAt: 'PickMe · Vega Innovations',
  },
  {
    name: 'Data & Business Intelligence',
    color: palette.violet,
    blurb: 'Analysing data and presenting it clearly.',
    skills: ['Business intelligence', 'Data analysis', 'Statistics', 'Data visualization', 'Excel', 'SQL', 'Python', 'R', 'Power BI'],
    seenAt: 'Business Analytics degree and hands-on practice',
  },
  {
    name: 'Product & Delivery',
    color: palette.coral,
    blurb: 'Working inside product teams.',
    skills: ['Product development', 'Jira / L2 ticket management', 'Figma', 'Multilingual UI/UX (Tamil, Sinhala)'],
    seenAt: 'PickMe · Daraz',
  },
  {
    name: 'Communication & Stakeholders',
    color: palette.amber,
    blurb: 'Making findings easy to act on.',
    skills: ['Presentations', 'Training documents', 'Feature walkthroughs', 'Stakeholder engagement', 'Cross-functional collaboration'],
    seenAt: 'PickMe · Vega Innovations · AIESEC',
  },
  {
    name: 'Business Foundations',
    color: palette.sky,
    blurb: 'The commercial side of analysis.',
    skills: ['Business development', 'Strategic planning', 'Modern marketing', 'Accounting & finance', 'Information technology'],
    seenAt: 'Vega Innovations · CASED · CA Sri Lanka · UoM',
  },
]

export type Project = {
  id: string
  title: string
  context: string
  summary: string
  problem?: string
  objective?: string
  approach: string[]
  tools: string[]
  findings?: string
  outcome?: string
  pending?: boolean
  color: string
}

export const projects: Project[] = [
  {
    id: 'research',
    color: palette.amber,
    title: 'Conference research presentation',
    context: 'Open University of Sri Lanka · conference on entrepreneurship',
    summary: 'Presented key findings from a research study at an Open University of Sri Lanka conference on entrepreneurship.',
    approach: ['Presented the study’s key findings to the conference session.'],
    tools: ['Research', 'Presentation'],
    pending: true,
  },
  {
    id: 'multilingual',
    color: palette.cyan,
    title: 'Multilingual UI and language-issue investigation',
    context: 'PickMe · driver and passenger apps',
    summary: 'Investigated language issues in the apps and supported Tamil and Sinhala UI improvements.',
    objective: 'Support multilingual UI/UX improvements across the driver and passenger apps.',
    approach: [
      'Investigated reported language issues in the apps.',
      'Supported Tamil and Sinhala translations of the UI in Figma.',
    ],
    tools: ['Figma', 'Jira'],
    pending: true,
  },
  {
    id: 'pickup-points',
    color: palette.mint,
    title: 'Public pickup points',
    context: 'PickMe · product project',
    summary: 'Contributed to PickMe’s work on public pickup points as part of the product team.',
    approach: ['Contributed business analysis to the public pickup points project.'],
    tools: ['Business analysis'],
    pending: true,
  },
  {
    id: 'feature-validation',
    color: palette.violet,
    title: 'Feature analysis and requirements validation',
    context: 'PickMe · revamped app features',
    summary: 'Tested revamped features end to end and validated them against their requirements.',
    objective: 'Make sure revamped features in the driver and passenger apps met their requirements.',
    approach: [
      'Performed end-to-end testing of the driver and passenger apps.',
      'Validated requirements for revamped features.',
      'Ran road tests and user interviews to see features in real use.',
      'Traced issues with root-cause analysis and managed them through Jira and L2 tickets.',
    ],
    tools: ['Jira', 'Road testing', 'User interviews'],
    pending: true,
  },
]

export const education = [
  {
    school: 'University of Moratuwa',
    award: 'BBSc (Hons), Business Science',
    detail: 'Specialising in Business Analytics',
    period: '2021 to 2026',
    primary: true,
  },
  { school: 'University of Moratuwa', award: 'Diploma in Information Technology', detail: '', period: 'Oct 2023 to Nov 2024' },
]

export const certifications = [
  { name: 'Modern Marketing', level: 'Certificate level', org: 'CASED', period: 'Jan to Apr 2024' },
  { name: 'Accounting and Finance', level: 'Business level', org: 'Institute of Chartered Accountants of Sri Lanka', period: 'Sep 2021' },
  { name: 'English, Business & Corporate Communication', level: 'Proficiency', org: 'Asian Campus of Management and Technology', period: 'Nov 2020 to Mar 2021' },
]

export const highlights = [
  { color: palette.coral, title: 'Product at Alibaba Group', text: 'Product Associate at Daraz, in the CC Solutions, AI & Automation team.' },
  { color: palette.violet, title: 'Business Analytics degree', text: 'BBSc (Hons) in Business Analytics, University of Moratuwa.' },
  { color: palette.mint, title: 'Field-tested insight', text: 'Road tests and user interviews with drivers and passengers at PickMe.' },
  { color: palette.cyan, title: 'Multilingual product work', text: 'Tamil and Sinhala UI translations and language-issue investigations.' },
  { color: palette.amber, title: 'Research presenter', text: 'Presented key findings at an Open University of Sri Lanka conference.' },
  { color: palette.sky, title: 'Leadership', text: 'Led a team as CR Team Leader at AIESEC in Sri Lanka.' },
]

/** Career path — real milestones only. */
export const journey = [
  { year: '2021', title: 'Started BBSc (Hons) in Business Analytics', org: 'University of Moratuwa', color: palette.violet },
  { year: '2023', title: 'B2B and Business Development teams', org: 'University of Moratuwa · AIESEC', color: palette.sky },
  { year: '2024', title: 'Business Development Intern, and CR Team Leader', org: 'Vega Innovations · AIESEC', color: palette.amber },
  { year: '2025', title: 'Business Analyst Intern', org: 'PickMe', color: palette.mint },
  { year: '2026', title: 'Product Associate, AI & Automation', org: 'Daraz · Alibaba Group', color: palette.coral },
]

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
