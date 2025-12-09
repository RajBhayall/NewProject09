import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function AboutSection() {
  return (
    <section id="about" className="py-5 bg-light">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="mb-3">About Us</h2>
            <p>
              We are a full‑stack development team focused on building fast, scalable, and
              beautiful web applications for startups and growing businesses.
            </p>
            <p>
              From landing pages and admin panels to complex dashboards, we handle the
              complete product lifecycle: design, development, deployment, and maintenance.
            </p>
          </Col>
          <Col md={6} className="text-center">
            <img
              src="https://image-editing-services.com/wp-content/uploads/2018/10/about-us-background.jpg"
              alt="About our team"
              className="img-fluid rounded shadow"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default AboutSection;
