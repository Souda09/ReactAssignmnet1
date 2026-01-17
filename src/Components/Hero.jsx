import React from 'react';
import { Container, Button, Row, Col } from 'react-bootstrap';
import { SiReact } from 'react-icons/si'; // React Logo ke liye

function Hero() {
  return (
    // Background color wahi rakha hai jo official site ka hai
    <div className="hero-section text-white py-5" style={{ backgroundColor: '#23272f', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <Container className="text-center">
        <Row className="justify-content-center">
          <Col lg={8}>
            
            {/* 1. React Logo (Bada wala jo halka sa ghoomta hai) */}
            <div className="mb-4">
              <SiReact size={100} className="text-info react-logo-spin" />
            </div>

            {/* 2. Main Heading */}
            <h1 className="fw-bold display-3 mb-3">React</h1>
            
            {/* 3. Sub-heading/Tagline */}
            <p className="fs-3 mb-5 text-white-50">
              The library for web and native user interfaces
            </p>

            {/* 4. Action Buttons */}
            <div className="d-flex justify-content-center gap-3 flex-wrap">
              <Button 
                variant="info" 
                size="lg" 
                className="rounded-pill px-4 py-2 fw-bold text-dark"
                style={{ fontSize: '1.1rem' }}
              >
                Learn React
              </Button>
              
              <Button 
                variant="outline-secondary" 
                size="lg" 
                className="rounded-pill px-4 py-2 fw-bold text-white border-secondary"
                style={{ fontSize: '1.1rem' }}
              >
                API Reference
              </Button>
            </div>

          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Hero;