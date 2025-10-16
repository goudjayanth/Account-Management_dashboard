import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ListGroup } from 'react-bootstrap';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:8000/api/purchases/${userId}/`)
        .then(res => {
          const notes = res.data.map(purchase => 
            `You purchased: ${purchase.plan_name} for $${purchase.price} at ${new Date(purchase.date).toLocaleDateString()}`
          );
          setNotifications(notes);
        });
    }
  }, [userId]);

  return (
    <div>
      <h3>Notifications</h3>
      <ListGroup>
        {notifications.map((note, idx) => (
          <ListGroup.Item key={idx}>{note}</ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}
