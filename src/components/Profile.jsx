import React, { useState } from "react";
import "./Profile.css";

const ProfileWindow = ({ user, onLogout }) => {
  const [status, setStatus] = useState("Online");
  const [showMenu, setShowMenu] = useState(false);

  const statusColors = {
    Online: "#4CAF50",
    Busy: "#E53935",
    Away: "#FFC107",
    Offline: "#9E9E9E",
  };

  return (
    <div className="profile-container">
      <div className="profile-header" onClick={() => setShowMenu(!showMenu)}>
        <img
          src={user?.avatar || "https://cdn-icons-png.flaticon.com/512/149/149071.png"}
          alt="Avatar"
          className="profile-avatar"
        />
        <div className="profile-info">
          <h3 className="profile-name">{user?.name || "Guest User"}</h3>
          <div className="profile-status">
            <span
              className="status-dot"
              style={{ backgroundColor: statusColors[status] }}
            ></span>
            <span>{status}</span>
          </div>
        </div>
      </div>

      {showMenu && (
        <div className="profile-menu">
          <div className="menu-section">
            <h4>Status</h4>
            {Object.keys(statusColors).map((s) => (
              <div
                key={s}
                className={`menu-item ${status === s ? "active" : ""}`}
                onClick={() => setStatus(s)}
              >
                <span
                  className="status-dot"
                  style={{ backgroundColor: statusColors[s] }}
                ></span>
                {s}
              </div>
            ))}
          </div>

          <div className="menu-section">
            <h4>Account</h4>
            <div className="menu-item">Profile</div>
            <div className="menu-item logout" onClick={onLogout}>
              Logout
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileWindow;
