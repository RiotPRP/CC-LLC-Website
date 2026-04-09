// Mock data for Consummate Consulting

export const companyInfo = {
  name: "CONSUMMATE CONSULTING",
  tagline: "Architects of Next-Generation American Metal Finishing",
  phone: "(971) 337-7796",
  email: "Sean@consummate-consulting.com",
  location: "Pacific Northwest",
  founded: "EST. 2024"
};

export const technicalSpecs = [
  {
    id: 1,
    title: "18-Gauge G90 Galvanized Steel",
    description: "Military-grade structural integrity for long-term durability"
  },
  {
    id: 2,
    title: "Dual-Stage MERV 13 Filtration",
    description: "Advanced air quality management for precision coating"
  },
  {
    id: 3,
    title: "Class I Div. II Certified Lighting",
    description: "Hazardous location compliance with optimal visibility"
  },
  {
    id: 4,
    title: "Digital Control Systems",
    description: "Real-time monitoring and data-driven optimization"
  }
];

export const catalogItems = [
  {
    id: 1,
    category: "Powder Coating Ovens",
    title: "High-Efficiency Batch Ovens",
    specs: [
      "Temperature Range: 200°F - 500°F",
      "Chamber Size: Custom configurations 4'x8' to 12'x24'",
      "Heat Source: Natural gas or electric options",
      "Insulation: 4\" mineral wool, R-16 minimum",
      "Recovery Time: <15 minutes to operating temp"
    ],
    features: [
      "Programmable PLC controls",
      "Multi-zone heating for uniform cure",
      "Energy-efficient recirculation systems",
      "Integrated exhaust management"
    ],
    image: "https://images.unsplash.com/photo-1581092918484-8313e1f4e1d9?w=800&q=80"
  },
  {
    id: 2,
    category: "Powder Coating Ovens",
    title: "Continuous Conveyor Ovens",
    specs: [
      "Conveyor Speed: Variable, 1-20 FPM",
      "Length: 20' to 100'+ custom builds",
      "Width: 4' to 12' opening",
      "Heating: Gas-fired or electric infrared",
      "Efficiency: 85%+ thermal efficiency"
    ],
    features: [
      "Automated temperature profiling",
      "Chain-on-edge or monorail systems",
      "Modular construction for expansion",
      "SCADA integration ready"
    ],
    image: "https://images.unsplash.com/photo-1565688534245-05d6b5be184a?w=800&q=80"
  },
  {
    id: 3,
    category: "Powder Coating Booths",
    title: "Manual Application Booths",
    specs: [
      "Dimensions: 8'x8'x8' to 16'x16'x12' custom",
      "Airflow: 100-150 FPM face velocity",
      "Collection: Cartridge or cyclone recovery",
      "Construction: 18-gauge galvanized steel",
      "Lighting: Class I Div. II LED arrays"
    ],
    features: [
      "Powder reclaim systems (up to 95% recovery)",
      "Quick-change color systems",
      "Ergonomic operator positioning",
      "Low-maintenance filter access"
    ],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80"
  },
  {
    id: 4,
    category: "Powder Coating Booths",
    title: "Automated Reciprocator Systems",
    specs: [
      "Travel: 4' to 12' vertical stroke",
      "Speed: Programmable 6-30 cycles/min",
      "Guns: 1-4 automatic guns per unit",
      "Integration: PLC-controlled sequencing",
      "Voltage: 30-100kV adjustable"
    ],
    features: [
      "Recipe storage for repeat jobs",
      "Minimal operator intervention",
      "Consistent coverage quality",
      "Integrated powder delivery"
    ],
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80"
  },
  {
    id: 5,
    category: "Parts Washing Systems",
    title: "Aqueous Cleaning Systems",
    specs: [
      "Tank Capacity: 100-1000 gallons",
      "Temperature: Heated to 140-180°F",
      "Pressure: 50-500 PSI adjustable",
      "Filtration: Multi-stage with oil separation",
      "Construction: 304 stainless steel"
    ],
    features: [
      "Zero VOC emissions",
      "Automatic chemistry dosing",
      "Closed-loop water recycling",
      "Programmable wash cycles"
    ],
    image: "https://images.unsplash.com/photo-1581092583537-20d51b2f54b3?w=800&q=80"
  },
  {
    id: 6,
    category: "Parts Washing Systems",
    title: "Burn-Off Ovens",
    specs: [
      "Temperature: Up to 750°F",
      "Chamber: Custom sizing available",
      "Afterburner: Thermal oxidation system",
      "Controls: Digital temperature management",
      "Cycle Time: 4-12 hours typical"
    ],
    features: [
      "Complete coating removal",
      "Minimal substrate damage",
      "EPA-compliant emissions",
      "Low operating cost per cycle"
    ],
    image: "https://images.unsplash.com/photo-1581092160366-4f0d1b8d2b83?w=800&q=80"
  }
];

export const supportTiers = [
  {
    id: 1,
    level: "LEVEL 1",
    title: "TACTICAL ADVISORY",
    price: "Contact for Pricing",
    features: [
      "24/7 Process & Production Advice",
      "Phone/Email Technical Support",
      "Troubleshooting Guidance",
      "Best Practices Documentation",
      "Quarterly Performance Reviews"
    ],
    ideal: "Growing shops establishing their workflow"
  },
  {
    id: 2,
    level: "LEVEL 2",
    title: "EMERGENCY PROTOCOL",
    price: "Contact for Pricing",
    features: [
      "Everything in Level 1, plus:",
      "On-Site Emergency Response",
      "Coating Failure Corrections",
      "The 'Fixed by Tomorrow' Guarantee",
      "Priority Equipment Diagnostics",
      "After-Hours Crisis Management"
    ],
    ideal: "High-volume operations requiring uptime assurance",
    highlighted: true
  },
  {
    id: 3,
    level: "LEVEL 3",
    title: "FULL SITE MASTERY",
    price: "Contact for Pricing",
    features: [
      "Everything in Level 1 & 2, plus:",
      "Dedicated Account Engineer",
      "Comprehensive Staff Training Programs",
      "Preventive Maintenance Planning",
      "Annual Process Optimization Audit",
      "Custom Racking & Tooling Design",
      "Regulatory Compliance Assistance"
    ],
    ideal: "Elite shops committed to continuous improvement"
  }
];

export const services = [
  {
    id: 1,
    title: "Full-Spectrum Workflow Optimization",
    description: "We leverage data collection and process analysis to identify hidden inefficiencies in your production line, showing you exactly where to focus capital to maximize productivity and reduce costly downtime.",
    icon: "LineChart"
  },
  {
    id: 2,
    title: "Custom Equipment Engineering",
    description: "Design and engineering of powder coating booths, high-efficiency ovens, and advanced parts washing systems. Every component is engineered to fit your specific workflow requirements.",
    icon: "Cog"
  },
  {
    id: 3,
    title: "Quality Control Implementation",
    description: "Establish measurement protocols, defect tracking systems, and operator training programs to ensure consistent, high-quality output that meets or exceeds industry standards.",
    icon: "Shield"
  },
  {
    id: 4,
    title: "VOC Compliance Transition",
    description: "Strategic planning and execution for shops converting from liquid coatings to powder coating systems. We navigate EPA and OSHA requirements to ensure you meet 2027 deadlines.",
    icon: "FileCheck"
  },
  {
    id: 5,
    title: "Custom Parts Racking Design",
    description: "Innovative racking solutions that maximize oven capacity, ensure proper grounding, and facilitate efficient material flow through your entire coating process.",
    icon: "Box"
  },
  {
    id: 6,
    title: "Operational Training Programs",
    description: "Staff investment programs covering quality control techniques, racking efficiency, equipment maintenance, and leadership development for your production teams.",
    icon: "GraduationCap"
  }
];

export const complianceTimeline = [
  {
    year: "2025",
    title: "Current State",
    description: "EPA begins enforcement of VOC restrictions on aerosol coatings. Early adopters gain competitive advantage.",
    status: "active"
  },
  {
    year: "2026",
    title: "Transition Period",
    description: "Major manufacturers announce phase-out of high-VOC products. Supply chain disruptions begin for liquid coating materials.",
    status: "upcoming"
  },
  {
    year: "2027",
    title: "Compliance Deadline",
    description: "Full enforcement of VOC bans on solvent-based coatings. Non-compliant operations face penalties and market exclusion.",
    status: "critical"
  },
  {
    year: "2028+",
    title: "Post-Transition Market",
    description: "Powder coating becomes industry standard. Shops that transitioned early dominate market share.",
    status: "future"
  }
];

export const testimonials = [
  {
    id: 1,
    company: "Northwest Fabrication Co.",
    text: "Consummate Consulting didn't just sell us equipment—they redesigned our entire workflow. Our reject rate dropped by 40% in the first quarter.",
    author: "Mike Patterson",
    role: "Operations Manager"
  },
  {
    id: 2,
    company: "Pacific Metal Works",
    text: "The Level 2 support saved us during a critical deadline. They had our oven back online in 18 hours. Worth every penny.",
    author: "Jennifer Torres",
    role: "Production Director"
  },
  {
    id: 3,
    company: "Columbia Industrial Coatings",
    text: "We were completely unprepared for the VOC regulations. Sean walked us through the entire transition—technical, financial, and operational. Now we're ahead of the curve.",
    author: "Robert Chen",
    role: "Owner & CEO"
  }
];
