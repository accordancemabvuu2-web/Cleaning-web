import { images, type SiteImage } from './images';

export interface CleaningService {
  id: string;
  slug: string;
  title: string;
  category: 'residential' | 'commercial' | 'specialized';
  shortDescription: string;
  fullDescription: string;
  features: string[];
  image: SiteImage;
  badge?: string;
}

export const servicesData: CleaningService[] = [
    {
    id: "after-hours-janitorial",
    slug: "after-hours-janitorial-cleaning-toronto",
    title: "After-Hours Janitorial Cleaning",
    category: "commercial",
    shortDescription: "Overnight cleaning for offices and medical clinics, ready before your team arrives in the morning.",
    fullDescription: "We clean your office or clinic after closing hours so your staff and clients walk into a spotless space every morning, with zero disruption to your workday.",
    features: [
      "Offices, clinics, and medical practices",
      "Evening and overnight scheduling",
      "Desks, washrooms, and common areas",
      "Ready before opening, every morning"
    ],
    image: images.afterHoursJanitorial,
    badge: "Overnight service"
  },
  {
    id: "commercial-office",
    slug: "commercial-office-cleaning-toronto",
    title: "Commercial & Office Cleaning",
    category: "commercial",
    shortDescription: "Reliable recurring cleaning for offices and business premises, scheduled around normal operations.",
    fullDescription: "We provide tailored office and workplace cleaning for businesses, including common areas, washrooms, kitchens, floors, and high-touch surfaces. Recurring cleaning contracts and access arrangements can be agreed in advance, with after-hours and overnight schedules where mutually arranged.",
    features: [
      "Office, workplace, and common-area cleaning",
      "Washroom, kitchen, floor, and surface cleaning",
      "Recurring cleaning contracts",
      "Agreed after-hours or overnight access"
    ],
    image: images.commercialOffice,
    badge: "Commercial"
  },
  {
    id: "residential",
    slug: "post-construction-cleanup-toronto",
    title: "Post-Construction Cleanup",
    category: "residential",
    shortDescription: "Detailed cleanup that turns a newly built or renovated property into a move-in-ready space.",
    fullDescription: "We remove construction dust, debris, residue, and fine particles from every surface so your project is ready for its final walkthrough, handover, or occupancy.",
    features: [
      "Fine dust and debris removal",
      "Surface, fixture, and floor detailing",
      "Final clean for inspections and handover",
      "Move-in-ready presentation standard"
    ],
    image: images.constructionCleanup,
    badge: "Our core service"
  },
  {
    id: "commercial",
    slug: "high-rise-development-cleaning-toronto",
    title: "High-Rise Development Cleaning",
    category: "commercial",
    shortDescription: "Scalable cleaning support for multi-unit towers and large residential developments.",
    fullDescription: "Our crews coordinate with site teams to clean suites, common areas, lobbies, corridors, and amenities across high-rise projects.",
    features: [
      "Multi-suite and common-area cleaning",
      "Lobby, corridor, and amenity spaces",
      "Construction residue and dust control",
      "Flexible project-based scheduling"
    ],
    image: images.highRise,
    badge: "Large-scale projects"
  },
  {
    id: "deep-cleaning",
    slug: "townhouse-residential-cleaning-toronto",
    title: "Townhouse & Residential Projects",
    category: "residential",
    shortDescription: "Consistent, detail-focused cleaning for townhouse communities and new residential builds.",
    fullDescription: "We deliver a reliable finish across individual units and shared spaces, helping builders and property teams meet presentation and turnover standards.",
    features: [
      "Unit-by-unit finishing cleans",
      "Kitchens, bathrooms, and fixtures",
      "Windowsills, trim, and baseboards",
      "Turnover-ready final presentation"
    ],
    image: images.residentialDevelopment,
    badge: "Project ready"
  },
  {
    id: "move-in-out",
    slug: "final-handover-cleaning-toronto",
    title: "Final Handover Cleaning",
    category: "residential",
    shortDescription: "A final presentation clean for inspections, handovers, occupancy, and new homeowners.",
    fullDescription: "We prepare completed spaces for the moment they are shown, inspected, handed over, or occupied, with careful attention to every visible detail.",
    features: [
      "Final inspection preparation",
      "Interior cupboards and drawers",
      "Windows, doors, trim, and floors",
      "Handover-ready quality standard"
    ],
    image: images.handoverKeys,
    badge: "Inspection ready"
  }
];

export const CUSTOM_SCOPE_LABEL = 'Custom Cleaning Request';