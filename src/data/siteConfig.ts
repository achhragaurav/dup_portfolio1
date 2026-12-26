export const siteConfig = {
  name: "Alex Vale",
  availability: { open: true, label: "Available for work" },
  email: "hello@alexvale.design",
  projectCount: 38,
  socials: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/alexvale-design/" },
    { name: "Instagram", url: "https://www.instagram.com/alexvale.design/" },
    { name: "Dribbble", url: "https://dribbble.com/alexvaledesign" },
  ],
};

export const navigation = [
  { id: "services", name: "Services" },
  { id: "platforms", name: "Platforms" },
  { id: "process", name: "Process" },
  { id: "faq", name: "FAQ" },
] as const;
