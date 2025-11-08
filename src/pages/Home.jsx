import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Home = () => {
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState({
    achievement: 0,
    earnings: 0,
    projects: 0,
    clients: 0,
  });

  // Trigger animation when section scrolls into view
  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("home");
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 150 && !visible) {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visible]);

  // Animate count-up when visible
  useEffect(() => {
    if (visible) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const stepTime = 20;
      const steps = duration / stepTime;

      const achievementTarget = 70;
      const earningsTarget = 8.4;
      const projectsTarget = 1600;
      const clientsTarget = 25;

      const interval = setInterval(() => {
        start += 1;
        setCounts({
          achievement: Math.min((achievementTarget / steps) * start, achievementTarget),
          earnings: Math.min((earningsTarget / steps) * start, earningsTarget),
          projects: Math.min((projectsTarget / steps) * start, projectsTarget),
          clients: Math.min((clientsTarget / steps) * start, clientsTarget),
        });
        if (start >= steps) clearInterval(interval);
      }, stepTime);
    }
  }, [visible]);

  return (
    <section
      id="home"
      className="d-flex align-items-center bg-light"
      style={{ minHeight: "100vh", paddingTop: "80px" }}
    >
      <div className="container text-center">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h1 className="display-4 fw-bold text-dark mb-3">
              Hi, I’m <span className="text-primary">Mujaheed Said Adam</span>
            </h1>
            <h4 className="text-secondary mb-4">
              A Passionate Web Developer
            </h4>
            <p className="lead text-muted mb-5">
              I love creating fast, modern, and user-friendly web applications
              using the latest technologies like React, Node.js, and MongoDB.
            </p>

            {/* 🌟 Animated Achievement Section */}
            <div className="d-flex justify-content-center flex-wrap gap-5 mt-4">
              <div className="text-center">
                <h2 className="fw-bold text-primary">
                  {Math.round(counts.achievement)}%
                </h2>
                <p className="text-secondary fw-semibold mb-0">Achievement</p>
              </div>

              <div className="text-center">
                <h2 className="fw-bold text-success">
                  ${counts.earnings.toFixed(1)}
                </h2>
                <p className="text-secondary fw-semibold mb-0">Earnings</p>
              </div>

              <div className="text-center">
                <h2 className="fw-bold text-danger">
                  {Math.round(counts.projects).toLocaleString()}
                </h2>
                <p className="text-secondary fw-semibold mb-0">Projects</p>
              </div>

              <div className="text-center">
                <h2 className="fw-bold text-info">+{Math.round(counts.clients)}</h2>
                <p className="text-secondary fw-semibold mb-0">Clients</p>
              </div>
            </div>
            {/* 🌟 End Animated Section */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
