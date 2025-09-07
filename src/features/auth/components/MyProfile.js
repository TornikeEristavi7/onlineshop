// src/features/auth/components/MyProfile.js
import React, { useState } from "react";
import { updateProfile, updatePassword } from "firebase/auth";
import { auth } from "../services/authService";
import { useNavigate } from "react-router-dom";
import "./MyProfile.css";

function MyProfile({ user, onLogout }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      if (form.name && form.name !== user.displayName) {
        await updateProfile(auth.currentUser, { displayName: form.name });
      }
      if (form.password) {
        await updatePassword(auth.currentUser, form.password);
      }
      setForm({ ...form, password: "" });
      setMessage("Profile updated successfully!");
    } catch (err) {
      setMessage(err.message);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h2>👤 My Profile</h2>
        {message && <p className="success-msg">{message}</p>}
        <form className="profile-form" onSubmit={onSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={onChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            readOnly
          />
          <input
            type="password"
            name="password"
            placeholder="New Password"
            value={form.password}
            onChange={onChange}
          />
          <button type="submit">Update Profile</button>
        </form>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default MyProfile;
