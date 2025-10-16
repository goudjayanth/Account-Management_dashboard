import React from 'react';
import { Nav } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  const activeKey = location.pathname;

  return (
    <Nav className="flex-column vh-100 bg-light p-3" style={{ width: '240px' }}>
      <Nav.Item>
        <Nav.Link as={Link} to="/dashboard/profile" active={activeKey === '/dashboard/profile'}>
          Profile
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={Link} to="/dashboard/notifications" active={activeKey === '/dashboard/notifications'}>
          Notifications
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={Link} to="/dashboard/billing" active={activeKey === '/dashboard/billing'}>
          Billing & Invoices
        </Nav.Link>
      </Nav.Item>
      <Nav.Item>
        <Nav.Link as={Link} to="/dashboard/plans" active={activeKey === '/dashboard/plans'}>
          Plans & Add-ons
        </Nav.Link>
      </Nav.Item>
    </Nav>
  );
}
