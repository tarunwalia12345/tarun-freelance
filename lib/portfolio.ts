export const services = [
  { id: "website", title: "Small business websites", icon: "layout", description: "A complete site for your services, hours, location, and the next step you want customers to take.", detail: "New sites · Multi-page builds" },
  { id: "redesign", title: "Website redesigns", icon: "refresh", description: "Keep the content that works and give customers a site that’s clearer, faster to navigate, and easier to use on a phone.", detail: "Content review · Mobile redesign" },
  { id: "landing", title: "Landing pages", icon: "target", description: "Give a promotion, a new location, or a single service a focused page with a clear call to action.", detail: "Campaigns · One-page sites" },
  { id: "maintenance", title: "Website maintenance", icon: "settings", description: "Get help with content changes, troubleshooting, and small improvements as your business evolves.", detail: "Content updates · Ongoing care" },
  { id: "backend", title: "Custom web functionality", icon: "code", description: "Add the forms, business rules, or data workflows you need when an off-the-shelf solution falls short.", detail: "Java & Spring Boot · Databases" },
  { id: "integration", title: "Booking & integrations", icon: "link", description: "Connect the site to an appointment tool or a service your business already uses, where the platform supports it.", detail: "Booking · Forms · APIs" },
] as const;

export const packages = [
  { id: "starter", name: "Starter", price: "$199", prefix: "From", introduction: "A focused one-page site for a new business or a single service.", inclusions: ["One responsive page", "Contact and location section", "Basic SEO setup", "One revision round"], service: "landing" },
  { id: "business", name: "Business", price: "$499", prefix: "From", introduction: "A full site with room to explain what you do and help customers reach you.", inclusions: ["Up to five responsive pages", "Custom branding and inquiry form", "Basic SEO setup", "Two revision rounds"], service: "website" },
  { id: "premium", name: "Custom", price: "Let’s scope it", prefix: "Custom quote", introduction: "For multi-page builds with more complex requirements or integrations.", inclusions: ["Tailored page and feature scope", "Booking or third-party integrations", "Custom workflows where needed", "Agreed launch and handover plan"], service: "website" },
] as const;

export const categories = ["All", "Real estate", "Home services", "Accounting", "Interior design"] as const;

export const projects = [
  {
    "slug": "harbor-and-pine",
    "name": "Harbor & Pine Realty",
    "category": "Real estate",
    "label": "Real estate",
    "blurb": "Help buyers find properties and give sellers a way to ask for a valuation.",
    "image": "/portfolio/harbor-and-pine-laptop.png",
    "mobile": "/portfolio/harbor-and-pine-phone.png",
    "alt": "Homepage of the Harbor & Pine Realty concept website",
    "url": "https://harbor-pine-realty-public.vercel.app/",
    "color": "florist",
    "goal": "Help buyers find properties and give sellers a way to ask for a valuation.",
    "approach": "Give buyers and sellers separate paths from the homepage.",
    "features": [
      "Featured properties",
      "Showing enquiries",
      "Home valuation requests"
    ]
  },
  {
    "slug": "northline-plumbing",
    "name": "Northline Plumbing & Heating",
    "category": "Home services",
    "label": "Home services",
    "blurb": "Help customers get urgent plumbing help or request a quote for planned work.",
    "image": "/portfolio/northline-plumbing-laptop.png",
    "mobile": "/portfolio/northline-plumbing-phone.png",
    "alt": "Homepage of the Northline Plumbing & Heating concept website",
    "url": "https://northline-plumbing-three.vercel.app/",
    "color": "fitness",
    "goal": "Help customers get urgent plumbing help or request a quote for planned work.",
    "approach": "Keep call and quote options easy to reach on mobile.",
    "features": [
      "Mobile call button",
      "Postcode coverage checker",
      "Quote request form"
    ]
  },
  {
    "slug": "ledgerwise-accounting",
    "name": "Ledgerwise Accounting",
    "category": "Accounting",
    "label": "Accounting",
    "blurb": "Help small business owners understand accounting services before getting in touch.",
    "image": "/portfolio/ledgerwise-accounting-laptop.png",
    "mobile": "/portfolio/ledgerwise-accounting-phone.png",
    "alt": "Homepage of the Ledgerwise Accounting concept website",
    "url": "https://ledgerwise-accounting.vercel.app/",
    "color": "dental",
    "goal": "Help small business owners understand accounting services before getting in touch.",
    "approach": "Show the services and pricing alongside a clear path to a consultation.",
    "features": [
      "Accounting service overview",
      "Pricing comparison",
      "Consultation enquiry form"
    ]
  },
  {
    "slug": "studio-terra",
    "name": "Studio Terra Interiors",
    "category": "Interior design",
    "label": "Interior design",
    "blurb": "Help prospective clients understand the studio’s style and enquire about a project.",
    "image": "/portfolio/studio-terra-laptop.png",
    "mobile": "/portfolio/studio-terra-phone.png",
    "alt": "Homepage of the Studio Terra Interiors concept website",
    "url": "https://studio-terra-interiors.vercel.app/",
    "color": "grooming",
    "goal": "Help prospective clients understand the studio’s style and enquire about a project.",
    "approach": "Lead with the gallery and give visitors a direct path to a consultation.",
    "features": [
      "Project gallery",
      "Design service overview",
      "Consultation enquiry form"
    ]
  }
] as const;
export type Project = (typeof projects)[number];

export const steps = [
  { number: "01", title: "Discovery", description: "We agree on your audience, what customers need to do on the site, and what’s in scope." },
  { number: "02", title: "Design & build", description: "I build around your branding and content and share a working preview so you can try it on your phone." },
  { number: "03", title: "Review & refine", description: "You review the preview. I make the agreed revisions and test links, forms, and key pages." },
  { number: "04", title: "Launch & handover", description: "With your approval, I launch the site and hand over the agreed access and a guide for making updates." },
];

export const faqs = [
  ["How long does a website take?", "A one-page site can often take one to two weeks after I receive your content. Multi-page sites and integrations take longer. I’ll confirm the timeline after we agree on scope and feedback dates."],
  ["Can you redesign my current website?", "Yes. I start by reviewing the current pages, what customers use most, and what needs to change. We’ll agree which content, page addresses, and features to keep."],
  ["Will my website work on phones?", "Yes. I design for phones first and check navigation, forms, reading comfort, and tap targets across common screen sizes before launch."],
  ["Can I edit the website myself?", "When self-editing matters to you, we’ll pick a platform and set up the sections you need to maintain. Handover includes a guide to the edits the platform supports."],
  ["Can you help with domains and hosting?", "Yes. I can help you choose a setup and connect a domain you own. We’ll agree who owns the accounts and pays for renewals before the build."],
  ["Can you add booking or a contact form?", "Yes. I can build an inquiry form or connect your preferred scheduling service once we confirm what the platform supports and how you want to handle customer information."],
  ["Do you offer support after launch?", "Yes. We can arrange one-off updates or ongoing maintenance for content changes, troubleshooting, and small improvements."],
  ["Who owns the website after the project?", "We agree on domain ownership, hosting accounts, admin access, and deliverables before work starts. Source-code export or migration depends on the platform and is included only when supported and agreed in scope."],
] as const;

export const budgets = ["Under $250", "$250–$499", "$500–$999", "$1,000–$2,499", "$2,500+", "Help me estimate"] as const;
export const timelines = ["Within two weeks", "Within a month", "Within three months", "Flexible / exploring"] as const;
export const goals = ["Get more calls or inquiries", "Take appointment requests", "Show services and prices", "Promote an offer or location", "Improve an existing site", "Something else"] as const;
export const serviceTitle = (id: string) => services.find((item) => item.id === id)?.title ?? "Help me choose";
