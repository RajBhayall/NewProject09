import React, { useState } from 'react';
import { Container, Tabs, Tab, Form } from 'react-bootstrap';
import ProjectManager from '../components/admin/ProjectManager';
import ClientManager from '../components/admin/ClientManager';
import ContactList from '../components/admin/ContactList';
import SubscriberList from '../components/admin/SubscriberList';

function AdminPage() {
  const [adminToken, setAdminToken] = useState('');

  return (
    <Container className="py-4">
      <h1 className="mb-3">Admin Panel</h1>
      <p className="text-muted">
        Enter the admin token to manage projects, clients, contact form responses, and newsletter subscribers.
      </p>
      <Form.Group className="mb-4" style={{ maxWidth: '400px' }}>
        <Form.Label>Admin Token</Form.Label>
        <Form.Control
          type="password"
          value={adminToken}
          onChange={(e) => setAdminToken(e.target.value)}
          placeholder="Enter admin secret"
        />
      </Form.Group>

      <Tabs defaultActiveKey="projects" className="mb-3">
        <Tab eventKey="projects" title="Projects">
          <ProjectManager adminToken={adminToken} />
        </Tab>
        <Tab eventKey="clients" title="Clients">
          <ClientManager adminToken={adminToken} />
        </Tab>
        <Tab eventKey="contacts" title="Contact Forms">
          <ContactList adminToken={adminToken} />
        </Tab>
        <Tab eventKey="subscribers" title="Subscribers">
          <SubscriberList adminToken={adminToken} />
        </Tab>
      </Tabs>
    </Container>
  );
}

export default AdminPage;
