import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import ProjectsSection from '../components/ProjectsSection';
import ClientsSection from '../components/ClientsSection';
import ContactSection from '../components/ContactSection';
import NewsletterSection from '../components/NewsletterSection';
import AboutSection from '../components/AboutSection';

function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-light py-5">
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1 className="display-4 fw-bold">We build amazing digital products</h1>
              <p className="lead">
                Showcase your projects, happy clients, and grow your business with our modern agency site.
              </p>
              <Button variant="primary" className="me-2" href="#projects">
                View Projects
              </Button>
              <Button variant="outline-primary" href="#contact">
                Contact Us
              </Button>
            </Col>
            <Col md={6} className="text-center">
              <img
                src="https://wallpaperaccess.com/full/1393206.jpg"
                alt="Agency hero"
                className="img-fluid rounded shadow"
              />
            </Col>
          </Row>
        </Container>
      </section>

      <AboutSection />
      <ProjectsSection />
      <ClientsSection />
      <ContactSection />
      <NewsletterSection />
    </>
  );
}

export default LandingPage;
