// Mock Data for StayPeers (NSUT Community Platform)

export const MOCK_CURRENT_USER = {
  id: "u_current",
  name: "Kaushal Sharma",
  email: "kaushals.co22@nsut.ac.in",
  avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
  coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
  branch: "Computer Engineering (COE)",
  batch: "2026",
  role: "Student",
  bio: "Pre-final year COE student at NSUT | Full Stack Web Developer | Aspiring Software Engineer | Passionate about building products that solve real-world problems.",
  skills: ["React.js", "Node.js", "Express.js", "MongoDB", "Data Structures & Algorithms", "System Design"],
  interests: ["Hackathons", "Open Source", "Product Management", "AI/ML"],
  mentorshipAvailability: false,
  stats: {
    posts: 12,
    peers: 148,
    mentorshipSessions: 4
  }
};

export const MOCK_USERS = [
  {
    id: "u_1",
    name: "Aarav Mehta",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&q=80&w=800",
    branch: "Information Technology (IT)",
    batch: "2024",
    role: "Alumni",
    company: "Google",
    designation: "Software Engineer III",
    bio: "NSUT '24 IT Alumni. Currently working at Google. Happy to help juniors with placement prep, resume reviews, and DSA roadmap guidance.",
    skills: ["C++", "DSA", "System Design", "Cloud Computing"],
    interests: ["Tech Mentorship", "Career Coaching", "Machine Learning"],
    mentorshipAvailability: true,
    stats: { posts: 24, peers: 520, mentorshipSessions: 42 }
  },
  {
    id: "u_2",
    name: "Riya Sen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    branch: "Computer Engineering (COE)",
    batch: "2025",
    role: "Student",
    company: "Microsoft",
    designation: "SWE Intern",
    bio: "Final year COE student. Incoming SWE at Microsoft. Passionate about Web Dev and UI/UX design. Founder of CodePeers Club.",
    skills: ["Javascript", "React", "CSS Grid", "UI Design", "Figma"],
    interests: ["Web Technologies", "Hackathons", "Design Systems"],
    mentorshipAvailability: true,
    stats: { posts: 18, peers: 320, mentorshipSessions: 19 }
  },
  {
    id: "u_3",
    name: "Devanshu Verma",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    branch: "Electronics & Communication (ECE)",
    batch: "2023",
    role: "Alumni",
    company: "Qualcomm",
    designation: "Hardware Engineer",
    bio: "ECE '23 Alumni. Working at Qualcomm on embedded systems. Ask me anything about core electronics prep, gate, and VLSI designs.",
    skills: ["Verilog", "Embedded C", "Microcontrollers", "VLSI"],
    interests: ["Core Electronics", "Robotics", "IoT"],
    mentorshipAvailability: true,
    stats: { posts: 9, peers: 280, mentorshipSessions: 15 }
  },
  {
    id: "u_4",
    name: "Ishita Gupta",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
    branch: "Mathematics and Computing (MAC)",
    batch: "2026",
    role: "Student",
    bio: "Pre-final year MAC student. Love mathematics, coding, and optimization algorithms. Active member of Ashwamedh Theatre Society.",
    skills: ["Python", "Machine Learning", "Probability", "Algorithms"],
    interests: ["Data Science", "Quantitative Finance", "Theatre"],
    mentorshipAvailability: false,
    stats: { posts: 5, peers: 110, mentorshipSessions: 0 }
  }
];

export const MOCK_POSTS = [
  {
    id: "p_1",
    author: MOCK_USERS[0], // Aarav Mehta
    content: "Hey juniors! With placement season starting soon at NSUT, I know many of you are feeling stressed about DSA and resume reviews. I am hosting a free, interactive mock interview and resume review session this Saturday. Drop your questions here or request a 1-to-1 slot via my mentorship tab!",
    category: "Placement",
    timestamp: "2 hours ago",
    likes: 42,
    hasLiked: false,
    comments: [
      {
        id: "c_1",
        authorName: "Kaushal Sharma",
        authorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200",
        content: "This is awesome, Aarav bhaiya! I've sent a slot request for ECE/COE core resumes.",
        timestamp: "1 hour ago"
      },
      {
        id: "c_2",
        authorName: "Ishita Gupta",
        authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
        content: "Would love a review session specifically for MAC data-science roles too!",
        timestamp: "45 mins ago"
      }
    ],
    saves: 15,
    hasSaved: false
  },
  {
    id: "p_2",
    author: MOCK_USERS[1], // Riya Sen
    content: "Thrilled to share that I have completed my summer internship at Microsoft! It was an incredible 10 weeks of learning, shipping production code, and interacting with talented developers. Big shoutout to the StayPeers community for the resume guidance last year! If anyone wants tips on cracking the off-campus Microsoft test, feel free to reach out.",
    category: "Guidance",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
    timestamp: "1 day ago",
    likes: 128,
    hasLiked: true,
    comments: [
      {
        id: "c_3",
        authorName: "Aarav Mehta",
        authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
        content: "Congratulations Riya! Super proud of you.",
        timestamp: "20 hours ago"
      }
    ],
    saves: 30,
    hasSaved: true
  },
  {
    id: "p_3",
    author: MOCK_USERS[2], // Devanshu Verma
    content: "Anyone interested in contributing to Core Electronics projects? We are starting a research group in NSUT on IoT-based smart agricultural nodes. Looking for 2nd and 3rd year students (preferably ECE/ICE/EE) who have basic knowledge of microcontrollers and hardware scripting. Leave a comment if you are interested.",
    category: "Academics",
    timestamp: "3 days ago",
    likes: 24,
    hasLiked: false,
    comments: [],
    saves: 4,
    hasSaved: false
  }
];

export const MOCK_MENTORS = [
  {
    id: "m_1",
    user: MOCK_USERS[0],
    domain: "Software Development (DSA / System Design)",
    rating: 4.9,
    reviewsCount: 28,
    availability: "Saturdays, 4 PM - 7 PM",
    topics: ["LeetCode prep", "Resume optimization", "Google Interview Process"]
  },
  {
    id: "m_2",
    user: MOCK_USERS[1],
    domain: "Web Dev & UI/UX Design",
    rating: 4.8,
    reviewsCount: 14,
    availability: "Weekdays, after 7 PM",
    topics: ["Frontend Engineering", "Vite/React architecture", "Microsoft Intern Test"]
  },
  {
    id: "m_3",
    user: MOCK_USERS[2],
    domain: "Core Electronics & Embedded Systems",
    rating: 4.95,
    reviewsCount: 12,
    availability: "Sundays, 10 AM - 1 PM",
    topics: ["VLSI roadmap", "Qualcomm hardware prep", "GATE planning"]
  }
];

export const MOCK_MENTORSHIP_REQUESTS = [
  {
    id: "req_1",
    mentor: MOCK_MENTORS[0], // Aarav Mehta
    topic: "Resume Review & Placement Mock Interview",
    message: "Hi Aarav bhaiya, I have my placement tests coming up in a month. Would love to get my resume reviewed by you and practice a quick DSA coding mock.",
    status: "Pending",
    date: "July 06, 2026"
  },
  {
    id: "req_2",
    mentor: MOCK_MENTORS[1], // Riya Sen
    topic: "React Architecture & Performance Optimization",
    message: "Hi Riya, I am building a large student portal and wanted to discuss code-splitting and state management strategies in React.",
    status: "Accepted",
    date: "June 28, 2026"
  },
  {
    id: "req_3",
    mentor: MOCK_MENTORS[2], // Devanshu Verma
    topic: "Core Hardware Guidance",
    message: "Wanted some advice on core VLSI prep and core company placement roadmaps.",
    status: "Completed",
    date: "May 15, 2026"
  }
];

export const MOCK_NOTICES = [
  {
    id: "n_1",
    title: "Mid-Term Examination Datesheet Odd Sem 2026",
    category: "Exam",
    content: "The academic section has released the official datesheet for the upcoming Mid-Term examinations starting from August 10, 2026. All students are advised to check the seating plan and slot timings on the official portal. Practical examinations will be scheduled by respective branch departments.",
    date: "July 05, 2026",
    postedBy: "Academic Cell NSUT",
    priority: "High",
    isPinned: true
  },
  {
    id: "n_2",
    title: "Placement Drive: Microsoft India",
    category: "Placement",
    content: "Registration is open for the upcoming Microsoft placement drive for the 2027 graduating batch. Role: Software Engineering Intern / Full-Time Developer. CGPA Cutoff: 8.0. Eligible Branches: COE, IT, MAC, ECE. Last date to register on the placement portal: July 12, 2026, 11:59 PM.",
    date: "July 04, 2026",
    postedBy: "Training & Placement Cell",
    priority: "High",
    isPinned: true
  },
  {
    id: "n_3",
    title: "Ashwamedh Society Auditions 2026",
    category: "Society",
    content: "Get ready to hit the stage! Ashwamedh, the dramatics society of NSUT, is hosting open auditions for the fresh batch of actors, writers, and directors. Venue: Student Activity Center (SAC) lawn. Date: July 15-17. All branches are welcome. No prior experience required!",
    date: "July 02, 2026",
    postedBy: "Ashwamedh Society",
    priority: "Medium",
    isPinned: false
  },
  {
    id: "n_4",
    title: "Annual Sports Meet 'Moksha' Organizing Committee",
    category: "Events",
    content: "Registrations are invited for student volunteers for the sports committee and coordinators of 'Moksha' sports division. Apply online before July 10, 2026.",
    date: "June 30, 2026",
    postedBy: "Sports Council",
    priority: "Low",
    isPinned: false
  }
];

export const MOCK_LOST_FOUND = [
  {
    id: "lf_1",
    title: "Blue Dell Laptop Charger",
    type: "Lost",
    category: "Electronics",
    location: "SAC Study Hall, Ground Floor",
    date: "July 05, 2026",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=400",
    description: "Lost my standard Dell 65W charger. It has a blue indicator ring around the jack tip. Was working on the laptop in the SAC study hall from 2 PM to 5 PM. Please return if found.",
    status: "Lost",
    postedBy: "Kaushal Sharma"
  },
  {
    id: "lf_2",
    title: "Smart Key fob (Hyundai)",
    type: "Found",
    category: "Keys",
    location: "Admin Block Parking Lot",
    date: "July 04, 2026",
    image: "https://images.unsplash.com/photo-1617469165786-8007eda3caa7?auto=format&fit=crop&q=80&w=400",
    description: "Found a Hyundai car key fob lying near the grass in the Admin parking space. I have deposited it with the guard at the Admin main gate. Claim it with proper ID proof.",
    status: "Found",
    postedBy: "Aarav Mehta"
  },
  {
    id: "lf_3",
    title: "Noise Fit Smartwatch (Black)",
    type: "Lost",
    category: "Watch",
    location: "Moksha Main Grounds",
    date: "June 25, 2026",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400",
    description: "Lost my black smartwatch during evening running practice. The straps are slightly scuffed at the buckle.",
    status: "Claimed",
    postedBy: "Riya Sen"
  }
];

export const MOCK_OPPORTUNITIES = [
  {
    id: "o_1",
    title: "Software Engineering Intern (Summer 2027)",
    organization: "Adobe",
    type: "Internship",
    domain: "Software Dev",
    deadline: "July 20, 2026",
    postedBy: "Aarav Mehta (Alumni, Google)",
    referralAvailable: true,
    description: "Adobe is hiring undergraduate students for its core software division. Alumni referral is available for students with strong coding fundamentals and projects in React/C++.",
    requirements: "Strong DSA, React or Java, NSUT 2027 Batch (COE/IT/ECE/MAC)."
  },
  {
    id: "o_2",
    title: "DevFest Delhi Hackathon 2026",
    organization: "GDSC Delhi NCR",
    type: "Hackathon",
    domain: "Web Dev & AI",
    deadline: "August 01, 2026",
    postedBy: "Riya Sen (Student, Microsoft)",
    referralAvailable: false,
    description: "GDSC is organizing DevFest Hackathon at NSUT Campus. Win prize pools of up to 2 Lakh INR and network with industry experts. Teams of 2 to 4 members are eligible.",
    requirements: "Basic coding skills. Open to all branches and semesters."
  },
  {
    id: "o_3",
    title: "Product Analyst Full-time Referral",
    organization: "Razorpay",
    type: "Referral",
    domain: "Product Management",
    deadline: "July 15, 2026",
    postedBy: "Divya Kapoor (Alumni, Razorpay)",
    referralAvailable: true,
    description: "Looking to refer students for full-time Product Analyst roles. If you love metrics, building products, and can design good SQL queries, send me your CV.",
    requirements: "NSUT final year / recent graduate. Good communication and analytical skills."
  }
];

export const MOCK_CONVERSATIONS = [
  {
    id: "chat_1",
    user: MOCK_USERS[0], // Aarav Mehta
    lastMessage: "Sure! Let's connect on Saturday afternoon.",
    timestamp: "3:40 PM",
    online: true,
    unread: 2,
    messages: [
      { sender: "me", text: "Hey Aarav bhaiya, are you free for a quick resume review this weekend?", time: "3:30 PM" },
      { sender: "them", text: "Hi Kaushal! Absolutely. I am holding slot-based calls on Saturday.", time: "3:35 PM" },
      { sender: "me", text: "Awesome! I requested a slot on your profile. Saturday 4:30 PM works?", time: "3:38 PM" },
      { sender: "them", text: "Sure! Let's connect on Saturday afternoon.", time: "3:40 PM" }
    ]
  },
  {
    id: "chat_2",
    user: MOCK_USERS[1], // Riya Sen
    lastMessage: "Thanks! Will look into it.",
    timestamp: "Yesterday",
    online: false,
    unread: 0,
    messages: [
      { sender: "them", text: "Did you check the Microsoft test details?", time: "2:00 PM" },
      { sender: "me", text: "Yes, I saw it. The requirements look matching. Preparing coding sheets now.", time: "2:10 PM" },
      { sender: "them", text: "Thanks! Will look into it.", time: "2:15 PM" }
    ]
  }
];

export const MOCK_NOTIFICATIONS = [
  {
    id: "nt_1",
    type: "Like",
    user: MOCK_USERS[1], // Riya Sen
    text: "liked your post in Placement Feed",
    time: "5 mins ago",
    unread: true
  },
  {
    id: "nt_2",
    type: "Mentorship",
    user: MOCK_USERS[0], // Aarav Mehta
    text: "accepted your mentorship request for July 11th",
    time: "2 hours ago",
    unread: true
  },
  {
    id: "nt_3",
    type: "Comment",
    user: MOCK_USERS[2], // Devanshu Verma
    text: "commented on your project proposal in Academics",
    time: "Yesterday",
    unread: false
  },
  {
    id: "nt_4",
    type: "LostFound",
    user: MOCK_USERS[0], // Aarav Mehta
    text: "claimed the Hyundai Smart Key fob you found",
    time: "2 days ago",
    unread: false
  }
];
