import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Remove authentication and user info
    localStorage.removeItem("TOKEN");
    localStorage.removeItem("email");
    localStorage.removeItem("password");

    // OR clear everything
    // localStorage.clear();

    navigate("/login");
  }, [navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Logged out successfully.</h2>
      <p>Redirecting to Login...</p>
    </div>
  );
}

export default Logout;
