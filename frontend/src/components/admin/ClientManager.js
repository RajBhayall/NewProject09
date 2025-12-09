import React, { useEffect, useState } from 'react';
import { Row, Col, Form, Button, Table, Alert } from 'react-bootstrap';
import api from '../../api';

function ClientManager({ adminToken }) {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    name: '',
    designation: '',
    description: '',
    imageUrl: '',
  });
  const [status, setStatus] = useState('');

  const loadClients = () => {
    api.get('/clients')
      .then((res) => setClients(res.data))
      .catch(() => {});
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!adminToken) {
      setStatus('Admin token required');
      return;
    }
    try {
      await api.post('/clients', form, {
        headers: { 'x-admin-token': adminToken },
      });
      setForm({ name: '', designation: '', description: '', imageUrl: '' });
      setStatus('Client added');
      loadClients();
    } catch {
      setStatus('Failed to add client');
    }
  };

  const handleDelete = async (id) => {
    if (!adminToken) {
      setStatus('Admin token required');
      return;
    }
    try {
      await api.delete(`/clients/${id}`, {
        headers: { 'x-admin-token': adminToken },
      });
      setStatus('Client deleted');
      loadClients();
    } catch {
      setStatus('Failed to delete client');
    }
  };

  return (
    <>
      {status && <Alert variant="info">{status}</Alert>}
      <Row>
        <Col md={5}>
          <h4>Add Client</h4>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-2">
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Designation</Form.Label>
              <Form.Control
                name="designation"
                value={form.designation}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={form.description}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group className="mb-2">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Button type="submit" variant="primary">
              Save Client
            </Button>
          </Form>
        </Col>
        <Col md={7}>
          <h4 className="mt-4 mt-md-0">Existing Clients</h4>
          <Table striped bordered hover responsive size="sm">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Designation</th>
                <th>Description</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <tr key={c._id}>
                  <td>
                    <img
                      src={c.imageUrl}
                      alt={c.name}
                      style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                  </td>
                  <td>{c.name}</td>
                  <td>{c.designation}</td>
                  <td>{c.description}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(c._id)}
                    >
                      Del
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>
    </>
  );
}

export default ClientManager;
