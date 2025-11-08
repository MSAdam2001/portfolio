import React from "react";
import profile from "../assets/MSAdam.jpg"; // ✅ your image

const About = () => {
  return (
    <section
      id="about"
      className="py-5 text-dark d-flex align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8f9fa, #e9ecef, #f8f9fa)",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <div
          className="row align-items-center text-center text-md-start animate__animated animate__fadeInUp"
          style={{ animationDuration: "1.2s" }}
        >
          {/* Profile Image */}
          <div className="col-md-5 mb-4 mb-md-0 d-flex justify-content-center">
            <img
              src={profile}
              alt="Mujaheed Said Adam"
              className="rounded-circle shadow-lg"
              style={{
                width: "260px",
                height: "260px",
                objectFit: "cover",
                transition: "transform 0.5s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.08)";
                e.currentTarget.style.boxShadow =
                  "0 0 30px rgba(0, 123, 255, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.2)";
              }}
            />
          </div>

          {/* About Text */}
          <div className="col-md-7">
            <h2
              className="fw-bold display-5 mb-3 text-primary animate__animated animate__fadeInDown"
              style={{ animationDuration: "1.5s" }}
            >
              About Me
            </h2>
            <p className="lead text-secondary mb-3">
              Hello! I’m{" "}
              <span className="fw-semibold text-dark">Mujaheed Said Adam</span>, a
              passionate <strong>Software Engineer</strong> dedicated to building
              modern, fast, and user-friendly web applications that bring ideas to life.
            </p>
            <p className="lead text-secondary mb-4">
              I specialize in technologies like{" "}
              <strong>React</strong>, <strong>Node.js</strong>, and{" "}
              <strong>Express</strong>. I enjoy turning complex problems into simple,
              elegant solutions that enhance user experience.
            </p>

            {/* Contact Button */}
            <div className="mt-4">
              <a
                href="#contact"
                className="btn btn-primary btn-lg shadow-lg border-0"
                style={{
                  background: "linear-gradient(45deg, #007bff, #00c6ff)",
                  transition: "all 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <i className="bi bi-envelope me-2"></i> Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
