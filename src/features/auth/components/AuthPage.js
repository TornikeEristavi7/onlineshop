// src/features/auth/components/AuthPage.js
import React, { useState } from "react";
import { auth } from "../services/authService";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "firebase/auth";
import { useAuth } from "../hooks/useAuth";
import "./AuthPage.css";

function AuthPage({ onLogin }) {
  const { blockTemporaryAuth, unblockTemporaryAuth } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    nickname: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isRegister) {
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match!");
        return;
      }
      if (!form.nickname) {
        setError("Nickname is required!");
        return;
      }

      try {
        // Block auth updates during registration to prevent flash
        blockTemporaryAuth();

        // Create account
        await createUserWithEmailAndPassword(auth, form.email, form.password);

        // Set display name
        const user = auth.currentUser;
        if (user) await updateProfile(user, { displayName: form.nickname });

        // Immediately sign out
        await signOut(auth);

        // Unblock auth updates
        unblockTemporaryAuth();

        // Switch to login page
        setForm({ email: "", password: "", confirmPassword: "", nickname: "" });
        setIsRegister(false);
        setError("Registration successful! Please log in with your new account.");
      } catch (err) {
        unblockTemporaryAuth();
        setError(err.message);
      }
    } else {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, form.email, form.password);
        onLogin(userCredential.user);
      } catch (err) {
        setError(err.message);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" }); // show account chooser
      const result = await signInWithPopup(auth, provider);
      onLogin(result.user);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-container">
      <h2>{isRegister ? "Register" : "Login"}</h2>
      {error && <p className="auth-error">{error}</p>}
      <form className="auth-form" onSubmit={handleSubmit}>
        {isRegister && (
          <input
            type="text"
            name="nickname"
            placeholder="Nickname"
            value={form.nickname}
            onChange={handleChange}
            required
          />
        )}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        {isRegister && (
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            required
          />
        )}
        <button type="submit">{isRegister ? "Register" : "Login"}</button>
      </form>
      <button className="google-btn" onClick={handleGoogleSignIn}>
        Sign in with Google
      </button>
      <p className="toggle-text">
        {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
        <span
          onClick={() => {
            setIsRegister(!isRegister);
            setError(""); // clear errors on toggle
          }}
          className="toggle-link"
        >
          {isRegister ? "Login" : "Register"}
        </span>
      </p>
    </div>
  );
}

export default AuthPage;
