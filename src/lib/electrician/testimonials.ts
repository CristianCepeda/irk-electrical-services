export interface Testimonial {
  id: string;
  name: string;
  neighborhood: string;
  rating: number;
  text: string;
  service: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Patricia & Wayne H.",
    neighborhood: "Dr. Phillips, Orlando",
    rating: 5,
    text: "IRK Electrical Services upgraded our ancient panel and rewired half our home. Robert and his crew were incredibly professional — they kept our house clean, explained every step, and finished on time. We feel so much safer now. Worth every penny.",
    service: "Panel Upgrade & Rewire",
  },
  {
    id: "2",
    name: "Carlos M.",
    neighborhood: "Celebration, FL",
    rating: 5,
    text: "Had them wire our new construction home. Derek was fantastic — showed up every day, coordinated perfectly with our builder, and passed inspection on the first try. I'd hire IRK Electrical Services again without hesitation.",
    service: "New Construction Wiring",
  },
  {
    id: "3",
    name: "Laura T.",
    neighborhood: "Windermere, FL",
    rating: 5,
    text: "We needed two Level 2 EV chargers installed before our Teslas arrived. Sarah handled the scheduling and Robert's team got them both in on the same day. The load management setup they recommended saved us from needing a panel upgrade.",
    service: "EV Charger Installation",
  },
  {
    id: "4",
    name: "Brendan & Stacy O.",
    neighborhood: "Lake Nona, FL",
    rating: 5,
    text: "Bought an older home and had IRK do a full electrical inspection before closing. Their report was thorough and they were upfront about what needed fixing now versus later. They then did the remediation work at a fair price. Great team.",
    service: "Safety Inspection",
  },
];
