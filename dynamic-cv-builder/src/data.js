export const emptyCVData = {
  personalInfo: {
    fullName: "",
    professionalTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    summary: "",
  },
  experience: [],
  education: [],
  skills: [],
  customSections: [],
};

export const sampleCVData = {
  personalInfo: {
    fullName: "Alex Johnson",
    professionalTitle: "Senior Frontend Architect",
    email: "alex.johnson@example.com",
    phone: "(555) 123-4567",
    location: "San Francisco, CA",
    website: "https://alexjohnson.dev",
    summary:
      "A highly technical and product-driven Senior Frontend Architect with over 8 years of experience building scalable web applications. Master of React, Tailwind CSS, and state management. Proven track record of improving team velocity, reducing technical debt, and delivering pixel-perfect interfaces that drive user engagement.",
  },
  experience: [
    {
      id: "exp-1",
      company: "Tech Solutions Inc.",
      role: "Lead UI Engineer",
      startDate: "2021-03",
      endDate: "",
      current: true,
      description:
        "• Architected the migration of a legacy monolithic frontend to a modular React and Vite setup, improving build times by 40%.\n• Mentored a team of 6 engineers on accessible design patterns and strict JavaScript typing.\n• Spearheaded the adoption of Tailwind CSS, reducing CSS bundle size by 65%.",
    },
    {
      id: "exp-2",
      company: "Innovate Web Agency",
      role: "Frontend Developer",
      startDate: "2018-06",
      endDate: "2021-02",
      current: false,
      description:
        "• Developed responsive, pixel-perfect marketing sites and web apps for high-profile clients.\n• Integrated headless CMS pipelines reducing content deployment times by hours.\n• Improved Core Web Vitals across 15+ client sites, driving an average 20% increase in SEO traffic.",
    },
  ],
  education: [
    {
      id: "edu-1",
      institution: "State University",
      degree: "B.S. in Computer Science",
      gradYear: "2018",
    },
  ],
  skills: [
    { id: "sk-1", text: "React.js" },
    { id: "sk-2", text: "JavaScript" },
    { id: "sk-3", text: "Tailwind CSS" },
    { id: "sk-4", text: "State Management" },
    { id: "sk-5", text: "Vite & Webpack" },
    { id: "sk-6", text: "System Architecture" },
  ],
  customSections: [
    {
      id: "cs-1",
      sectionTitle: "Open Source Contributions",
      items: [
        { id: "csi-1", text: "Core contributor to generic-UI-library with over 50 PRs merged." },
        { id: "csi-2", text: "Maintainer of testing-utilities package used by 5k+ developers." },
      ],
    },
  ],
};
