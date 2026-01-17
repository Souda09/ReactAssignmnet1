// src/components/Footer.jsx

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGithub, FaTwitter, FaDiscord } from 'react-icons/fa';
import { SiMeta } from 'react-icons/si'; // Meta logo ke liye

function Footer() {
  return (
    <footer className="py-5" style={{ backgroundColor: '#23272f', color: '#F6F7F9' }}>
      <Container>
        <Row className="gy-4">
          {/* Column 1: Learn React */}
          <Col xs={6} md={3}>
            <h6 className="fw-bold mb-4 opacity-50 text-uppercase small">Learn React</h6>
            <ul className="list-unstyled lh-lg">
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Quick Start</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Installation</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Describing the UI</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Managing State</a></li>
            </ul>
          </Col>

          {/* Column 2: API Reference */}
          <Col xs={6} md={3}>
            <h6 className="fw-bold mb-4 opacity-50 text-uppercase small">API Reference</h6>
            <ul className="list-unstyled lh-lg">
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">React APIs</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">React DOM APIs</a></li>
            </ul>
          </Col>

          {/* Column 3: Community */}
          <Col xs={6} md={3}>
            <h6 className="fw-bold mb-4 opacity-50 text-uppercase small">Community</h6>
            <ul className="list-unstyled lh-lg">
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Code of Conduct</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Meetups</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Conferences</a></li>
            </ul>
          </Col>

          {/* Column 4: More */}
          <Col xs={6} md={3}>
            <h6 className="fw-bold mb-4 opacity-50 text-uppercase small">More</h6>
            <ul className="list-unstyled lh-lg">
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Blog</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">React Native</a></li>
              <li><a href="#" className="text-decoration-none text-white-50 footer-link">Privacy</a></li>
            </ul> {/* <--- Yeh </ul> miss tha aapke code mein */}
            
            <div className="d-flex gap-3 mt-3 fs-4 text-white-50">
              <FaGithub className="footer-icon" /> 
              <FaTwitter className="footer-icon" /> 
              <FaDiscord className="footer-icon" />
            </div>
          </Col>
        </Row>

        <Row className="mt-5 pt-4 border-top border-secondary opacity-50">
          <Col md={12} className="d-flex flex-column align-items-center">
            <div className="mb-3">
              <SiMeta size={40} title="Meta" />
            </div>
            <p className="small text-center">
              Copyright © 2026 Meta Platforms, Inc. All rights reserved.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;