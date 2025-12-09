import React, { useEffect, useState } from 'react';
import { Row, Col, Form, Button, Table, Alert } from 'react-bootstrap';
import api from '../../api';

function ProjectManager({ adminToken }) {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', imageUrl: '' });
  const [status, setStatus] = useState('');

  const loadProjects = () => {
    api.get('/projects')
      .then((res) => setProjects(res.data))
      .catch(() => {});
  };

  useEffect(() => {
    loadProjects();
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
      await api.post('/projects', form, {
        headers: { 'x-admin-token': adminToken },
      });
      setForm({ name: '', description: '', imageUrl: '' });
      setStatus('Project added');
      loadProjects();
    } catch (err) {
      setStatus('Failed to add project');
    }
  };

  const handleDelete = async (id) => {
    if (!adminToken) {
      setStatus('Admin token required');
      return;
    }
    try {
      await api.delete(`/projects/${id}`, {
        headers: { 'x-admin-token': adminToken },
      });
      setStatus('Project deleted');
      loadProjects();
    } catch {
      setStatus('Failed to delete');
    }
  };

  return (
    <>
      {status && <Alert variant="info">{status}</Alert>}
      <Row>
        <Col md={5}>
          <h4>Add Project</h4>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-2">
              <Form.Label>Project Name</Form.Label>
              <Form.Control
                name="name"
                value={form.name}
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
                placeholder="https://..."
              />
            </Form.Group>
            <Button type="submit" variant="primary">
              Save Project
            </Button>
          </Form>
        </Col>
        <Col md={7}>
          <h4 className="mt-4 mt-md-0">Existing Projects</h4>
          <Table striped bordered hover responsive size="sm">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Description</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((p) => (
                <tr key={p._id}>
                  <td>
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      style={{ width: '80px', height: '50px', objectFit: 'cover' }}
                    />
                  </td>
                  <td>{p.name}</td>
                  <td>{p.description}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(p._id)}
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

export default ProjectManager;
