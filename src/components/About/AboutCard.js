import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
        <p style={{ textAlign: "justify" }}>
  Hi everyone! I'm <span className="purple">Parth Parashar</span>, a{" "}
  <span className="purple">Computer Science Engineering undergraduate</span>{" "}
  with a strong interest in software development, problem solving, and
  creative design.
  <br />
  <br />
  My core technical skills include{" "}
  <span className="purple">Python</span>,{" "}
  <span className="purple">C++</span>, and{" "}
  <span className="purple">Data Structures</span>, and I continuously
  work on improving my coding and logical thinking abilities through
  projects and practice.
  <br />
  <br />
  Alongside development, I am also a{" "}
  <span className="purple">Graphic Designer</span> with hands-on
  experience using <span className="purple">Canva</span> and{" "}
  <span className="purple">Figma</span> to create clean, user-focused
  designs.
  <br />
  <br />
  I currently serve as the{" "}
  <span className="purple">Deputy Minister of Design</span> in the
  student cabinet, where I lead design initiatives, collaborate with
  teams, and contribute to building a strong visual identity.
  <br />
  <br />
  I am also actively working on my startup,{" "}
  <span className="purple">VrdionX</span>, where I gain real-world
  experience in teamwork, leadership, and product execution.
</p>

<footer className="blockquote-footer">Parth Parashar</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
