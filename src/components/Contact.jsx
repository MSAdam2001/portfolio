import React from "react";

const Contact = () => {
  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="py-5 bg-light text-dark">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold display-5 text-primary mb-3">Get In Touch</h2>
            <p className="text-secondary lead">
              I'd love to hear from you — whether it's a project, a question, or just to say hello!
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow border-0 p-4 bg-white rounded-4">
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Your Name</label>
                      <input
                        type="text"
                        className="form-control form-control-lg"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Your Email</label>
                      <input
                        type="email"
                        className="form-control form-control-lg"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Message</label>
                      <textarea
                        className="form-control form-control-lg"
                        rows="5"
                        placeholder="Write your message..."
                      ></textarea>
                    </div>
                  </div>

                  <div className="text-center mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary px-5 py-2 rounded-pill shadow-sm"
                    >
                      Send Message
                    </button>
                  </div>
                </form>

                {/* Contact Info */}
                <div className="text-center mt-5">
                  <h5 className="fw-bold mb-3 text-secondary">Contact Information</h5>
                  <ul className="list-unstyled mb-4">
                    <li className="mb-2">
                      <i className="bi bi-geo-alt-fill text-primary me-2"></i>
                      Kano, Nigeria
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-telephone-fill text-success me-2"></i>
                      +234 706 941 9285
                    </li>
                    <li>
                      <i className="bi bi-envelope-fill text-danger me-2"></i>
                      mujaheedsaid8001@gmail.com
                    </li>
                  </ul>

                  {/* Social Links */}
                  <h5 className="fw-bold mb-3 text-secondary">Follow Me</h5>
                  <div className="d-flex justify-content-center gap-4">
                    {/* Facebook */}
                    <a
                      href="https://www.facebook.com/profile.php?id=100081127568739&mibextid=ZbWKwL"
                      className="text-primary fs-3 social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-facebook"></i>
                    </a>

                    {/* Twitter */}
                    <a
                      href="https://x.com/MujaheedSaid1?t=0xP1WRYe44DNfGGeLPOMig&s=09"
                      className="text-info fs-3 social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-twitter"></i>
                    </a>

                    {/* Instagram */}
                    <a
                      href="https://www.instagram.com/mujaheed8005?igsh=OTc5c2pmbzZ0MmEy"
                      className="text-danger fs-3 social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-instagram"></i>
                    </a>

                    {/* TikTok */}
                    <a
                      href="https://www.tiktok.com/@mujaheed8090"
                      className="text-dark fs-3 social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-tiktok"></i>
                    </a>

                    {/* GitHub */}
                    <a
                      href="https://github.com/"
                      className="text-dark fs-3 social-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-github"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hover effect style */}
      <style jsx>{`
        .social-link {
          transition: transform 0.3s ease, opacity 0.3s ease;
        }
        .social-link:hover {
          transform: scale(1.2);
          opacity: 0.8;
        }
      `}</style>
    </>
  );
};

export default Contact;
