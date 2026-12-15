
import { useState } from "react";
import Auth from "./Auth";
import Dashboard from "./Dashboard";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("fixtrail_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (data) => {
    localStorage.setItem("fixtrail_token", data.token);
    localStorage.setItem("fixtrail_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const handleLogout = () => {
    localStorage.removeItem("fixtrail_token");
    localStorage.removeItem("fixtrail_user");
    setUser(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
    />
  );
}

export default App;
