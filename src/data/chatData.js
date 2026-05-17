export const threads = [
  {
    id: "design",
    title: "Design Review",
    preview: "Can we check the new layout before lunch?",
    unread: 2
  },
  {
    id: "lab",
    title: "Lab Group",
    preview: "I pushed the latest React components.",
    unread: 0
  },
  {
    id: "support",
    title: "Student Support",
    preview: "The Vite build command is working now.",
    unread: 1
  }
];

export const initialMessages = [
  {
    id: "m1",
    threadId: "design",
    author: "Mia",
    text: "Can we check the new layout before lunch?",
    time: "09:12",
    own: false
  },
  {
    id: "m2",
    threadId: "design",
    author: "Me",
    text: "Yes, I will review the component spacing first.",
    time: "09:14",
    own: true
  },
  {
    id: "m3",
    threadId: "lab",
    author: "Ari",
    text: "I pushed the latest React components.",
    time: "10:05",
    own: false
  },
  {
    id: "m4",
    threadId: "support",
    author: "Noah",
    text: "The Vite build command is working now.",
    time: "11:22",
    own: false
  }
];

export const contacts = [
  {
    id: "mia",
    name: "Mia Chen",
    role: "UI Designer",
    email: "mia.chen@example.com",
    status: "Online"
  },
  {
    id: "ari",
    name: "Ari Patel",
    role: "Frontend Developer",
    email: "ari.patel@example.com",
    status: "Away"
  },
  {
    id: "noah",
    name: "Noah Smith",
    role: "Course Coordinator",
    email: "noah.smith@example.com",
    status: "Online"
  }
];
