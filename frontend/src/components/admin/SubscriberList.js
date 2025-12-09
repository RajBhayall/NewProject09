import React, { useEffect, useState } from 'react';
import { Table, Alert } from 'react-bootstrap';
import api from '../../api';

function SubscriberList({ adminToken }) {
  const [subs, setSubs] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    if (!adminToken) return;
    api
      .get('/newsletter', { headers: { 'x-admin-token': adminToken } })
      .then((res) => setSubs(res.data))
      .catch(() => setStatus('Failed to load subscribers'));
  }, [adminToken]);

  return (
    <>
      {status && <Alert variant="danger">{status}</Alert>}
      <h4>Newsletter Subscribers</h4>
      <Table striped bordered hover responsive size="sm">
        <thead>
          <tr>
            <th>Email</th>
            <th>Subscribed At</th>
          </tr>
        </thead>
        <tbody>
          {subs.map((s) => (
            <tr key={s._id}>
              <td>{s.email}</td>
              <td>{new Date(s.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}

export default SubscriberList;
