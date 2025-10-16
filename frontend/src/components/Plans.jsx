import React from 'react';
import axios from 'axios';
import { Card, Button, Row, Col } from 'react-bootstrap';

const plans = [
  { name: 'Basic', price: 10 },
  { name: 'Standard', price: 20 },
  { name: 'Premium', price: 30 }
];

export default function Plans() {
  const userId = localStorage.getItem('user_id');

  const handleBuy = (plan) => {
    axios.post(`http://localhost:8000/api/purchases/add/${userId}/`, {
      plan_name: plan.name,
      price: plan.price,
    }).then(() => {
      alert(`Purchased ${plan.name} plan`);
    }).catch(() => {
      alert('Purchase failed');
    });
  };

  return (
    <div>
      <h3>Plans & Add-ons</h3>
      <Row>
        {plans.map((plan) => (
          <Col sm={4} key={plan.name}>
            <Card className="mb-3">
              <Card.Body>
                <Card.Title>{plan.name}</Card.Title>
                <Card.Text>Price: ${plan.price}</Card.Text>
                <Button onClick={() => handleBuy(plan)}>Buy</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
