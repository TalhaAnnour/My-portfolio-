import React from "react";
import "./Portfolio.css";
import Cards from "./Cards.jsx";
import myImage from "../assets/imgs/i.jpeg";
import logo from "../assets/imgs/Bin Annour.jpg";
import myPic from "../assets/imgs/bin2nonbg.png";
import { Helmet } from "react-helmet";
import design1 from "../assets/imgs/huda's_post.png";
import design2 from "../assets/imgs/pyramadan.png";
import design3 from "../assets/imgs/little-hbd.png";
import design4 from "../assets/imgs/Shop.luxe.from_zeee.png";
import design5 from "../assets/imgs/huda.jpg";
import design6 from "../assets/imgs/betsyBD.png";
import design7 from "../assets/imgs/bindawa.png";
import { useState } from "react";

const Portfolio = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <Helmet>
        <title>Bin Annour | Portfolio</title>
      </Helmet>

      <div className="container">
        <header>
          <div className="logo_name">
            <img src={logo} alt="logo" className="logo" />
            <h1>Bin Annour</h1>
          </div>

          <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>

          <nav>
            <ul className={menuOpen ? "active" : ""}>
              <li onClick={() => scrollToSection('home')}>Home</li>
              <li onClick={() => scrollToSection('about')}>About</li>
              <li onClick={() => scrollToSection('services')}>Services</li>
              <li onClick={() => scrollToSection('designs')}>Designs</li>
              <li onClick={() => scrollToSection('contact')}>Contact</li>
            </ul>
          </nav>
        </header>

        <main>
          <section className="sec1" id="home">
            <div className="left">
              <h1 className="hd">
                <span>Hi</span> I'm Talha Annour
              </h1>
              <h2>Front-end Developer | Graphic Designer</h2>
            </div>

            <div className="right">
              <img src={myPic} alt="Talha" className="mypic" />
            </div>
          </section>
          <br />
          <br />

          <section className="sec2" id="about">
            <div className="left">
              <img src={myImage} className="i" />
            </div>
            <div className="right">
              <h1 className="hd">About Me</h1>
              <p>
                I'm a Computer Science student and creative developer
                specializing in frontend development and graphic design. I build
                responsive, user-focused web applications using React,
                JavaScript, and Tailwind CSS, while also creating engaging
                visual designs. I'm passionate about solving real problems with
                technology and continuously improving my skills through hands-on
                projects.
              </p>
              <div className="buttons">
                <button className="hire" onClick={() => window.location.href = 'mailto:talhaannour@gmail.com'}>Hire Me</button>
                <button className="cv" onClick={() => alert('CV download will be available soon!')}>Download CV</button>
              </div>
            </div>
          </section>

          {/* Services */}
          <Cards />

          <section className="designs" id="designs">
            <h2>My Designs</h2>
            <div className="design-photos">
              <img src={design1} alt="Design 1" />
              <img src={design2} alt="Design 2" />
              <img src={design3} alt="Design 3" />
              <img src={design4} alt="Design 4" />
              <img src={design5} alt="Design 5" />
              <img src={design6} alt="Design 6" />
              <img src={design7} alt="Design 7" />
            </div>
          </section>

          <section className="contact" id="contact">
            <h2>Contact Me</h2>

            <div className="contact-info">
              <p>Email: talhaannour@gmail.com</p>
              <p>Phone: +234-9123100799</p>
              <p>Location: Katsina, Nigeria</p>
            </div>

            <div className="socials">
              <a href="https://www.linkedin.com/in/talha-annour" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://github.com/talhaannour" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://instagram.com/bin_annour" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default Portfolio;
