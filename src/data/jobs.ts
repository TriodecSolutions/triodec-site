export type Job = {
  title: string;
  team: string;
  location: string;
  type: string;
  description: string;
  /** ISO date the role opened. Job markup is omitted until this is a real date. */
  posted?: string;
};

export const jobs: Job[] = [
  {
    title: "Senior Cloud Engineer",
    team: "Cloud Services",
    location: "Remote. US/EU",
    type: "Full-time",
    description: "Cloud work for clients under regulation. AWS, Azure, and GCP.",
  },
  {
    title: "Security Operations Lead",
    team: "Cyber Security",
    location: "New York, NY",
    type: "Full-time",
    description: "Run the 24/7 SOC, coach the analysts, and work on detections for MDR and EDR.",
  },
  {
    title: "Senior Frontend Engineer",
    team: "Web Development",
    location: "Remote. Global",
    type: "Full-time",
    description: "React apps, on the design system we already have, with the edge setup in front of them.",
  },
  {
    title: "Mobile Engineer (iOS/Android)",
    team: "Mobile Development",
    location: "Remote. US/EU",
    type: "Full-time",
    description: "Apps in React Native and Swift, for healthcare and transit clients.",
  },
  {
    title: "IT Support Engineer",
    team: "Managed Services",
    location: "New York, NY",
    type: "Full-time",
    description: "You take the tickets and calls for our managed clients.",
  },
];
