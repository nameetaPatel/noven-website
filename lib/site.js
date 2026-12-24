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

// About Us: mission, vision and motto (25 words each)
export const purpose = [
  { label: 'Our mission', title: 'Growth for every brand', text: 'To make AI-powered marketing accessible to every Indian business, from startups to enterprises, delivering transparent, measurable growth through smart automation, sharp strategy and honest reporting.', icon: 'M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l9-9M17 3h4v4' },
  { label: 'Our vision', title: 'India’s most trusted AI-first agency', text: 'To become India’s most trusted AI-first digital agency, where technology amplifies human creativity, clients see every number, and real business impact always replaces vanity metrics.', icon: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
  { label: 'Our motto', title: 'Scale impact with intelligence', text: 'Every rupee should work harder. We pair AI speed with human judgement, measure what matters, and stay accountable until your brand truly leads its market.', icon: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z' },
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
