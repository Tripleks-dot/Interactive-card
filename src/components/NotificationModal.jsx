function NotificationModal({ onClose }) {
  return (
    <div className="modal">
      <h2>Announcements</h2>

      <p>Welcome to Keziah's week two React assignment.</p>
      <p>Learning React with RCR Research Bootcamp.</p>

      <button onClick={onClose}>
        Close
      </button>
    </div>
  );
}

export default NotificationModal;