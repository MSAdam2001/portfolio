import React from "react";

const Footer = () => {
  return (
    <footer
      className="text-white text-center py-5 mt-5"
      style={{
        background: "linear-gradient(135deg, #060707ff, #050506ff)",
      }}
    >
      <div className="container">
        <h4 className="fw-bold mb-2">Mujaheed Said Adam</h4>
        <p className="mb-3 fs-5">Software Engineer | Web Developer | Problem Solver</p>

       

        <hr className="bg-light opacity-25" />
        <p className="mb-0 small">
          © {new Date().getFullYear()} <strong>MujaheedDev</strong>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
