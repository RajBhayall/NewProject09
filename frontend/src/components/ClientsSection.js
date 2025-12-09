import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
import api from '../api';

function ClientsSection() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/clients')
      .then((res) => setClients(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="clients" className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-4">Happy Clients</h2>
        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : (
          <Row>
            {clients.map((c) => (
              <Col md={4} className="mb-4" key={c._id}>
                <Card className="h-100 text-center shadow-sm">
                  <Card.Img
                    variant="top"
                    src={c.imageUrl}
                    alt={c.name}
                    style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '50%', margin: '20px auto 0' }}
                  />
                  <Card.Body>
                    <Card.Text className="fst-italic">"{c.description}"</Card.Text>
                    <Card.Title>{c.name}</Card.Title>
                    <Card.Subtitle className="text-muted">{c.designation}</Card.Subtitle>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}

export default ClientsSection;
