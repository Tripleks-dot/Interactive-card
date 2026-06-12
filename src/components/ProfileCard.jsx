import { useState } from "react";

function ProfileCard({ name, role, bio, avatarUrl }) {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentBio, setCurrentBio] = useState(bio);

  return (
    <div className="profile-card">
      <img src={avatarUrl} alt={name} className="profile-image" />

      <h2>{name}</h2>

      <h4>{role}</h4>

      {isEditing ? (
        <textarea
          value={currentBio}
          onChange={(e) => setCurrentBio(e.target.value)}
        />
      ) : (
        <p>{currentBio}</p>
      )}

      <button
        onClick={() => setIsFollowing(!isFollowing)}
        className={isFollowing ? "following-btn" : "follow-btn"}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>

      {isEditing ? (
        <button onClick={() => setIsEditing(false)}>
          Save
        </button>
      ) : (
        <button onClick={() => setIsEditing(true)}>
          Edit Bio
        </button>
      )}
    </div>
  );
}

export default ProfileCard;