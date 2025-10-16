import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table } from 'react-bootstrap';

export default function Billing() {
  const [purchases, setPurchases] = useState([]);
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:8000/api/purchases/${userId}/`)
        .then(res => setPurchases(res.data));
    }
  }, [userId]);

  const total = purchases.reduce((sum, p) => sum + parseFloat(p.price), 0);

  return (
    <div>
      <h3>Billing & Invoices</h3>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Plan Name</th>
            <th>Price</th>
            <th>Purchase Date</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map(p => (
            <tr key={p.id}>
              <td>{p.plan_name}</td>
              <td>${p.price}</td>
              <td>{new Date(p.date).toLocaleDateString()}</td>
            </tr>
          ))}
          <tr>
            <td><strong>Total</strong></td>
            <td><strong>${total.toFixed(2)}</strong></td>
            <td></td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
