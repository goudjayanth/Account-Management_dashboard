import React, { useState } from 'react';
import { Form, Button, Alert, Container, Row, Col } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Login({ setUserId }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();


 const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await axios.post('http://localhost:8000/api/login/', { email, password });
      localStorage.setItem('user_id', response.data.user_id);
      setUserId(response.data.user_id);  // This triggers re-render in App
      alert('Login successful!');
      navigate('/dashboard/profile');
    } catch (err) {
      setError('Invalid email or password');
      console.log(err);
    }
  };


//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       const response = await axios.post('http://localhost:8000/api/login/', { email, password });
//       localStorage.setItem('user_id', response.data.user_id);
//       alert('Login successful!');
//       navigate('/dashboard/profile');
//     } catch (err) {
//       setError('Invalid email or password');
//       console.log(err)
//     }
//   };

  return (
    <Container className="d-flex vh-100 justify-content-center align-items-center">
      <Row style={{ maxWidth: '400px', width: '100%' }}>
        <Col>
          <h2 className="mb-4">Login</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">Login</Button>
          </Form>
          <div className="mt-3 text-center">
            <span>Don't have an account? </span>
            <Link to="/register">Register now</Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
