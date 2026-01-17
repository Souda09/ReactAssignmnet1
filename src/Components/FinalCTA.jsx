import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { SiReact } from 'react-icons/si';

function FinalCTA() {
  return (
    <div className="py-5 text-center" style={{ backgroundColor: '#23272f' }}>
      <Container className="py-5 border-bottom border-secondary">
        {/* React Spinning Icon */}
        <div className="mb-4">
          <SiReact 
            size={80} 
            className="text-info react-logo-spin" 
            style={{ filter: 'drop-shadow(0 0 20px rgba(97, 218, 251, 0.3))' }} 
          />
        </div>
        
        <h2 className="text-white fw-bold display-5 mb-4">Welcome to the <br />
                                                          React community</h2>
        
        <Button 
          variant="info" 
          size="lg" 
          className="rounded-pill px-5 py-3 fw-bold shadow-lg mt-2"
          style={{ fontSize: '1.2rem', backgroundColor: '#087ea4', border: 'none', color: 'white' }}
        >
          Get Started
        </Button>
      </Container>
    </div>
  );
}

export default FinalCTA;