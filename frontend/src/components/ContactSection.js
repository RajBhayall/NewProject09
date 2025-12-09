import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import api from '../api';

function ContactSection() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    city: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      await api.post('/contacts', form);
      setStatus({ type: 'success', message: 'Thank you! We will reach out soon.' });
      setForm({ fullName: '', email: '', mobile: '', city: '' });
    } catch (err) {
      setStatus({ type: 'danger', message: 'Something went wrong. Please try again.' });
    }
  };

  return (
    <section id="contact" className="py-5 bg-white">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="mb-4">Contact Us</h2>
            <p>
              Fill out the form and our team will get back to you as soon as possible.
            </p>
            <img
              src="https://wallpapers.com/images/file/finger-pointing-contact-us-nmgnzu9fqlu25pri.jpg"
              alt="Contact"
              className="img-fluid rounded shadow-sm"
            />
          </Col>
          <Col md={6}>
            <Form onSubmit={handleSubmit} className="shadow p-4 bg-light rounded">
              {status.message && (
                <Alert variant={status.type}>{status.message}</Alert>
              )}
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>
                <Form.Control
                  type="tel"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>City</Form.Label>
                <Form.Control
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Button type="submit" variant="primary" className="w-100">
                Submit
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ContactSection;
