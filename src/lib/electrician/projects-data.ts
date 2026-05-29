export type ProjectType = "Residential" | "Commercial";

export interface Project {
  id: string;
  title: string;
  location: string;
  type: ProjectType;
  description: string;
  imageUrl: string;
  scope: string;
}

const U = "https://images.unsplash.com";

export const projects: Project[] = [
  {
    id: "dr-phillips-panel-upgrade",
    title: "Dr. Phillips Panel Upgrade",
    location: "Dr. Phillips, Orlando FL",
    type: "Residential",
    description:
      "Replaced a failing Federal Pacific panel with a new 200A Square D panel in a 1970s ranch home. Added 10 new circuits, coordinated the utility company disconnect, and passed county inspection on the first visit.",
    imageUrl: `${U}/photo-1652715564391-38cc4475b7f5?q=80&w=1065`,
    scope: "200A upgrade, Federal Pacific replacement, 10 new circuits",
  },
  {
    id: "windermere-ev-chargers",
    title: "Windermere EV Charger Fleet",
    location: "Windermere, FL",
    type: "Residential",
    description:
      "Installed four Level 2 EV chargers across two adjacent luxury homes. Each charger received a dedicated 60A circuit with load management to prevent panel overload. Included Tesla Wall Connectors and universal J1772 units.",
    imageUrl: `${U}/photo-1639195046198-a73b6d2d9606?q=80&w=1470`,
    scope: "4 Level 2 chargers, dedicated 60A circuits, load management",
  },
  {
    id: "winter-park-surge-protection",
    title: "Winter Park Whole-Home Surge Protection",
    location: "Winter Park, FL",
    type: "Residential",
    description:
      "Installed panel-mounted Type 2 whole-home surge protection devices on a 200A service in Winter Park following a nearby lightning strike that damaged HVAC equipment. Protected all branch circuits, appliances, and electronics from future surges.",
    imageUrl: `${U}/photo-1585650719567-bc182ab616b7?q=80&w=1470`,
    scope: "Type 2 SPD, 200A panel, HVAC & appliance protection",
  },
  {
    id: "apopka-zinsco-panel-replacement",
    title: "Apopka Zinsco Panel Replacement",
    location: "Apopka, FL",
    type: "Residential",
    description:
      "Replaced a recalled Zinsco panel with a new 200A main panel and added a 60A sub-panel for a detached garage workshop. Upgraded all breakers to AFCI/GFCI dual-function units and installed a whole-home surge protector at the same time.",
    imageUrl: `${U}/photo-1661864359698-fcfe5fef9917?q=80&w=987`,
    scope: "Zinsco replacement, 200A + 60A sub-panel, AFCI/GFCI breakers",
  },
  {
    id: "lake-nona-ev-charger",
    title: "Lake Nona Level 2 EV Charger",
    location: "Lake Nona, FL",
    type: "Residential",
    description:
      "Ran a new 50A dedicated circuit from the main panel to the garage and installed a smart Wi-Fi Level 2 charger. Configured the app for off-peak charging schedules and coordinated the permit with Orange County.",
    imageUrl: `${U}/photo-1704475289650-6ab9fc4a0a5b?q=80&w=1470`,
    scope: "50A dedicated circuit, smart charger, off-peak scheduling",
  },
];
