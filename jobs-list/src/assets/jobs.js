// Dummy job listings data
export const jobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "Google",
    location: "Mountain View, CA",
    salary: "$120,000 - $150,000",
    type: "Full-time",
    description: "We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces for web applications.",
    requirements: ["JavaScript", "React", "CSS", "HTML"],
    posted: "2023-11-01",
    featured: true
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "Microsoft",
    location: "Seattle, WA",
    salary: "$130,000 - $160,000",
    type: "Full-time",
    description: "Join our backend team to build scalable server-side applications using Node.js and cloud technologies.",
    requirements: ["Node.js", "Python", "AWS", "MongoDB"],
    posted: "2023-11-05",
    featured: false
  },
  {
    id: 3,
    title: "DevOps Engineer",
    company: "Netflix",
    location: "Remote",
    salary: "$140,000 - $170,000",
    type: "Full-time",
    description: "Manage our infrastructure and deployment pipelines. Experience with Kubernetes and Docker required.",
    requirements: ["Kubernetes", "Docker", "Jenkins", "AWS"],
    posted: "2023-10-28",
    featured: true
  },
  {
    id: 4,
    title: "Product Manager",
    company: "Airbnb",
    location: "San Francisco, CA",
    salary: "$140,000 - $180,000",
    type: "Full-time",
    description: "Lead product development from concept to launch. Work closely with engineering and design teams.",
    requirements: ["Product Management", "Agile", "Data Analysis", "Leadership"],
    posted: "2023-11-03",
    featured: false
  },
  {
    id: 5,
    title: "UI/UX Designer",
    company: "Spotify",
    location: "New York, NY",
    salary: "$100,000 - $130,000",
    type: "Full-time",
    description: "Create beautiful and intuitive user experiences for our music streaming platform.",
    requirements: ["Figma", "Sketch", "User Research", "Prototyping"],
    posted: "2023-11-07",
    featured: false
  },
  {
    id: 6,
    title: "Data Scientist",
    company: "Tesla",
    location: "Austin, TX",
    salary: "$130,000 - $170,000",
    type: "Full-time",
    description: "Analyze vehicle data to improve autonomous driving algorithms and battery performance.",
    requirements: ["Python", "Machine Learning", "SQL", "Statistics"],
    posted: "2023-11-02",
    featured: true
  }
];

// Simulate API call
export function fetchJobs() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(jobs);
    }, 500); // Simulate network delay
  });
}
