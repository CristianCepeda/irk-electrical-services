export const BUSINESS = {
  name: "IRK Electrical Services",
  tagline: "Powering Homes & Businesses Across Central Florida",
  description:
    "Orlando's trusted licensed electrician for residential and commercial electrical services. From panel upgrades to EV charger installations, IRK Electrical Services delivers safe, reliable electrical work across the Greater Orlando Area — backed by a 5-year workmanship warranty.",
  founded: 2005,
  yearsInBusiness: 21,
  license: "FL Electrical Lic. #EC13005123",
  address: {
    street: "1363 Glenwick Rd",
    city: "Windermere",
    state: "FL",
    zip: "34786",
    full: "1363 Glenwick Rd, Windermere, FL 34786",
  },
  phone: "(321) 475-8181",
  email: "info@irkelectricalservices.com",
  serviceArea: "Greater Orlando Area — Orange, Seminole & Osceola Counties",
  hours: [
    { day: "Monday – Friday", open: "7:00 AM", close: "7:00 PM", closed: false },
    { day: "Saturday", open: "7:00 AM", close: "7:00 PM", closed: false },
    { day: "Sunday", open: "7:00 AM", close: "7:00 PM", closed: false },
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    yelp: "https://yelp.com",
  },
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3508.123456789!2d-81.5279!3d28.4947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e77b3c5c5c5c5c%3A0x0!2sWindermere%2C%20FL%2034786!5e0!3m2!1sen!2sus!4v1679000000000!5m2!1sen!2sus",
  siteUrl: "https://demo-electrician.maxmarketingfirm.com",
  badges: [
    { label: "Licensed & Insured", icon: "shield" },
    { label: "20+ Years Experience", icon: "clock" },
    { label: "Upfront Pricing", icon: "tag" },
    { label: "5-Year Warranty", icon: "award" },
  ],
} as const;

export type Hour = (typeof BUSINESS.hours)[number];
