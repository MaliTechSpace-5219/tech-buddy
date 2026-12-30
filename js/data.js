const TECH_NEWS = [
  {
    id: "news-1",
    title: "AI & Cloud Skills Lead 2027 South African Graduate Hiring Trends",
    category: "AI & Data",
    source: "TechCentral SA",
    date: "2 days ago",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
    summary:
      "Major banks and consulting firms in Johannesburg and Cape Town are expanding their 2027 graduate cohorts with a stronger focus on Python, SQL, cloud fundamentals, and applied AI."
  },
  {
    id: "news-2",
    title: "Open Banking APIs Create New Fintech Roles for Junior Developers",
    category: "Fintech",
    source: "ITWeb",
    date: "4 days ago",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80",
    summary:
      "With evolving open banking standards and instant payment systems gaining traction across South Africa, demand for backend developers who understand REST APIs and security is surging."
  },
  {
    id: "news-3",
    title: "How Eastern Cape Innovation Hubs Are Backing Student Founders",
    category: "Startups",
    source: "Disrupt Africa",
    date: "1 week ago",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    summary:
      "Regional tech hubs in East London and Gqeberha are hosting more weekend hackathons and winter schools to connect university talent with seed funding and industry mentors."
  },
  {
    id: "news-4",
    title: "Cybersecurity Talent Gap Prompts New Entry-Level Learnerships",
    category: "Cybersecurity",
    source: "MyBroadband",
    date: "1 week ago",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
    summary:
      "South African telecoms and enterprise providers have opened fresh NQF-aligned learnerships aimed at Information Systems and Computer Science graduates with foundational security certifications."
  }
];

const OPPORTUNITIES = [
  {
    id: "opp-1",
    type: "hackathon",
    categoryLabel: "Hackathon",
    title: "Eastern Cape Fintech & AI Hackathon 2027",
    org: "The Cortex Hub · East London",
    deadline: "24 Jan 2027",
    date: "06–08 Feb 2027",
    mode: "In-person",
    tag: "Fintech",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    summary:
      "A 48-hour build sprint focused on financial inclusion, smart payments, and student-friendly banking tools. Open to university students and recent graduates."
  },
  {
    id: "opp-2",
    type: "internship",
    categoryLabel: "Internship & Learnership",
    title: "Data Analytics Internship Programme 2027",
    org: "PwC South Africa · Midrand / Hybrid",
    deadline: "15 Feb 2027",
    date: "Starts Mar 2027",
    mode: "Hybrid",
    tag: "AI & Data",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    summary:
      "Work alongside analytics consultants using SQL, Python, and Power BI to solve real enterprise data challenges. Honours and final-year IS/CS students encouraged to apply."
  },
  {
    id: "opp-3",
    type: "bursary",
    categoryLabel: "STEM Bursary",
    title: "STEM & Information Systems Honours Bursary",
    org: "Standard Bank Tech · Nationwide",
    deadline: "31 Jan 2027",
    date: "2027 Academic Year",
    mode: "Funding",
    tag: "Software Dev",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
    summary:
      "Covers tuition, textbooks, and a monthly stipend for high-performing South African students pursuing BCom/BSc Honours in Information Systems, Computer Science, or Data Science."
  },
  {
    id: "opp-4",
    type: "seminar",
    categoryLabel: "Tech Seminar",
    title: "Building Production REST APIs with FastAPI & PostgreSQL",
    org: "SA Dev Community · Online",
    deadline: "10 Jan 2027",
    date: "14 Jan 2027 · 18:00 SAST",
    mode: "Online",
    tag: "Software Dev",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
    summary:
      "A hands-on live webinar walking through clean architecture, authentication, deployment on cloud platforms, and tips to stand out in technical interviews."
  },
  {
    id: "opp-5",
    type: "internship",
    categoryLabel: "Internship & Learnership",
    title: "Cybersecurity & Cloud Operations Learnership",
    org: "Vodacom Youth Academy · Midrand / Remote",
    deadline: "20 Feb 2027",
    date: "12-Month Programme",
    mode: "Hybrid",
    tag: "Cybersecurity",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80",
    summary:
      "Structured 12-month learnership combining cloud fundamentals, network defense, and real-world SOC rotations with a competitive monthly stipend."
  },
  {
    id: "opp-6",
    type: "hackathon",
    categoryLabel: "Hackathon",
    title: "Varsity Smart Campus Challenge",
    org: "AISSAC Student Chapter · Hybrid",
    deadline: "05 Feb 2027",
    date: "19–21 Feb 2027",
    mode: "Hybrid",
    tag: "Startups",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    summary:
      "Pitch and prototype mobile or web solutions that improve campus life, student transport, or academic resource sharing. Cash prizes and mentorship up for grabs."
  },
  {
    id: "opp-7",
    type: "seminar",
    categoryLabel: "Tech Seminar",
    title: "Breaking Into Tech: CV & GitHub Portfolio Review",
    org: "Tech Buddy Live · East London / Online",
    deadline: "18 Jan 2027",
    date: "22 Jan 2027 · 17:30 SAST",
    mode: "Online",
    tag: "Career",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80",
    summary:
      "Senior engineers and technical recruiters review real student GitHub repositories live and share what makes a junior developer portfolio stand out."
  },
  {
    id: "opp-8",
    type: "bursary",
    categoryLabel: "STEM Bursary",
    title: "National Women & Youth in Computing Bursary",
    org: "CSIR · Pretoria / Nationwide",
    deadline: "28 Feb 2027",
    date: "2027 Academic Year",
    mode: "Funding",
    tag: "AI & Data",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=80",
    summary:
      "Full-cost bursary supporting South African students specializing in artificial intelligence, cybersecurity, software engineering, and data analytics."
  }
];

const ALL_INTERESTS = [
  "AI & Data",
  "Software Dev",
  "Fintech",
  "Cybersecurity",
  "Startups",
  "Career"
];