const U = "https://images.unsplash.com";

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  credentials: string;
  bio: string;
  imageUrl: string;
}

export const team: TeamMember[] = [
  {
    id: "robert",
    name: "Robert Finkelshteyn",
    title: "Owner & Master Electrician",
    credentials: "Master Electrician · FL Lic. #EC13005123 · 20+ Years",
    bio: "Robert founded IRK Electrical Services in 2005 with a commitment to honest pricing, clean workmanship, and exceptional customer service. Based in Windermere, FL, he personally oversees every major project and has built the company's reputation one satisfied customer at a time across the Greater Orlando Area.",
    imageUrl: `${U}/photo-1560250097-0b93528c311a?w=600&q=80`,
  },
  {
    id: "sarah",
    name: "Sarah Chen",
    title: "Project Manager",
    credentials: "PMP Certified · Electrical Project Management",
    bio: "Sarah brings 10 years of electrical project management experience to IRK Electrical Services. She is the primary point of contact for commercial clients, coordinating multi-phase projects, scheduling inspections, and ensuring jobs stay on time and on budget. Sarah's clear communication and proactive updates are consistently praised by clients.",
    imageUrl: `${U}/photo-1573496359142-b8d87734a5a2?w=600&q=80`,
  },
  {
    id: "derek",
    name: "Derek Okafor",
    title: "Journeyman Electrician",
    credentials: "Journeyman Electrician · FL Lic. #EF13004501",
    bio: "Derek joined IRK Electrical Services in 2015 after completing his apprenticeship and earning his Florida Journeyman license. He specializes in residential wiring, panel work, and EV charger installations. Known for his methodical approach and clean installations, Derek has become the go-to lead on the team's most complex residential projects.",
    imageUrl: `${U}/photo-1507003211169-0a1dd7228f2d?w=600&q=80`,
  },
];
