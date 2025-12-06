// Comprehensive learning resources database

export const LEARNING_RESOURCE_DETAILS: Record<
  string,
  {
    title: string
    category: string
    description: string
    examples: string[]
    benefits: string[]
    idealFor: string
  }
> = {
  video: {
    title: "Video Based Learning",
    category: "Video Based",
    description:
      "Learn through high-quality video content including tutorials, lectures, and expert talks. Perfect for visual learners who prefer watching demonstrations.",
    examples: [
      "YouTube educational playlists",
      "Tutorial channels with step-by-step guidance",
      "Recorded university lectures",
      "Industry expert talks and keynotes",
      "Conference recordings and webinars",
      "Masterclasses from industry leaders",
    ],
    benefits: [
      "Visual demonstrations and real-time examples",
      "Easy to pause, rewind, and re-watch",
      "Often free or low-cost",
      "Great for learning complex processes",
      "Available on your schedule",
    ],
    idealFor: "Visual learners who prefer watching and learn best through demonstrations",
  },
  courses: {
    title: "Course Based Learning",
    category: "Course Based",
    description:
      "Structured learning programs from beginner to advanced levels. Includes MOOCs, bootcamps, and university courses with certificates upon completion.",
    examples: [
      "Coursera, Udemy, and edX courses",
      "Intensive bootcamps (coding, design, etc.)",
      "University open courses",
      "Professional certification programs",
      "Cohort-based learning programs",
      "Nanodegree programs",
    ],
    benefits: [
      "Structured curriculum from experts",
      "Recognized certificates and credentials",
      "Interactive assignments and projects",
      "Community of learners and mentors",
      "Comprehensive learning paths",
    ],
    idealFor: "Learners who benefit from structure, want credentials, or need guidance through complex topics",
  },
  reading: {
    title: "Reading Based Learning",
    category: "Reading Based",
    description:
      "In-depth knowledge through books, articles, documentation, and research papers. Best for comprehensive understanding and reference materials.",
    examples: [
      "Technical books and textbooks",
      "E-books and audiobooks",
      "Official documentation",
      "Research papers and whitepapers",
      "Blog posts and articles",
      "Case studies and industry reports",
      "Cheat sheets and reference guides",
    ],
    benefits: [
      "Comprehensive and in-depth information",
      "Can be read at your own pace",
      "Great reference materials",
      "Often written by experts",
      "Multiple formats available",
    ],
    idealFor: "Readers who prefer deep dives, need reference materials, or want to understand theory",
  },
  interactive: {
    title: "Interactive Learning",
    category: "Interactive Learning",
    description:
      "Hands-on learning through interactive platforms, coding challenges, and virtual labs. Engage with content directly while learning.",
    examples: [
      "LeetCode, HackerRank coding challenges",
      "Interactive tutorials and playgrounds",
      "Virtual labs and sandbox environments",
      "Simulators for science and engineering",
      "Interactive books with embedded code",
      "Project-based portals",
    ],
    benefits: [
      "Learn by doing immediately",
      "Instant feedback on your work",
      "Practice real-world scenarios",
      "Build confidence through practice",
      "Fun and engaging learning experience",
    ],
    idealFor: "Hands-on learners who prefer doing over watching, need immediate feedback",
  },
  practice: {
    title: "Practice Based Learning",
    category: "Practice Based",
    description:
      "Master topics through practice tests, problem-solving, and competitions. Essential for exam preparation and skill refinement.",
    examples: [
      "Mock exams and practice tests",
      "Interview question banks",
      "Competitive programming competitions",
      "Hackathons and coding challenges",
      "Peer review sessions",
      "Problem-solving platforms",
    ],
    benefits: [
      "Identify knowledge gaps",
      "Build exam confidence",
      "Improve speed and accuracy",
      "Competitive learning environment",
      "Track your progress",
    ],
    idealFor: "Those preparing for exams, interviews, or wanting to compete and track progress",
  },
  community: {
    title: "Community & Mentorship",
    category: "Community and Mentorship",
    description:
      "Learn from peers and mentors through discussions, forums, and mentorship programs. Great for getting unstuck and guidance.",
    examples: [
      "Reddit communities and forums",
      "Discord and Slack groups",
      "Stack Overflow for Q&A",
      "Peer study circles",
      "Formal mentorship programs",
      "AMA (Ask Me Anything) sessions",
    ],
    benefits: [
      "Get quick answers to questions",
      "Learn from others' experiences",
      "Build a supportive network",
      "Guidance from experienced mentors",
      "Community support and motivation",
    ],
    idealFor: "Learners who benefit from community support, need mentorship, or get stuck often",
  },
  "hands-on": {
    title: "Hands On Learning",
    category: "Hands On",
    description:
      "Real-world experience through internships, open source, and personal projects. The best way to gain practical skills.",
    examples: [
      "Internship programs",
      "Apprenticeships",
      "Open source contributions",
      "Personal projects and portfolios",
      "Freelance work",
      "Startup projects",
      "Volunteer positions",
    ],
    benefits: [
      "Practical, real-world experience",
      "Build a portfolio of work",
      "Network with professionals",
      "Resume building",
      "Earn while learning",
    ],
    idealFor: "Serious learners who want to build portfolios, need practical experience, and career advancement",
  },
  audio: {
    title: "Audio Based Learning",
    category: "Audio Based",
    description:
      "Learn while on the go through podcasts and audiobooks. Perfect for commutes, exercise, or when you can't watch or read.",
    examples: [
      "Podcasts on various topics",
      "Audiobooks of technical books",
      "Lecture recordings",
      "Audio summaries of content",
      "Interviews and expert talks",
    ],
    benefits: [
      "Learn while doing other activities",
      "Great for commutes and travel",
      "Easy to fit into busy schedules",
      "Passive learning option",
      "Growing selection of quality content",
    ],
    idealFor: "Busy learners on the go, multitaskers, and those who prefer listening",
  },
  visual: {
    title: "Visual Learning",
    category: "Visual Learning",
    description:
      "Learn through visual representations including infographics, diagrams, and animations. Perfect for understanding complex relationships.",
    examples: [
      "Infographics and visual guides",
      "Diagrams and flowcharts",
      "Concept maps",
      "Animated explanations",
      "Visual slide decks",
      "Mind maps",
    ],
    benefits: [
      "Understand complex concepts quickly",
      "Great for visual learners",
      "Information is easy to remember",
      "Easy to share and reference",
      "Beautiful presentations",
    ],
    idealFor: "Visual learners, those who need quick overviews, or prefer aesthetically designed content",
  },
  tools: {
    title: "Tools & Technology",
    category: "Tools and Technology",
    description:
      "Master tools, frameworks, and technologies through official docs, starter kits, and code repositories. Essential for technical skills.",
    examples: [
      "Official framework documentation",
      "GitHub repositories and code samples",
      "API documentation",
      "Starter kits and templates",
      "Tool-specific tutorials",
      "Dataset and library resources",
    ],
    benefits: [
      "Learn actual tools you'll use",
      "Official, authoritative information",
      "Ready-to-use code samples",
      "Stay updated with latest versions",
      "Real-world templates and patterns",
    ],
    idealFor: "Technical learners, developers, and those learning specific frameworks or tools",
  },
}
