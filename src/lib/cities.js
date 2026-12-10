/**
 * City landing pages for local search ("business advisory Kochi"), one template: src/pages/city.jsx.
 * All visible text here is client-approved (drafts in docs/drafts/). Each city must have genuinely different text:
 * pages that only swap the city name are ignored by Google.
 * `services`: slugs from `services` in site.js, each with its own one-line description for this page.
 * The FAQ is also written into the page's hidden data as FAQPage (scripts/prerender.mjs).
 */
export const cities = [
  {
    slug: "kochi",
    name: "Kochi",
    path: "/business-consultant-kochi",
    region: "Ernakulam",
    metaTitle: "Business Advisory Firm in Kochi",
    metaDescription:
      "Business advisory in Kochi for SMEs, family businesses and growing companies: strategy, performance, people, finance and systems, from diagnosis to implementation.",
    hero: {
      eyebrow: "Business advisory · Kochi",
      title: "Business Advisory for Kochi’s Growing Businesses",
      lead: "Strategy, performance, people and systems for business owners across Kochi and Ernakulam.",
    },
    context: {
      eyebrow: "Growing a business in Kochi",
      title: "Kochi is growing fast. So are the demands on its businesses.",
      text: "From the port and export trade to IT in Kakkanad, Kochi’s businesses are growing faster than the systems behind them. We help you find the real issues, fix the right things first and keep growth under control.",
    },
    audiences: {
      eyebrow: "Who we work with",
      title: "Advisory shaped around your stage of growth",
      items: [
        { icon: "family", title: "Family-owned businesses", text: "Professional management and governance for the next generation." },
        { icon: "growth", title: "Growing SMEs", text: "Stronger systems, clear accountability, scalable processes." },
        { icon: "industry", title: "Exporters and processors", text: "Seafood, spices and food processing: cost control and reporting." },
        { icon: "tech", title: "Technology and services", text: "IT, hospitality and service firms scaling teams and delivery." },
        { icon: "venture", title: "New ventures", text: "Business model, set-up and market entry, in Kochi or beyond." },
      ],
    },
    servicesHead: { eyebrow: "How we help", title: "Connected capabilities. One business objective." },
    services: [
      { slug: "strategy-advisory", text: "A clear direction and a plan you can act on." },
      { slug: "performance-improvement", text: "Less friction, measurable performance." },
      { slug: "people-and-change", text: "The right structure, roles and leadership." },
      { slug: "finance-and-accounting", text: "Financial discipline and reporting you can trust." },
      { slug: "digital-and-innovation", text: "The right ERP, CRM and automation." },
    ],
    approach: {
      eyebrow: "Working with us in Kochi",
      title: "Close to your business, not just your reports.",
      items: [
        { title: "On-site", text: "At your office, plant or site in Kochi." },
        { title: "Practical", text: "Fitted to your size and resources." },
        { title: "Through to delivery", text: "We stay until the changes are in place." },
        { title: "Beyond Kochi", text: "Across Kerala and into Gujarat." },
      ],
    },
    faqHead: { eyebrow: "FAQ", title: "Questions from Kochi businesses" },
    faq: [
      {
        q: "Do you work with small businesses in Kochi?",
        a: "Yes. Much of our work is with growing SMEs and family businesses, with systems sized to your business.",
      },
      {
        q: "Which parts of Kochi do you cover?",
        a: "All of Kochi and Ernakulam district, including Kakkanad, Edappally, Kalamassery, Vyttila and the city centre. We meet clients on-site.",
      },
      {
        q: "What does a first conversation involve?",
        a: "A short discussion about where your business is, what is holding it back and what you want to achieve.",
      },
      {
        q: "Do you also handle statutory audit or tax filing?",
        a: "No. Our finance work is advisory. Audit and regulated tax or legal work stay with your chartered accountant, and we work alongside them.",
      },
    ],
    cta: {
      title: "Let’s discuss what your Kochi business needs next.",
      text: "The first step is to understand where you are and what needs to change.",
    },
  },
];

export const cityByPath = (path) => cities.find((c) => c.path === path.replace(/\/+$/, ""));
export const cityByName = (name) => cities.find((c) => c.name === name);
