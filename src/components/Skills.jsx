import React from "react";

const Skills = () => {
  const skills = [
    { name: "HTML", level: 95, color: "#f16529", icon: "bi bi-filetype-html" },
    { name: "CSS", level: 90, color: "#2965f1", icon: "bi bi-filetype-css" },
    { name: "JavaScript", level: 85, color: "#f7df1e", icon: "bi bi-filetype-js" },
    { name: "React", level: 80, color: "#61dafb", icon: "bi bi-lightning-charge-fill" },
    { name: "Node.js", level: 75, color: "#68a063", icon: "bi bi-server" },
    { name: "MongoDB", level: 70, color: "#4db33d", icon: "bi bi-database-fill" },
    { name: "Bootstrap", level: 80, color: "#7952b3", icon: "bi bi-bootstrap-fill" },
  ];

  return (
    <section id="skills" className="py-5 bg-light text-dark">
      <div className="container">
        <h2 className="text-center fw-bold display-5 mb-4">My Skills</h2>
        <p className="text-center text-secondary mb-5 lead">
          Technologies I use to design and build modern, high-performing web applications.
        </p>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            {skills.map((skill, index) => (
              <div className="mb-4" key={index}>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="fw-bold d-flex align-items-center gap-2">
                    <i
                      className={skill.icon}
                      style={{ color: skill.color, fontSize: "1.3rem" }}
                    ></i>
                    {skill.name}
                  </span>
                  <span className="text-secondary">{skill.level}%</span>
                </div>
                <div className="progress" style={{ height: "10px", borderRadius: "5px" }}>
                  <div
                    className="progress-bar"
                    role="progressbar"
                    style={{
                      width: `${skill.level}%`,
                      backgroundColor: skill.color,
                    }}
                    aria-valuenow={skill.level}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
