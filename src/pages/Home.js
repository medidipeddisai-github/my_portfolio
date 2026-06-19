import React from "react";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailIcon from "@mui/icons-material/Email";
import GithubIcon from "@mui/icons-material/GitHub";
import profileImage from "../assets/profile.png";
import "../styles/Home.css";
import { Link } from "react-router-dom";

function Home() {
  const handleEmailClick = () => {
    window.location.href = "mailto:saimedidi999@gmail.com";
  };

  const text = "Medidi Peddisai";

  return (
    <div className="home container d-flex flex-column justify-content-between py-4">
      <div className="row align-items-center">
        <div className="col-12 col-md-7 order-2 order-md-1">
          <div className="content">
            <h2>
              Hi,
              <br />
              I'm <span className="typed-name">{text}</span>
              <br />
              System Engineer | React Developer | Flutter Developer
            </h2>
            <p className="mt-3">
              I am a passionate System Engineer with experience in developing
              responsive web applications using React.js and cross-platform mobile
              applications using Flutter. Skilled in JavaScript, Dart, Python,
              SQL, Firebase, and modern UI technologies. I enjoy building
              scalable, user-friendly applications and solving real-world
              problems through technology.
            </p>
            <Link to="/contact">
              <button className="btn btn-primary contact-btn mt-3">Contact</button>
            </Link>
          </div>
        </div>

        <div className="col-12 col-md-5 text-center order-1 order-md-2 mb-4 mb-md-0">
          <img
            src={profileImage}
            alt="Profile"
            className="profile-img img-fluid rounded-circle"
            style={{ maxWidth: 220, width: "80%" }}
          />
        </div>
      </div>

      <div className="prompt mt-4 d-flex justify-content-center gap-3">
        <a
          href="https://www.linkedin.com/in/peddisai-medidi-308b5a256"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#1E90FF" }}
        >
          <LinkedInIcon />
        </a>

        <button
          onClick={handleEmailClick}
          className="btn btn-link p-0"
          aria-label="Email"
          style={{ color: "#1E90FF" }}
        >
          <EmailIcon />
        </button>

        <a
          href="https://github.com/medidipeddisai-github"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#1E90FF" }}
        >
          <GithubIcon />
        </a>
      </div>
    </div>
  );
}

export default Home;
