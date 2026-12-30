// Use Bootstrap Icons names without the "bi-" prefix.
export const industries = [
  { name: 'Automotive', icon: 'car-front-fill' },
  { name: 'Precision Engineering', icon: 'gear-wide-connected' },
  { name: 'Aerospace', icon: 'airplane-fill' },
  { name: 'Electronics', icon: 'cpu-fill' },
  { name: 'Metal Fabrication', icon: 'tools' },
  { name: 'Energy', icon: 'lightning-charge-fill' },
  { name: 'Packaging', icon: 'boxes' },
  { name: 'Logistics', icon: 'truck-front-fill' },
]

export const downtimeStory = {
  title: 'Where did those 12 minutes go?',
  summary: 'A machine stop tells you when production paused. The operator’s notes tell you why.',
  events: [
    { time: '09:14', label: 'Machine stopped', icon: 'pause-circle' },
    { time: '09:17', label: 'Operator requested a tool change', icon: 'wrench' },
    { time: '09:26', label: 'Production resumed', icon: 'play-circle' },
  ],
}

export const scenes = [
  {
    "id": 1267338,
    "title": "Material flow",
    "alt": "A forklift moving materials in a warehouse",
    "body": "When a line waits for stock, compare the request time with the delivery time to find where the delay began.",
    "slug": "downtime"
  },
  {
    "id": 257736,
    "title": "Energy use",
    "alt": "Wiring inside an electrical cabinet",
    "body": "Compare meter readings with job counts to see how much energy each accepted part takes.",
    "slug": "energy-monitoring"
  },
  {
    "id": 257700,
    "title": "Plant operations",
    "alt": "Industrial towers under a blue sky",
    "body": "Review service dates against the production schedule before booking the next inspection.",
    "slug": "maintenance-monitoring"
  }
]

export const slides = [
  {
    "id": 1108101,
    "headline": "Smarter factories.",
    "accent": "Better decisions.",
    "text": "Monitor CNC machines, track production and reduce downtime with real-time shop floor insights.",
    "cta": "Explore solutions",
    "href": "/solutions",
    "uptime": 94,
    "effect": "network"
  },
  {
    "id": 256297,
    "headline": "Every machine.",
    "accent": "One clear view.",
    "text": "Compare output against targets and spot production delays before the shift ends.",
    "cta": "Track production",
    "href": "/solutions/production-monitoring",
    "uptime": 87,
    "effect": "scanner"
  },
  {
    "id": 2760243,
    "headline": "Plan maintenance.",
    "accent": "Protect uptime.",
    "text": "Use running hours and service history to schedule work around your production plan.",
    "cta": "Plan maintenance",
    "href": "/solutions/maintenance-monitoring",
    "uptime": 96,
    "effect": "radar"
  }
]

export const teams = [
  {
    "role": "Shift leaders",
    "image": 3862627,
    "alt": "Engineering team reviewing a laptop beside a machine",
    "question": "Which orders need attention?",
    "text": "Compare the accepted quantity with the shift target. If an order falls behind, check whether parts are awaiting inspection before scheduling another run.",
    "link": "smart-operator-dashboard",
    "label": "Operator dashboard"
  },
  {
    "role": "Maintenance teams",
    "image": 2760243,
    "alt": "Technician inspecting a large industrial assembly",
    "question": "Which stop should we investigate first?",
    "text": "Group interruptions by cause and add up the lost minutes. Several short stops on the same machine can take more production time than one long breakdown.",
    "link": "downtime",
    "label": "Downtime analysis"
  },
  {
    "role": "Plant managers",
    "image": 4483610,
    "alt": "Warehouse aisles with stacked materials",
    "question": "What changed across the plant?",
    "text": "Review exceptions from several lines between floor visits. Check who acknowledged each issue and which teams still need help before the next shift starts.",
    "link": "mobile-applications",
    "label": "Mobile applications"
  }
]
