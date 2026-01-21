import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p>
  I’m a B.Tech Computer Science student with a strong interest in software
  development, designing, and problem-solving. I enjoy turning ideas into
  functional, visually appealing, and user-friendly applications while
  continuously learning new technologies.
</p>

<p>
  I’m comfortable working with <b className="purple">Java, C++, Python</b>, and
  <b className="purple"> JavaScript</b>, and I have hands-on experience building
  projects using <b className="purple">React.js</b> and
  <b className="purple"> Next.js</b>. I also enjoy working on the design side of
  products, focusing on clean UI and good user experience.
</p>

<p>
  My main areas of interest include <b className="purple">web development</b>,
  <b className="purple"> UI/UX design</b>, and <b className="purple">
  data structures and algorithms</b>, along with exploring the fundamentals of
  <b className="purple"> AI and Machine Learning</b>.
</p>

          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
