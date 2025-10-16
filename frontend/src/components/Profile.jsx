import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Button, Form, Image, Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export default function Profile(props) {
  const [user, setUser] = useState(null);
  const [image, setImage] = useState(null);
  const navigate = useNavigate();
  const userId = localStorage.getItem('user_id');

  useEffect(() => {
    if (userId) {
      axios.get(`http://localhost:8000/api/user/${userId}/`)
        .then(res => setUser(res.data))
        .catch(() => setUser(null));
    }
  }, [userId]);
  useEffect(() => {
  const savedImage = localStorage.getItem('profile_image');
  if (savedImage) setImage(savedImage);

  // fetch user data as before
}, [userId]);

  function handleLogout() {
  localStorage.removeItem('user_id');
  if (props.onLogout) props.onLogout();
  navigate('/');
}

//   function handleImageChange(e) {
//     if (e.target.files && e.target.files[0]) {
//       setImage(URL.createObjectURL(e.target.files[0]));
//     }
//   }
  function handleImageChange(e) {
  if (e.target.files && e.target.files[0]) {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      localStorage.setItem('profile_image', reader.result);
    };
    reader.readAsDataURL(file);
  }
}

  if (!user) return <div>Loading...</div>;

  return (
    <Container className="mt-5">
      <Card className="p-4 shadow-sm" style={{ maxWidth: '600px',height: '340px', margin: '0 auto' }} >
        <Row className="align-items-center">
          {/* Profile Image Section */}
          <Col md={4} className="text-center">
            <Image
              src={image ? image : '/default-profile.png'}
              roundedCircle
              fluid
              style={{ width: '180px', height: '180px', objectFit: 'cover', border: '3px solid #ddd' }}
              alt="Profile"
            />
            <Form.Group controlId="profileImage" className="mt-3">
              <Form.Label className="btn btn-outline-primary btn-sm" style={{ cursor: 'pointer' }}>
                Change Profile Image
                <Form.Control 
                  type="file" 
                  onChange={handleImageChange} 
                  hidden 
                />
              </Form.Label>
            </Form.Group>
          </Col>

          {/* User Info Section */}
          <Col md={8}>
            <h2 style={{ fontWeight: '700' }}>{user.username}</h2>
            <p className="text-muted" style={{ fontSize: '1rem' }}>{user.email}</p>

            <Row>
              <Col xs={6}>
                <h6 style={{ fontWeight: '600' }}>First Name</h6>
                <p>{user.first_name}</p>
              </Col>
              <Col xs={6}>
                <h6 style={{ fontWeight: '600' }}>Last Name</h6>
                <p>{user.last_name}</p>
              </Col>
            </Row>

          
          </Col>
          <Button variant="outline-danger" onClick={handleLogout} className="mt-3">
              Logout
            </Button>
        </Row>
          
      </Card>
    </Container>
  );
}
