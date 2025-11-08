import React from "react";
import { motion } from "framer-motion";

const Projects = () => {
  const projectData = [
    {
      title: "Furnitus Furniture Store",
      description:
        "A modern full-stack furniture marketplace built with React, Node.js, Express, and MongoDB. It includes user authentication, product management, and a responsive UI.",
      image:
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
      demoLink: "https://funiture-2.onrender.com",
      codeLink: "#",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A clean and elegant personal portfolio built with React and Bootstrap to showcase my skills, projects, and contact information.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
      demoLink: "#",
      codeLink: "#",
    },
    {
      title: "Weather Forecast App",
      description:
        "A weather forecasting web app using OpenWeather API to display real-time temperature, humidity, and wind speed by location.",
      image:
        "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=900&q=80",
      demoLink: "#",
      codeLink: "#",
    },
  ];

  return (
    <section id="projects" className="py-5 bg-white text-dark">
      <div className="container text-center">
        <motion.h2
          className="fw-bold display-5 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          My Projects
        </motion.h2>

        <motion.p
          className="text-secondary mb-5 lead"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Here are some of the exciting projects I’ve built and deployed online.
        </motion.p>

        <div className="row g-4">
          {projectData.map((project, index) => (
            <motion.div
              className="col-md-6 col-lg-4"
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="card h-100 shadow border-0 hover-card">
                <motion.img
                  src={project.image}
                  className="card-img-top"
                  alt={project.title}
                  style={{
                    height: "220px",
                    objectFit: "cover",
                    borderTopLeftRadius: "0.5rem",
                    borderTopRightRadius: "0.5rem",
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{project.title}</h5>
                  <p className="card-text text-secondary flex-grow-1">
                    {project.description}
                  </p>
                  <div className="mt-3">
                    <a
                      href={project.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm me-2"
                    >
                      <i className="bi bi-eye me-1"></i> Live Demo
                    </a>
                    <a
                      href={project.codeLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-secondary btn-sm"
                    >
                      <i className="bi bi-github me-1"></i> Code
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
