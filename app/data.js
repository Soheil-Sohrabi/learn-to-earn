export const INSTRUCTORS = {
  leo: { name: 'Leo Hartley', role: 'Senior front-end engineer', img: 'inst-leo', bio: 'Ten years shipping web apps for retailers and banks. Leo teaches the way he reviews code: small steps, real projects.' },
  sami: { name: 'Sami Haddad', role: 'Machine-learning researcher', img: 'inst-sami', bio: 'Former university lecturer who now builds AI tools for small firms. Explains the maths only when it earns its place.' },
  dan: { name: 'Daniel Ruiz', role: 'Smart-contract auditor', img: 'inst-dan', bio: 'Has reviewed more than 60 token and DeFi contracts. Teaches security first, syntax second.' },
  nora: { name: 'Nora Kaya', role: 'Freelance product designer', img: 'inst-nora', bio: 'Went freelance in 2019 and has kept a full diary since. Shares the proposals, rates and emails that work.' },
  omar: { name: 'Omar Sadiq', role: 'Data analyst', img: 'inst-omar', bio: 'Builds dashboards for NHS trusts and charities. Loves a clean spreadsheet more than is healthy.' },
};

const mods = (list) => list.map(([title, lessons]) => ({ title, lessons: lessons.map(([t, m]) => ({ t, m })) }));

export const COURSES = [
  {
    slug: 'javascript-job-ready', title: 'JavaScript from zero to job-ready', cat: 'Development', level: 'Beginner', price: 149, rating: 4.8, students: 3120, hours: 38, img: 'flatlay', inst: 'leo',
    blurb: 'Learn the language of the web by building six projects, from a tip calculator to a full booking app.',
    outcomes: ['Write modern JavaScript with confidence', 'Work with the DOM, events and fetch', 'Use Git and deploy your projects', 'Pass a junior developer take-home test'],
    modules: mods([
      ['Getting started', [['How the web works', 8], ['Your editor and browser tools', 12], ['Variables and types', 15]]],
      ['Logic and functions', [['Conditions and loops', 18], ['Functions and scope', 20], ['Project: tip calculator', 25]]],
      ['The DOM', [['Selecting and changing elements', 16], ['Events and forms', 22], ['Project: to-do list', 30]]],
      ['Working with data', [['Arrays and objects', 20], ['fetch and async/await', 24], ['Project: weather app', 35]]],
    ]),
  },
  {
    slug: 'practical-ai', title: 'Practical AI for everyday work', cat: 'AI', level: 'Beginner', price: 129, rating: 4.9, students: 4580, hours: 14, img: 'desk', inst: 'sami',
    blurb: 'Use AI assistants to write, research and automate the boring parts of your job, safely and with good judgement.',
    outcomes: ['Write prompts that give reliable answers', 'Check AI output for errors', 'Automate a weekly report', 'Know what never to paste into a chatbot'],
    modules: mods([
      ['How language models work', [['What a model actually does', 10], ['Strengths and blind spots', 12]]],
      ['Prompting well', [['Giving context and examples', 14], ['Asking for structure', 12], ['Checking the answer', 15]]],
      ['Automation', [['Spreadsheets with AI', 18], ['Project: the weekly report', 28]]],
    ]),
  },
  {
    slug: 'blockchain-essentials', title: 'Blockchain and crypto essentials', cat: 'Blockchain', level: 'Beginner', price: 99, rating: 4.6, students: 2210, hours: 9, img: 'phone', inst: 'dan',
    blurb: 'Understand wallets, keys, tokens and exchanges without the hype, and learn to spot a scam in thirty seconds.',
    outcomes: ['Explain how a blockchain records data', 'Set up and back up a wallet', 'Read a transaction on a block explorer', 'Recognise common scams'],
    modules: mods([
      ['Foundations', [['Ledgers and consensus', 12], ['Keys, wallets and seed phrases', 16]]],
      ['Using crypto safely', [['Exchanges and fees', 14], ['Reading a block explorer', 12], ['Scams and how they work', 18]]],
    ]),
  },
  {
    slug: 'solidity-smart-contracts', title: 'Smart contracts with Solidity', cat: 'Blockchain', level: 'Intermediate', price: 199, rating: 4.7, students: 1340, hours: 26, img: 'deal', inst: 'dan',
    blurb: 'Write, test and audit Ethereum smart contracts, and deploy a token and an escrow contract to a test network.',
    outcomes: ['Write Solidity contracts with tests', 'Use Foundry for testing and deployment', 'Avoid re-entrancy and overflow bugs', 'Deploy to a public testnet'],
    modules: mods([
      ['Solidity basics', [['Types, storage and memory', 20], ['Functions and modifiers', 18]]],
      ['Testing', [['Foundry set-up', 15], ['Writing your first tests', 25]]],
      ['Security', [['Re-entrancy', 22], ['Access control', 18], ['Project: escrow contract', 40]]],
    ]),
  },
  {
    slug: 'freelance-first-clients', title: 'Freelancing: win your first five clients', cat: 'Career', level: 'All levels', price: 79, rating: 4.8, students: 2870, hours: 7, img: 'tutor-online', inst: 'nora',
    blurb: 'Price your work, write proposals that get answered and run calls that end with a yes.',
    outcomes: ['Set a day rate you can live on', 'Write a one-page proposal', 'Run a discovery call', 'Send invoices that get paid on time'],
    modules: mods([
      ['Positioning', [['Pick a niche you can explain', 12], ['Your portfolio in one page', 15]]],
      ['Winning work', [['Finding the first leads', 14], ['Proposals that get answered', 18], ['The discovery call', 16]]],
      ['Getting paid', [['Rates and contracts', 14], ['Invoices and late payers', 10]]],
    ]),
  },
  {
    slug: 'data-analysis-python', title: 'Data analysis with Python', cat: 'Data', level: 'Intermediate', price: 169, rating: 4.7, students: 1960, hours: 22, img: 'student-maya', inst: 'omar',
    blurb: 'Clean messy spreadsheets, find the story in the numbers and present it in charts people understand.',
    outcomes: ['Load and clean data with pandas', 'Group, filter and join tables', 'Make clear charts', 'Present findings to non-technical people'],
    modules: mods([
      ['Python for analysts', [['Notebooks and the basics', 18], ['Lists, dicts and loops', 20]]],
      ['pandas', [['Loading and cleaning data', 24], ['Grouping and joining', 26]]],
      ['Telling the story', [['Charts that work', 20], ['Project: council spending report', 40]]],
    ]),
  },
];

export const CATS = ['All', ...new Set(COURSES.map(c => c.cat))];
export const lessonCount = c => c.modules.reduce((s, m) => s + m.lessons.length, 0);
export const byslug = Object.fromEntries(COURSES.map(c => [c.slug, c]));
