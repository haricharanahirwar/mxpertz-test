import React from "react";

function Home() {
  return (
    <>
      <div className="home-container" style={{ padding: "2rem", textAlign: "center" }}>
        <h1>Welcome to Our Hospital</h1>
        <p>
          We are committed to providing the best healthcare services with
          compassion and excellence. Explore our services and learn more about
          how we can help you and your loved ones.
        </p>

        <div style={{ marginTop: "2rem" }}>
          <img
            src="https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg"
            alt="Hospital"
            style={{ width: "100%", maxWidth: "700px", borderRadius: "8px" }}
          />
        </div>
      </div>
    </>
  );
}

export default Home;
