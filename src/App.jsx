import { useMemo, useState } from "react";
import Course from "./components/Course.jsx";
import CourseDetail from "./components/CourseDetail.jsx";
import ChatView from "./components/chat/ChatView.jsx";
import ContactView from "./components/chat/ContactView.jsx";
import { contacts, initialMessages, threads } from "./data/chatData.js";

function App() {
  const courses = [
    { id: "WD101", title: "Web Development", lecturer: "Dr Smith", period: "2026" },
    { id: "DB202", title: "Databases", lecturer: "Dr Lee", period: "2026" },
    { id: "SE303", title: "Software Engineering", lecturer: "Dr Brown", period: "2026" },
    { id: "AI404", title: "Artificial Intelligence", lecturer: "Dr Green", period: "2026" },
    { id: "UX505", title: "User Experience Design", lecturer: "Dr White", period: "2026" }
  ];

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [selectedThreadId, setSelectedThreadId] = useState(threads[0].id);
  const [selectedContactId, setSelectedContactId] = useState(contacts[0].id);
  const [messages, setMessages] = useState(initialMessages);

  const selectedThread = threads.find((thread) => thread.id === selectedThreadId);
  const selectedContact = contacts.find((contact) => contact.id === selectedContactId);
  const activeMessages = messages.filter((message) => message.threadId === selectedThreadId);

  const unreadCount = useMemo(
    () => threads.reduce((total, thread) => total + thread.unread, 0),
    []
  );

  function handleSendMessage(text) {
    const trimmedText = text.trim();
    if (!trimmedText) return;

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: crypto.randomUUID(),
        threadId: selectedThreadId,
        author: "Me",
        text: trimmedText,
        time: "Now",
        own: true
      }
    ]);
  }

  return (
    <main className="app-shell">
      <section className="course-section" aria-labelledby="course-heading">
        <h1 id="course-heading">My Courses List with Info</h1>
        <ul className="course-list">
          {courses.map((course) => (
            <Course
              key={course.id}
              course={course}
              isSelected={course === selectedCourse}
              onSelect={() => setSelectedCourse(course)}
            />
          ))}
        </ul>
        <CourseDetail course={selectedCourse} />
      </section>

      <section className="chat-section" aria-labelledby="chat-heading">
        <div className="section-heading">
          <p>Task 7 Refactor</p>
          <h2 id="chat-heading">Chat App</h2>
        </div>
        <div className="chat-layout">
          <ChatView
            threads={threads}
            selectedThread={selectedThread}
            selectedThreadId={selectedThreadId}
            messages={activeMessages}
            unreadCount={unreadCount}
            onSelectThread={setSelectedThreadId}
            onSendMessage={handleSendMessage}
          />
          <ContactView
            contacts={contacts}
            selectedContact={selectedContact}
            selectedContactId={selectedContactId}
            onSelectContact={setSelectedContactId}
          />
        </div>
      </section>
    </main>
  );
}

export default App;
