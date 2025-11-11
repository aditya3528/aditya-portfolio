import React, { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        navigate("/login");
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully!");
      navigate("/login");
    } catch (error) {
      console.error(error.message);
    }
  };

  if (!user) return null; // prevent flash before redirect

  return (
    <div className="p-8 text-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">Welcome, {user.email}</h1>
      <p className="text-gray-600 mb-6">You’re logged into your personal dashboard 🎯</p>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white px-6 py-3 rounded shadow hover:bg-red-600 transition-all"
      >
        Logout
      </button>
    </div>
  );
}
