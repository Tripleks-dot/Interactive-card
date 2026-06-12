import { useState } from "react";
import "./App.css";
import ProfileCard from "./components/ProfileCard";
import NotificationModal from "./components/NotificationModal";
import myPhoto from "./picture/Headshot.jpeg"

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app">
      <h1>Interactive Profile Card</h1>

      <ProfileCard
        name="Keziah Wanjiru"
        role="Frontend Developer"
        bio="Passionate about web development and UI."
        avatarUrl={myPhoto}
      />

      <button
      className="announcements" onClick={() => setIsOpen(true)}>
        View Announcements
      </button>

      {isOpen && (
        <NotificationModal
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}

export default App;