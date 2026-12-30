// All website text and contact details live here. Change a line, every page updates.

export const site = {
  name: 'Noven Digital',
  legalName: 'Noven Digital Private Limited',
  url: 'https://novendigital.com', // used for SEO tags and the sitemap
  email: 'hello@novendigital.com',
  phone: '+91 72072 76333',
  phoneHref: 'tel:+917207276333',
  whatsapp: '917207276333', // country code + number, digits only
  city: 'Hyderabad, India',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/novendigital/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@NovenDigital' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/110888226/' },
  ],
};

export const pages = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/' },
  { label: 'Services', href: '/services/' },
  { label: 'Our Process', href: '/our-process/' },
  { label: 'Case Studies', href: '/case-studies/' },
  { label: 'Portfolio', href: '/portfolio/' },
  { label: 'Our Work', href: '/our-work/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: 'Contact Us', href: '/contact-us/' },
];

// "What we do" dropdown: [label, service id]
export const mega = [
  { title: 'Digital Marketing', id: 'digital-marketing', links: [['Meta & Google Ads', 'digital-marketing'], ['Retargeting & Funnels', 'digital-marketing'], ['Lead Generation', 'digital-marketing'], ['Social Media Marketing', 'social-media'], ['Analytics & Remarketing', 'analytics']] },
  { title: 'SEO & Content', id: 'seo-content', links: [['Technical & On-page SEO', 'seo-content'], ['Local SEO & Google Business', 'seo-content'], ['Keyword & Content Strategy', 'seo-content'], ['Blogs & Landing Page Copy', 'seo-content']] },
  { title: 'Web & AI', id: 'web-development', links: [['Website Development', 'web-development'], ['Landing Pages & Speed', 'web-development'], ['AI Automation & CRM', 'ai-automation'], ['WhatsApp & Email Automation', 'ai-automation'], ['AI Chatbots & Follow-ups', 'ai-automation']] },
  { title: 'Brand & Creative', id: 'brand-identity', links: [['Logo & Visual Identity', 'brand-identity'], ['Brand Guidelines', 'brand-identity'], ['Social & Ad Templates', 'brand-identity'], ['Reels & Short-form Content', 'social-media'], ['Packaging & Collateral', 'brand-identity']] },
];

export const stats = [
  { value: '50+', label: 'brands supported' },
  { value: '100+', label: 'digital campaigns' },
  { value: '3.5x', label: 'average client ROI' },
  { value: '24/7', label: 'AI-powered automation' },
];

export const aboutText =
  'We’re an AI digital marketing agency in India. We combine AI automation with high-end strategy, so we don’t just run ads. We build digital dominance for ambitious brands, and we show you every number as it happens.';

// `pos` is the place on the home page's winding path
export const services = [
  { id: 'digital-marketing', name: 'Digital marketing', short: 'Meta & Google Ads, optimized in real time.', text: 'Paid campaigns on Meta, Google and LinkedIn. AI keeps optimizing them and our strategists review every move.', items: ['Meta and Google Ads management', 'AI bid and budget optimization', 'Creative A/B testing at scale', 'Retargeting and funnel building'], pos: { top: '3%', left: '60%' }, icon: 'M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12' },
  { id: 'seo-content', name: 'SEO & content', short: 'Technical SEO and content that wins rankings.', text: 'Technical SEO and content aimed at rankings that keep bringing traffic after the ad spend ends.', items: ['Technical and on-page SEO', 'Keyword and content strategy', 'Blogs, landing pages and copy', 'Local SEO and Google Business'], pos: { top: '20%', left: '34%' }, icon: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5' },
  { id: 'social-media', name: 'Social media', short: 'AI-crafted calendars and community management.', text: 'AI-assisted content calendars, short-form video and community management that keep your brand active.', items: ['Monthly content calendars', 'Reels, posts and stories', 'Community management', 'Influencer and collaboration support'], pos: { top: '33%', left: '56%' }, icon: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z' },
  { id: 'web-development', name: 'Web development', short: 'Fast Next.js sites built to convert.', text: 'Fast, modern websites and landing pages designed to turn visitors into enquiries.', items: ['Next.js and WordPress builds', 'Mobile-first, SEO-ready pages', 'Speed and Core Web Vitals', 'Forms, tracking and integrations'], pos: { top: '45%', left: '17%' }, icon: 'M3 5h18v14H3zM3 9h18M6.5 7h.01M9.5 7h.01' },
  { id: 'ai-automation', name: 'AI automation', short: 'Custom CRM and workflows that save 20+ hours a week.', text: 'Custom CRM setups and automated workflows that save your team 20+ hours a week.', items: ['Lead capture to CRM flows', 'WhatsApp and email automation', 'AI chatbots and follow-ups', 'Reporting automation'], pos: { top: '60%', left: '34%' }, icon: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z' },
  { id: 'brand-identity', name: 'Brand identity', short: 'Design systems that make you the obvious choice.', text: 'Design systems and brand assets that help you stand out in a crowded market.', items: ['Logo and visual identity', 'Brand guidelines', 'Social and ad templates', 'Packaging and collateral'], pos: { top: '75%', left: '56%' }, icon: 'M12 3l8 4v10l-8 4-8-4V7zM12 12l8-5M12 12v9M12 12L4 7' },
  { id: 'analytics', name: 'Analytics', short: 'Live dashboards and ROI tracking.', text: 'Live dashboards and ROI tracking that tie every rupee of ad spend to a result.', items: ['Conversion and event tracking', 'Live Agency OS dashboards', 'Attribution and ROI reporting', 'Monthly insight reviews'], pos: { top: '88%', left: '20%' }, icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
];

// `result` is [big line, small line]. Only use numbers you can back up.
export const projects = [
  { id: 'cs-fashion', name: 'Premium Fashion Brand', industry: 'Fashion', service: 'Performance ads', image: '/images/fashion.webp', alt: 'Ad creative and ROAS growth dashboard for a fashion brand', result: ['320%', 'ROAS increase'], challenge: 'The brand was strong, but its paid social spend wasn’t converting into sales at the rate it needed.', work: 'Rebuilt the ad creative system, ran AI-assisted A/B tests at scale and set up a live ROAS dashboard.' },
  { id: 'cs-estates', name: 'Modern Estates', industry: 'Real estate', service: 'Lead generation', image: '/images/estates.webp', alt: 'Real estate lead campaign with a site-visit form', result: ['320%', 'more qualified leads in 60 days'], challenge: 'Enquiries came in steadily, but few came from serious buyers.', work: 'Ran Meta and Google lead campaigns with a site-visit booking form and automated CRM qualification.' },
  { id: 'cs-luxlife', name: 'LuxLife India', industry: 'Lifestyle', service: 'Analytics', image: '/images/luxlife.webp', alt: 'Live ad insights dashboard for a lifestyle brand', result: ['Live', 'ad insights, not monthly PDFs'], challenge: 'Performance reports arrived too late to act on.', work: 'Moved reporting to live ad dashboards on Agency OS, with weekly optimisation calls.' },
  { id: 'cs-freshbite', name: 'FreshBite Foods', industry: 'Food', service: 'Performance ads', image: '/images/freshbite.webp', alt: 'Food brand campaign tracking first-week orders', result: ['Day 1', 'measurable ROI'], challenge: 'After three other agencies, the brand needed proof that ads could drive orders quickly.', work: 'Built offer-led creative, used tight local targeting and tracked orders from the first week.' },
  { id: 'cs-urbanfit', name: 'UrbanFit Studio', industry: 'Fitness', service: 'Social media', image: '/images/urbanfit.webp', alt: 'Reels and Meta Ads campaign for a fitness studio', result: ['Reels', '+ Meta Ads that fill classes'], challenge: 'A new studio needed a steady flow of membership enquiries.', work: 'Produced short-form reels and ran Meta Ads with retargeting to turn views into trial bookings.' },
  { id: 'cs-brightpath', name: 'BrightPath Academy', industry: 'Education', service: 'Lead generation', image: '/images/brightpath.webp', alt: 'Education lead funnel with WhatsApp follow-ups', result: ['Funnels', 'that turn parents into enquiries'], challenge: 'Admissions depended on word of mouth and walk-ins.', work: 'Built lead funnels with landing pages, WhatsApp follow-ups and enquiry tracking.' },
];

// Client work: home page carousel + "Our work" page.
// category = top of the card, service + text = bottom.
// logo = brand logo shown in the home carousel (clients without one show their name until a logo file is added)
// image = card photo (free Unsplash photos for now; swap for the client's own creatives any time). imageAlt describes it.
// Without an image the card falls back to the drawing in lib/workArt.js.
export const work = [
  { name: 'The Lenscare', logo: '/images/logos/the-lenscare.png', handle: 'the_lenscare', image: '/images/work/the-lenscare.jpg', imageAlt: 'Eyeglasses on display in an optical store', category: 'Eye care', icon: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', service: 'Meta Ads & Reels', text: 'More store visits and online orders for eyewear and free eye check-ups.', about: 'Eyewear store with free eye check-ups and all-India delivery, serving Telangana and Andhra Pradesh.', tagline: 'Free eye check-ups', art: ['#0F3D5C', '#1E88C8', '#FFD54F'] },
  { name: 'Lumeraa Clinic', logo: '/images/logos/lumeraa-clinic.webp', handle: 'lumeraa.clinic', website: 'https://lumeraawellness.com/', image: '/images/work/lumeraa-clinic.jpg', imageAlt: 'Woman receiving a facial skin treatment', category: 'Healthcare', icon: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z', service: 'Lead Generation', text: 'Appointment bookings for skin, hair and laser treatments.', about: 'Skin and laser clinic in Kothapet, Hyderabad: inch loss, skin, hair and laser treatments without surgery.', tagline: 'Transformation without surgery', art: ['#5B2333', '#C98B7A', '#FFE3D8'] },
  { name: 'Bags N Shades Studio', logo: '/images/logos/bagsnshades-studio.png', handle: 'bagsnshades_studio', image: '/images/work/bagsnshades-studio.jpg', imageAlt: 'Woman in glasses holding a leather handbag', category: 'Fashion retail', icon: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2', service: 'Performance Ads', text: 'Ads that turn scrollers into buyers of sunglasses and handbags.', about: 'Premium sunglasses and handbags, in store and with online delivery.', tagline: 'Sunglasses & handbags', art: ['#111111', '#3A2A12', '#E8B04A'] },
  { name: 'Papino Ice Popsicles', logo: '/images/logos/papino-ice.png', handle: 'papino.ice', image: '/images/work/papino-ice.jpg', imageAlt: 'Rows of colourful popsicles', category: 'Food & desserts', icon: 'M8 7a4 4 0 0 1 8 0v8H8zM12 15v6', service: 'Social Media Marketing', text: 'Colourful content that builds buzz and franchise enquiries.', about: 'Popsicles, cream and candy from SR Nagar, Hyderabad, with franchise opportunities across AP and Telangana.', tagline: 'Sweet, cold & colourful', art: ['#2D7DD2', '#FF6FA8', '#FFF3B0'] },
  { name: 'Varahi Kitchen', logo: '/images/logos/varahi-kitchen.png', handle: 'varahikitchen', image: '/images/work/varahi-kitchen.jpg', imageAlt: 'Indian thali with rice and a variety of dishes', category: 'Restaurant', icon: 'M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 3-3 6s1 4 3 4v8', service: 'Local SEO & Social', text: 'More dine-in visits and delivery orders from nearby customers.', about: 'Restaurant in Indresham, Patancheru serving quality, hygienic food for dine-in and delivery.', tagline: 'Taste the best', art: ['#7A1F0E', '#C2410C', '#F2C14E'] },
  { name: 'Maahir Developers', logo: '/images/logos/maahir-developers.svg', handle: 'maahir_developers', website: 'https://www.maahirconstruction.com/', image: '/images/work/maahir-developers.jpg', imageAlt: 'Modern villa with a swimming pool', category: 'Real estate', icon: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6', service: 'Performance Marketing', text: 'Qualified enquiries for villas, apartments and turnkey builds.', about: 'Turnkey construction of villas, apartments and commercial spaces since 2015.', tagline: 'Quality construction since 2015', art: ['#1D2B3A', '#3E5C76', '#E0A84E'] },
  { name: 'WeHomes', logo: '/images/logos/wehomes.webp', handle: 'wehomesofficial', website: 'https://wehomes.in/', image: '/images/work/wehomes.jpg', imageAlt: 'Residential building under construction with scaffolding', category: 'Construction', icon: 'M4 21V8l6-4v17M10 21h10V11l-6-3M14 13h2M14 17h2M6 12h2M6 16h2', service: 'Lead Generation', text: 'Site-visit enquiries from serious home buyers in Hyderabad.', about: 'Residential and commercial builder in Hyderabad with 6+ years of experience and on-time delivery.', tagline: 'Quality • Transparency • On time', art: ['#0F5132', '#1F7A4D', '#E9F5EC'] },
  { name: 'Country Club', logo: '/images/logos/country-club.webp', handle: 'countryclubofficial', website: 'https://countryclubindia.net/', image: '/images/work/country-club.jpg', imageAlt: 'Resort swimming pool with umbrellas and lounge chairs', category: 'Hospitality', icon: 'M3 20h18M5 17c2-1.5 4-1.5 6 0s4 1.5 6 0M12 4a7 7 0 0 1 7 7H5a7 7 0 0 1 7-7zM12 11v6', service: 'Social Media & Ads', text: 'Membership enquiries for clubs, resorts and holidays.', about: 'Leisure and hospitality membership company since 1989, with clubs, holiday resorts and fitness centres. Based in Hyderabad.' },
  { name: 'Dr Avinash Nalluri', logo: '/images/logos/dr-avinash-ent.webp', id: 'dr-avinash-ent', website: 'https://dravinashent.com/', image: '/images/work/dr-avinash-ent.jpg', imageAlt: 'Doctor checking a patient’s ear with an otoscope', category: 'ENT specialist', icon: 'M8 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0M11 9a2 2 0 0 1 4 0', service: 'Local SEO & Google Ads', text: 'More appointment bookings from patients searching for an ENT specialist.', about: 'ENT specialist and head & neck surgeon in Hyderabad with 10+ years of experience, treating sinus, vertigo, allergies and more.' },
  { name: 'RL Tours & Travels', logo: '/images/logos/rl-tours.webp', id: 'rl-tours', website: 'https://rltoursandtravels.com/', image: '/images/work/rl-tours.jpg', imageAlt: 'Dubai skyline at night with light trails', category: 'Dubai travel', icon: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z', service: 'Performance Ads', text: 'Enquiries for Dubai holidays, visas and airport transfers.', about: 'Dubai and UAE travel specialists: visas, holiday packages, flights, hotels and transfers, with offices in Dubai and Hyderabad.' },
  { name: 'Assure Energy System', logo: '/images/logos/assure-energy.webp', handle: 'assureenergysystemhyd', website: 'https://assureenergy.in/', image: '/images/work/assure-energy.jpg', imageAlt: 'Close-up of solar panels on a building', category: 'Solar energy', icon: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4', service: 'Facebook Page Management', text: 'An active Facebook page that keeps solar customers informed and engaged.', about: 'Hyderabad renewable energy company since 2013: solar net metering, planning and design, UPS systems and industrial batteries.' },
  { name: 'Buildify Homes', logo: '/images/logos/buildify-homes.webp', logoDark: true, handle: 'buildify.homes', website: 'https://www.buildifyhomes.com/', image: '/images/work/buildify-homes.jpg', imageAlt: 'Modern two-storey duplex house at dusk', category: 'Construction', icon: 'M4 21V8l6-4v17M10 21h10V11l-6-3M14 13h2M14 17h2M6 12h2M6 16h2', service: 'Lead Generation', text: 'Enquiries for custom homes, villas and commercial builds.', about: 'Hyderabad builder of duplexes, villas and commercial spaces, with approvals support and construction packages.' },
  { name: 'Sri Swastik Developers', logo: '/images/logos/sri-swastik.webp', handle: 'sriswastikdevelopers', website: 'https://sriswastikdevelopers.com/', image: '/images/work/sri-swastik.jpg', imageAlt: 'Aerial view of residential plots and houses', category: 'Real estate', icon: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6', service: 'Lead Generation', text: 'Buyer enquiries for villa plots, apartments and farm plots.', about: 'Real estate marketing partner in Hyderabad since 2010, promoting villa open plots, apartments, gated communities and farm plots.' },
  { name: 'TripGrid', logo: '/images/logos/tripgrid.webp', handle: 'tripgrid.co.in', website: 'https://tripgrid-travel.vercel.app/', image: '/images/work/tripgrid.jpg', imageAlt: 'View of clouds through an airplane window', category: 'Travel', icon: 'M3 7h18v12H3zM8 7V5h8v2M3 12h18', service: 'Social Media Marketing', text: 'Holiday package enquiries from travellers across Hyderabad.', about: 'Hyderabad travel agency since 2016: flights, trains, buses, hotels, holiday packages and corporate travel.' },
];

export const testimonials = [
  { title: '320% increase in qualified leads within 60 days', text: 'Noven Digital’s data-driven approach helped us get there. Their client portal gives us a level of clarity no other agency offered.', name: 'Vikram Aditya', role: 'Founder, Modern Estates' },
  { title: 'We see real-time ad performance', text: 'The transparency through their Agency OS platform is incredible, and the AI-powered insights have transformed our marketing strategy.', name: 'Priya Venkatesh', role: 'CMO, LuxLife India' },
  { title: 'Measurable ROI from day one', text: 'We tried three agencies before Noven Digital. They delivered measurable ROI from day one.', name: 'Arjun Mehta', role: 'CEO, FreshBite Foods' },
];

export const faqs = [
  { q: 'What makes Noven Digital different?', a: 'We combine AI automation with human expertise. Our Agency OS platform shows you every ad, task and metric in real time, so no more waiting for monthly PDF reports.' },
  { q: 'How does your AI-powered approach work?', a: 'We use AI for fast content creation, automated bid optimization, A/B testing at scale and live budget allocation across Meta, Google and LinkedIn.' },
  { q: 'What is the Agency OS portal?', a: 'Your own client dashboard: live ad performance, tasks, meeting recordings, invoices and a direct line to your team, all in one place.' },
  { q: 'How long until we see results?', a: 'Most clients see better engagement within 14 days. ROAS scaling usually starts in the first 30 days, with full maturity by 90 days.' },
  { q: 'Do you work with small businesses?', a: 'Yes. Our Lite plan starts at ₹75,000 per month and is built for small businesses that want to start generating leads.' },
];

export const values = [
  { title: 'Goals you can measure', text: 'We agree targets before any money is spent, then report against them.', icon: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l9-9M17 3h4v4' },
  { title: 'AI does the grind', text: 'It handles testing, bidding and reporting. Strategists make the key calls.', icon: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z' },
  { title: 'Nothing hidden', text: 'A live client portal shows your ads, tasks and invoices. No monthly PDFs.', icon: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
  { title: 'Built for India', text: 'Campaigns are planned around Indian audiences, languages and budgets.', icon: 'M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z' },
];

export const steps = [
  { name: 'Discover', text: 'We learn your business, customers, competitors and numbers before spending any money.', get: ['Kick-off workshop', 'Audit of ads, site and tracking', 'Competitor and audience research'] },
  { name: 'Strategy', text: 'The findings become a plan: channels, budgets, creative angles and targets.', get: ['Channel and budget plan', 'Agreed goals and KPIs', '90-day roadmap'] },
  { name: 'Build', text: 'Creative, landing pages, tracking and automation are produced and tested before launch.', get: ['Ad creative and copy', 'Landing pages and forms', 'Tracking and CRM setup'] },
  { name: 'Launch', text: 'Campaigns go live, and you get access to the Agency OS portal to watch them.', get: ['Live campaigns', 'Portal access', 'Launch-week monitoring'] },
  { name: 'Optimise & report', text: 'AI handles testing and bidding while strategists steer. We review results with you regularly.', get: ['Continuous A/B testing', 'Live dashboards', 'Regular strategy calls'] },
];

export const days = [
  { day: 'Day 14', text: 'Better engagement. Most clients see early movement here.' },
  { day: 'Day 30', text: 'ROAS scaling starts, with more budget going to what works.' },
  { day: 'Day 90', text: 'Full maturity: campaigns, content and automation working together.' },
];

export const plans = [
  { name: 'Lite', who: 'For small businesses that want to start generating leads', price: '₹75,000', per: 'per month', items: ['One ad platform: Meta or Google', 'Monthly social posts', 'Basic SEO health check', 'Monthly strategy call', 'Agency OS portal access', 'Monthly performance report'], cta: 'Start with Lite' },
  { name: 'Growth', who: 'For brands ready to scale across channels', price: '₹1,50,000', per: 'per month', items: ['Meta and Google Ads', 'SEO and content plan', 'Social posts and reels', 'Conversion tracking and analytics', 'Fortnightly strategy calls', 'Live Agency OS dashboards'], cta: 'Choose Growth', featured: true },
  { name: 'Scale', who: 'For established brands that want a full growth team', price: 'Custom', per: 'priced on scope', items: ['Full-funnel, multi-channel marketing', 'AI automation and CRM workflows', 'Web development and brand identity', 'Dedicated team', 'Weekly strategy calls', 'Priority support'], cta: 'Talk to us' },
];
