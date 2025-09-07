import { useState, useEffect, useRef } from "react";
import { auth, } from "../services/authService";
import { onAuthStateChanged, signOut } from "firebase/auth";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const blockAuth = useRef(false); // temporarily block auth updates

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!blockAuth.current) { // only update user if not blocked
        setUser(currentUser);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };

  const blockTemporaryAuth = () => {
    blockAuth.current = true;
  };

  const unblockTemporaryAuth = () => {
    blockAuth.current = false;
  };

  return { user, setUser, logout, loading, blockTemporaryAuth, unblockTemporaryAuth };
};
