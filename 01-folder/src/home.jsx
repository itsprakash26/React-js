import React from "react";

const Home = () => {
  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <div className="logo">
          <span className="logo-icon">🏓</span>
          <h1>KHELO GRAM</h1>
        </div>
      </div>

      {/* Cards Section */}
      <div className="cards">
        <div className="card image-card football">
          <span className="icon">⚽</span>
        </div>

        <div className="card orange-card">
          <h2>50+</h2>
          <p>Sports Available</p>
        </div>

        <div className="card light-card">
          <span className="icon trophy">🏆</span>
        </div>

        <div className="card image-card cricket">
          <span className="icon">🏏</span>
        </div>
      </div>

      {/* Text Content */}
      <div className="content">
        <h2>
          Discover Your Sport,
          <span> Your Community.</span>
        </h2>

        <p>
          Join the ultimate platform for organizing and playing in local
          tournaments. From Kabaddi to Badminton, it’s all here.
        </p>

        <button className="primary-btn">Get Started</button>

        <p className="signin">
          Already a member? <span>Sign In</span>
        </p>
      </div>
    </div>
  );
};

export default Home;
