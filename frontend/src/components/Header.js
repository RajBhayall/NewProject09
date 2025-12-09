import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';

function Header() {
  const location = useLocation();

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      // If not on home, go to home with hash
      window.location.href = `/${id ? '#' + id : ''}`;
    } else {
      // Already on home: just scroll
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Real Trust
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link onClick={() => scrollToSection('projects')}>Our Projects</Nav.Link>
            <Nav.Link onClick={() => scrollToSection('clients')}>Happy Clients</Nav.Link>
            <Nav.Link onClick={() => scrollToSection('contact')}>Contact</Nav.Link>
            <Nav.Link onClick={() => scrollToSection('newsletter')}>Newsletter</Nav.Link>
            <Nav.Link onClick={() => scrollToSection('about')}>About</Nav.Link>

            <Nav.Link as={Link} to="/admin">
              Admin
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
