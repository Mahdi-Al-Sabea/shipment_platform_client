import { useEffect } from "react";
import { useAuth } from "../../hooks/UserContext";
import { api } from "../../api/client";
import { useNavigate } from "react-router-dom";
import "./SignIn.css";

const Main = () => {
  const navigate = useNavigate();

  const { setUser } = useAuth();

  const handleLogout = async () => {
    try {
      await api.post("/logout");
      setUser(null);
      navigate("/signin");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <div className="main-pane">
      <div className="balls-container">
        {[...Array(10)].map((_, i) => (
          <div key={i} className={`ball ball-${i + 1}`}></div>
        ))}
      </div>
      <div className="main-container">
        <button onClick={handleLogout}>Logout</button>
      </div>
      
    </div>
  );
};

export default Main;
