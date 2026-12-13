// All repeating content lives here as arrays of objects, then gets rendered with .map()

export const PROFILE = {
  name: 'Faizal Saha',
  role: 'Web developer and UI/UX student',
  tagline: 'I build clear, easy-to-use websites that feel good on any screen.',
  about:
    "I'm a student who likes turning ideas into pages people can actually use. In my USERDES class I learned to test designs with real people and fix what confuses them. In WebProg I learned to build those designs with code.",
}

export const SOCIALS = {
  github: 'https://github.com/faizalsaha23',
  linkedin: '', // paste your LinkedIn profile URL here (hidden while empty)
  email: 'sahafaizal7@gmail.com',
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

// Quick links shown above the name in the hero
export const HERO_CHIPS = ['React Rebuild', 'Expense Tracker', 'Profile Website']

export const SKILLS = [
  { id: 1, name: 'React', group: 'Frontend' },
  { id: 2, name: 'Tailwind CSS', group: 'Frontend' },
  { id: 3, name: 'JavaScript', group: 'Frontend' },
  { id: 4, name: 'HTML & CSS', group: 'Frontend' },
  { id: 5, name: 'Bootstrap', group: 'Frontend' },
  { id: 6, name: 'Figma', group: 'Design' },
  { id: 7, name: 'Usability testing', group: 'Design' },
  { id: 8, name: 'Git & GitHub', group: 'Tools' },
]

// link = live site, repo = GitHub repo. Fill these in; empty ones are hidden.
// film + tag pick the animated poster art and its tagline (see PosterArt.jsx).
export const PROJECTS = [
  { id: 2, title: 'USERDES React Rebuild', category: 'Web', film: 'userdes', tag: 'The Rebuild',
    summary: 'My USERDES design rebuilt as a component-based web app.',
    details: 'A WebProg activity where I rebuilt my USERDES project with React, Vite and Tailwind CSS.',
    tags: ['React', 'Vite', 'Tailwind CSS'], link: '', repo: 'https://github.com/faizalsaha23/golden-hour-react' },
  { id: 3, title: 'Mini Expense Tracker', category: 'Web', film: 'expense', tag: 'Every Peso Counts',
    summary: 'Add daily expenses, filter them by category and see the total update automatically.',
    details: 'A WebProg activity in vanilla JavaScript using an array of objects, spread, destructuring, filter, map and reduce, with input validation.',
    tags: ['HTML', 'JavaScript', 'DOM'], link: '', repo: '' },
  { id: 6, title: 'Profile Website', category: 'Web', film: 'profile', tag: 'Meet the Maker',
    summary: 'A multi-page profile website with my skills and a contact card.',
    details: 'A WebProg activity practicing CSS, the box model and Flexbox across at least three pages.',
    tags: ['HTML', 'CSS', 'Flexbox'], link: '', repo: 'https://github.com/faizalsaha23/personal-profile-website' },
  { id: 1, title: 'A Golden Hour', category: 'UI/UX', film: 'golden', tag: 'Magic Hour',
    summary: 'A soft, coquette online clothing shop, redesigned across three prototype rounds.',
    details: 'My USERDES final output. Usability testers found the first version crowded, so I shortened the text, enlarged the Shop Now button, added whitespace, and separated the About section from the shopping path. The final version is mobile-first, with collections that are easy to scan.',
    tags: ['Bootstrap', 'Figma', 'Usability testing'], link: '', repo: '' },
  { id: 4, title: 'Azure Web Server', category: 'Cloud', film: 'azure', tag: 'Live in the Cloud',
    summary: 'An Ubuntu web server deployed on Microsoft Azure.',
    details: "A cloud computing practical: deploying the instructor's starter website from GitHub, securing the server and estimating its cost.",
    tags: ['Azure', 'Ubuntu', 'GitHub'], link: '', repo: '' },
  { id: 5, title: 'RPA App', category: 'Automation', film: 'rpa', tag: 'Rise of the Bots',
    summary: 'A group finals project on robotic process automation.',
    details: "Our group's RPA finals project.",
    tags: ['RPA', 'Teamwork'], link: '', repo: '' },
  { id: 7, title: 'Public Hospital Queue Management System', category: 'Data Structures', film: 'hospital', tag: 'Now Serving',
    summary: 'A group finals project on managing patient queues in a public hospital.',
    details: 'Our Data Structures finals project by team The Matrix.',
    tags: ['Data Structures', 'Teamwork'], link: '', repo: '' },
]