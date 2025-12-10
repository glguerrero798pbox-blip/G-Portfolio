"use client";

import Link from "next/link";
import "../globals.css";
import "./about.css";

export default function About() {
  return (
    <>
      <header>
        <h3>
          Gabriel Louise Guerrero / <span>Portfolio</span>
        </h3>
        <nav>
          <ul>
            <li>
              <Link href="/">Portfolio</Link>
            </li>
            <li>
              <Link href="/about" className="active">
                About Me
              </Link>
            </li>
          </ul>
        </nav>
      </header>

      <section className="about">
        <h2>My Services:</h2>
        <div className="service-boxes">
          <div className="service">
            <h3>UI/UX Design</h3>
            <p>
              Developing intuitive interfaces that prioritize user flow and clear
              navigation. I apply foundational design principles to create clean
              accessible layouts, always focusing on continuous iteration and
              improvement.
            </p>
          </div>

          <div className="service">
            <h3>Web Development</h3>
            <p>I build clean, simple web experiences where smooth navigation is guaranteed.</p>
          </div>
        </div>

        <div className="education">
          <h2>Education:</h2>
          <div className="edu-box">
            <p>
              Partido State University
              <br />
              Bachelor of Science in Computer Science
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <h2>Contact Me</h2>
        <div className="contact-info">
          <p>
            <strong>Phone:</strong> <a href="tel:+639939972377">+639939972377</a>
          </p>
          <p>
            <strong>E-mail:</strong>{" "}
            <a href="mailto:gabrielloui36@gmail.com">gabrielloui36@gmail.com</a>
          </p>
        </div>

        <div className="social-links">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            Facebook
          </a>
        </div>
      </section>
    </>
  );
}
