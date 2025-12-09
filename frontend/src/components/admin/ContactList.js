import React, { useEffect, useState } from 'react';
import { Table, Alert } from 'react-bootstrap';
import api from '../../api';

function ContactList({ adminToken }) {
  const [contacts, setContacts] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!adminToken) return;
    api
      .get('/contacts', { headers: { 'x-admin-token': adminToken } })
      .then((res) => setContacts(res.data))
      .catch(() => setStatus('Failed to load contacts'));
  }, [adminToken]);

  return (
    <>
      {status && <Alert variant="danger">{status}</Alert>}
      <h4>Contact Form Responses</h4>
      <Table striped bordered hover responsive size="sm">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>City</th>
            <th>Submitted At</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((c) => (
            <tr key={c._id}>
              <td>{c.fullName}</td>
              <td>{c.email}</td>
              <td>{c.mobile}</td>
              <td>{c.city}</td>
              <td>{new Date(c.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

export default ContactList;
