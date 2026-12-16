import type { Project } from './types';

/**
 * Portfolio projects. The home page, the case pages, the sitemap and metadata
 * are all generated from here. Russian copy lives in `projects.ru.ts`.
 *
 * Screenshots live in /public/projects/<slug>/: `cover.jpg` and `shot-*.jpg`
 * are 1440×900 desktop captures, `mobile.jpg` is a 390×844 phone capture.
 */
export const projects: Project[] = [
  {
    slug: 'avtomaster',
    title: 'AvtoMaster',
    tagline: 'Car repair shop website with 168 priced jobs and booking',
    description:
      'A website for a car repair shop: 14 service directions, each with its own page, a price list of 168 jobs, a four-step repair process and booking straight from any price row — built as a demo for real repair shops.',
    category: 'Auto service',
    kind: 'Client demo',
    year: 2026,
    role: 'Design and development',
    stack: ['PHP 8', 'SQLite', 'JavaScript', 'CSS', 'Apache', 'Content Security Policy'],
    links: { live: 'https://demo-maket-avtoservic.ru/avto/' },
    domain: 'demo-maket-avtoservic.ru/avto',
    color: '#e8431e',
    cover: '/projects/avtomaster/cover.jpg',
    gallery: [
      '/projects/avtomaster/shot-1.jpg',
      '/projects/avtomaster/shot-2.jpg',
      '/projects/avtomaster/shot-3.jpg',
    ],
    mobile: '/projects/avtomaster/mobile.jpg',
    overview:
      'AvtoMaster is a demo I show to owners of car repair shops: their own site, ready to be filled with their address, prices and photos. Car owners come with one fear — that the bill will grow after the car is already on the lift — so the whole site is about prices named up front.',
    challenge:
      'A repair shop does dozens of different jobs, and a visitor looks for one: “how much is a timing belt”. The catalog had to be big enough to be useful yet easy to scan, and the site had to stand apart from the usual template with a stock photo of a smiling mechanic.',
    solution:
      'The catalog is data in PHP: 14 directions, groups of jobs and 168 jobs with a starting price and duration. Every direction gets its own page and all prices are collected on one page; any “Book” button carries the chosen job into the single booking form on the home page. The look is a night garage: black and cream, one signal orange, condensed capitals, black-and-white photos with grain and a tachometer of ticks that lights up step by step in “How the repair goes”. The header shows the local time and whether the shop is open right now.',
    features: [
      {
        title: 'Catalog of 168 jobs',
        description: '14 directions, each with its own page: types of work, a price table and the repair stages.',
      },
      {
        title: 'Booking from any price',
        description: 'Every “Book” button opens the home page form with the job already filled in.',
      },
      {
        title: 'How the repair goes',
        description: 'A pinned screen where a tachometer of ticks lights up as the four steps go by.',
      },
      {
        title: 'Open right now',
        description: 'The header shows the city time and “open until…” or “we open tomorrow at…”.',
      },
      {
        title: 'Safe public demo',
        description: 'No personal data, no cookies, no third-party requests, closed API and a strict CSP.',
      },
    ],
    results: [
      { value: 168, label: 'Jobs with prices' },
      { value: 14, label: 'Service pages' },
      { value: 52, label: 'Automated checks' },
    ],
    learnings:
      'People trust a repair shop that shows its prices: a long, honest price list sells better than any slogan.',
  },
  {
    slug: 'demozub',
    title: 'DemoZub',
    tagline: 'Dental clinic website with doctors, prices and online booking',
    description:
      'A premium website for a private dental clinic: a hero slider, services with prices, doctors filtered by specialty, a first-visit guide, documents, FAQ and booking where the patient picks a service and a doctor — built as a demo for real clinics.',
    category: 'Healthcare',
    kind: 'Client demo',
    year: 2026,
    role: 'Design and development',
    stack: ['PHP 8', 'SQLite', 'JavaScript', 'Lenis', 'CSS'],
    links: { live: 'https://demo-maket-avtoservic.ru/dental/' },
    domain: 'demo-maket-avtoservic.ru/dental',
    color: '#0b52c8',
    cover: '/projects/demozub/cover.jpg',
    gallery: ['/projects/demozub/shot-1.jpg', '/projects/demozub/shot-2.jpg', '/projects/demozub/shot-3.jpg'],
    mobile: '/projects/demozub/mobile.jpg',
    overview:
      'DemoZub is a demo for dental clinics that have no website or only a booking widget. One codebase serves any number of clinics: each gets its own settings file, and a link with its name opens the site with its brand, address and contacts.',
    challenge:
      'Clinic owners have seen plenty of template sites. This one had to look expensive and calm, work smoothly on an old phone and still answer the patient’s questions: what it costs, who the doctor is and how to book.',
    solution:
      'A full-screen hero slider, services and prices in a single cobalt block, doctor cards with a filter by specialty and booking in two choices: service and doctor. Smooth scrolling and scroll animations run on desktop, while phones get a light mode without heavy effects. The backend is PHP with SQLite and a clinic dashboard for requests; in the public demo it is locked, and the site sends no requests to third-party servers.',
    features: [
      {
        title: 'Services and prices',
        description: 'Seven directions in one block: pick one to see a photo, a description and the price list.',
      },
      {
        title: 'Doctors',
        description: 'Cards with experience and specialization, a filter by specialty and “Book this doctor”.',
      },
      {
        title: 'Booking in two choices',
        description: 'A service and a doctor or “any available”, with the starting price shown right away.',
      },
      {
        title: 'One code for many clinics',
        description: 'Each clinic is a settings file; the link opens the site with its name, address and contacts.',
      },
      {
        title: 'Light mode for phones',
        description: 'Without smooth scrolling and parallax on phones, so the site does not lag on weak devices.',
      },
    ],
    results: [
      { value: 7, label: 'Service directions' },
      { value: 4, label: 'Doctors with a filter' },
      { value: 0, label: 'Third-party requests' },
    ],
    learnings:
      'A premium feel comes from restraint: big photos, one accent color and nothing that makes a phone stutter.',
  },
  {
    slug: 'vellum',
    title: 'Vellum',
    tagline: 'Clothing store with a catalog, cart and customer accounts',
    description:
      'A complete online store for a fictional clothing atelier: a catalog with filters, product pages with colors and sizes, a cart, a wishlist and sign-up with email confirmation\u00a0— in Russian and English.',
    category: 'E-commerce',
    kind: 'Pet project',
    year: 2026,
    role: 'Full-stack development',
    stack: ['Next.js', 'Prisma', 'PostgreSQL · Neon', 'Server Actions', 'Tailwind CSS', 'Nodemailer'],
    links: { live: 'https://cloth-shop-lac.vercel.app/' },
    domain: 'cloth-shop-lac.vercel.app',
    color: '#3046e0',
    cover: '/projects/vellum/cover.jpg',
    gallery: ['/projects/vellum/shot-1.jpg', '/projects/vellum/shot-2.jpg', '/projects/vellum/shot-3.jpg'],
    mobile: '/projects/vellum/mobile.jpg',
    overview:
      'Vellum is a store for an imaginary atelier in Porto that sews clothes in small batches. I wanted it to behave like a real shop rather than a pretty home page: real accounts, a cart that is still there after a reload, and a catalog you can actually filter.',
    challenge:
      'An online store is dozens of small scenarios: pick a color and a size, add to the cart, sign up, confirm the email, come back a week later and find everything in place. Each of them has to be fast and obvious\u00a0— otherwise the buyer simply leaves.',
    solution:
      'The catalog, product pages and cart run on Next.js server components and Server Actions. Adding to the cart or the wishlist responds instantly thanks to optimistic updates. Data lives in PostgreSQL (Neon) and is accessed through Prisma. Sign-up uses my own session-based auth with a one-time code sent by email over SMTP, and a demo account lets anyone look around in one click.',
    features: [
      {
        title: 'Catalog with filters',
        description: 'Filter by category, size and color, then sort the results\u00a0— 42 items across five categories.',
      },
      {
        title: 'Product page',
        description:
          'Photo gallery, color and size selection with sold-out sizes crossed out, materials and care, and “you may also like”.',
      },
      {
        title: 'Cart and wishlist',
        description: 'Add from a card or from the product page\u00a0— the counters in the header update instantly.',
      },
      {
        title: 'Customer accounts',
        description: 'Sign-up with a code sent to your email, sign-in, and a demo account for a quick look.',
      },
      {
        title: 'Two languages',
        description: 'The whole store is available in Russian and English, and the chosen language is remembered.',
      },
    ],
    results: [
      { value: 42, label: 'Products in the catalog' },
      { value: 5, label: 'Product categories' },
      { value: 2, label: 'Interface languages' },
    ],
    learnings:
      'In e-commerce it is the small things that sell: a crossed-out sold-out size, a counter that reacts instantly, a cart that is still there tomorrow.',
  },
  {
    slug: 'brew-and-bean',
    title: 'Brew & Bean',
    tagline: 'Specialty coffee shop website with online table booking',
    description:
      'A website for a specialty coffee shop that makes you want to drop in: a menu by category, a seasonal offer, spaces for work and events, and a booking form where the guest picks a zone, a date and a time.',
    category: 'Café & restaurant',
    kind: 'Pet project',
    year: 2026,
    role: 'Frontend development',
    stack: ['Next.js', 'React Hook Form', 'Zod', 'Tailwind CSS', 'Base UI', 'React Day Picker', 'Swiper', 'IMask'],
    links: { live: 'https://coffee-next-five.vercel.app/' },
    domain: 'coffee-next-five.vercel.app',
    color: '#2f8a5c',
    cover: '/projects/brew-and-bean/cover.jpg',
    gallery: [
      '/projects/brew-and-bean/shot-1.jpg',
      '/projects/brew-and-bean/shot-2.jpg',
      '/projects/brew-and-bean/shot-3.jpg',
    ],
    mobile: '/projects/brew-and-bean/mobile.jpg',
    overview:
      'Brew & Bean is a concept site for a small chain of specialty coffee shops in three cities. In a few seconds it has to convey the atmosphere, show the menu with prices and let a guest book a table without calling.',
    challenge:
      'Booking forms are where people usually give up: too many fields, unclear time slots, errors that appear only after pressing “Send”. And the site still has to feel cozy, not like a form builder.',
    solution:
      'The form guides the guest step by step: first the zone and the date, and only then the times that fit them. The date is picked in a calendar, the phone number gets a mask, and every field is validated with React Hook Form and Zod. The request goes to a Next.js Route Handler. The atmosphere comes from large photos, a serif headline and calm motion.',
    features: [
      {
        title: 'Table booking',
        description: 'Zone, number of guests, date and time\u00a0— the available times depend on the chosen zone and date.',
      },
      {
        title: 'Menu by category',
        description: 'Hot and iced coffee, matcha and tea, pastries\u00a0— switched with tabs, with serving sizes and prices.',
      },
      {
        title: 'Spaces and events',
        description: 'A work zone, a shared table, a meeting room and an event space\u00a0— each with a short description.',
      },
      {
        title: 'Locations',
        description: 'Three coffee shops with addresses, opening hours and a “Get directions” button.',
      },
      {
        title: 'Guest reviews',
        description: 'A slider with guest reviews that can be swiped on a phone.',
      },
    ],
    results: [
      { value: 4, label: 'Zones to book' },
      { value: 3, label: 'Coffee shop locations' },
      { value: 4, label: 'Menu categories' },
    ],
    learnings:
      'A good form is a conversation: ask one thing at a time and never offer an option that is not available.',
  },
  {
    slug: 'briz',
    title: 'Briz',
    tagline: 'Dental clinic website that eases the fear of the dentist',
    description:
      'A multi-page website for a dental clinic in Volgograd: services with honest prices, doctors, patient reviews and booking in a couple of clicks\u00a0— through a callback form or Telegram.',
    category: 'Healthcare',
    kind: 'Pet project',
    year: 2026,
    role: 'Frontend development',
    stack: ['Next.js', 'GSAP', 'Tailwind CSS', 'Base UI'],
    links: { live: 'https://dentist-landing-liart.vercel.app/' },
    domain: 'dentist-landing-liart.vercel.app',
    color: '#1a8f93',
    cover: '/projects/briz/cover.jpg',
    gallery: ['/projects/briz/shot-1.jpg', '/projects/briz/shot-2.jpg', '/projects/briz/shot-3.jpg'],
    mobile: '/projects/briz/mobile.jpg',
    overview:
      'Briz is a concept site for a private dental clinic. People open such sites anxious: will it hurt, how much will it cost, can I trust this doctor? Every block on the page answers one of these questions.',
    challenge:
      'Fourteen services, prices that depend on diagnostics, and a visitor who is afraid of the dentist. The site had to explain all of this calmly and lead to booking without pressure.',
    solution:
      'The first screen gives the essentials: a warm photo, a free consultation offer, guarantees and installments. Services open in an accordion on the home page, and each one has its own page with what is included and a price list. Doctors are shown with their experience and specialization, while the callback form and Telegram are always at hand. GSAP adds soft scroll animations.',
    features: [
      {
        title: 'A page for every service',
        description: 'What is included, indicative prices and the leading specialists\u00a0— for each of the 14 services.',
      },
      {
        title: 'Services accordion',
        description: 'All treatments on one screen: open one to see a photo, a short description and the starting price.',
      },
      {
        title: 'Doctors',
        description: 'Cards with experience and specialization, and a “Book this doctor” button on each one.',
      },
      {
        title: 'Quick booking',
        description: 'A callback form with a phone mask, booking via Telegram and a phone number in the header.',
      },
      {
        title: 'Answers before questions',
        description: 'Guarantees, 0% installments, help with the tax deduction and reviews from Yandex and 2GIS.',
      },
    ],
    results: [
      { value: 14, label: 'Services with their own page' },
      { value: 3, label: 'Ways to book a visit' },
      { value: 4, label: 'Key benefits on the first screen' },
    ],
    learnings:
      'In healthcare, design works when it reduces anxiety: prices up front, the doctors’ faces and no surprises.',
  },
  {
    slug: 'asphalt-vlg',
    title: 'Asphalt VLG',
    tagline: 'Lead generation site for an asphalt paving contractor',
    description:
      'A one-page website for a road works company in Volgograd: services, work stages, a cost estimate request and contacts. Requests from both forms arrive by email.',
    category: 'Construction',
    kind: 'Pet project',
    year: 2026,
    role: 'Frontend development',
    stack: ['Next.js', 'GSAP', 'React Hook Form', 'Zod', 'Tailwind CSS', 'Server Actions', 'IMask'],
    links: { live: 'https://asphalt-vlg.vercel.app/' },
    domain: 'asphalt-vlg.vercel.app',
    color: '#f5a623',
    cover: '/projects/asphalt-vlg/cover.jpg',
    gallery: [
      '/projects/asphalt-vlg/shot-1.jpg',
      '/projects/asphalt-vlg/shot-2.jpg',
      '/projects/asphalt-vlg/shot-3.jpg',
    ],
    mobile: '/projects/asphalt-vlg/mobile.jpg',
    overview:
      'Asphalt VLG is a concept site for a paving contractor. Its clients are homeowners, businesses and housing associations, and all of them want the same thing: to understand what the job involves and how much it will cost.',
    challenge:
      'In construction a website is judged by one thing: does it bring requests. A visitor has to see quickly that the company handles their kind of site, understand the process and leave their contacts without extra phone calls.',
    solution:
      'A calm light palette with a road-sign orange accent, a hero photo of real Volgograd road works, services as photo cards and six work stages from request to handover. The estimate form asks only what the estimator needs: site type, load, current base and extra work. Both forms are validated with React Hook Form and Zod, the phone number gets a mask, and a Server Action sends the request by email with a toast confirming it.',
    features: [
      {
        title: 'Estimate request',
        description:
          'Site type, load, base and extra work\u00a0— curbs, drainage, removing the old surface, hauling soil.',
      },
      {
        title: 'Requests by email',
        description: 'Both forms are sent by a Server Action; a hidden honeypot field filters out spam bots.',
      },
      {
        title: 'Services',
        description: 'Six directions\u00a0— from roads and parking lots to asphalt crumb for country communities.',
      },
      {
        title: 'Work stages',
        description: 'Six clear steps from the request to handing over the site, including when the advance is paid.',
      },
      {
        title: 'Always in reach',
        description: 'Telegram and WhatsApp links, a floating call button and a “back to top” button.',
      },
    ],
    results: [
      { value: 6, label: 'Services' },
      { value: 6, label: 'Steps from request to handover' },
      { value: 2, label: 'Request forms' },
    ],
    learnings:
      'For a contractor the website is a sales manager: it answers the main questions and makes leaving a request effortless.',
  },
];
