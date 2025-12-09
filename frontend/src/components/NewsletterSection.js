import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert } from 'react-bootstrap';
import api from '../api';

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      const res = await api.post('/newsletter', { email });
      setStatus({ type: 'success', message: res.data.message || 'Subscribed!' });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'danger', message: 'Subscription failed. Try again.' });
    }
  };

  return (
    <section id="newsletter" className="py-5 bg-dark text-white">
      <Container>
        <Row className="align-items-center">
          <Col md={6}>
            <h2 className="mb-3">Join our newsletter</h2>
            <p>
              Get updates about our latest projects and client success stories directly in your inbox.
            </p>
          </Col>
          <Col md={6}>
            <Form onSubmit={handleSubmit} className="d-flex flex-column flex-md-row">
              <Form.Control
                type="email"
                placeholder="Enter your email"
                className="me-md-2 mb-2 mb-md-0"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit" variant="primary">
                Subscribe
              </Button>
            </Form>
            {status.message && (
              <Alert variant={status.type} className="mt-3">
                {status.message}
              </Alert>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default NewsletterSection;
