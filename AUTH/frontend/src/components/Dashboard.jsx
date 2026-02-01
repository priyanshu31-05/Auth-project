import React, { useEffect, useState } from "react";

const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  if (!user) {
    return <div style={{ padding: "40px" }}>No user found. Please login!</div>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1 style={{ fontSize: "30px", color: "green" }}>Dashboard</h1>
      <p style={{ fontSize: "20px" }}>Welcome, <b>{user.name}</b>!</p>
      <p style={{ fontSize: "18px" }}>Email: {user.email}</p>
    </div>
  );
};

export default Dashboard;
