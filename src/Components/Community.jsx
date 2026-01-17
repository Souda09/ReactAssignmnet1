import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const communityGallery = [
  { img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop", name: "Executive" },
  { img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop", name: "Developer" },
  { img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=500&fit=crop", name: "Manager" },
  { img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop", name: "Engineer" },
  { img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop", name: "Designer" },
  { img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop", name: "Analyst" },
  { img: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&h=500&fit=crop", name: "Director" },
  { img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop", name: "Architect" },
];

function Community() {
  return (
    <div className="community-section py-5 border-top border-secondary">
      {/* 1. TOP HEADING */}
      <Container className="text-center mb-5">
        <Row className="justify-content-center">
          <Col lg={10} className="text-white">
            <h2 className="display-4 fw-bold mb-4">Join a community of millions</h2>
            <p className="fs-5 text-white-50">
              You’re not alone. Two million developers from all over the world visit the React docs every month. 
              React is something that people and teams can agree on.
            </p>
          </Col>
        </Row>
      </Container>

      {/* 2. HORIZONTAL IMAGE SLIDER */}
      <div className="image-marquee mb-5">
        <div className="image-track">
          {[...communityGallery, ...communityGallery].map((item, index) => (
            <div key={index} className="pro-image-card">
              <img src={item.img} alt={item.name} />
              <div className="image-overlay">
                <span>{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. BOTTOM DETAILED TEXT */}
      <Container className="text-center pt-4">
        <Row className="justify-content-center">
          <Col lg={9} className="text-white">
            <p className="fs-5 text-white-50 lh-lg" style={{ textAlign: 'center', fontWeight: '400' }}>
              This is why React is more than a library, an architecture, or even an ecosystem. 
              <span className="text-white fw-bold"> React is a community.</span> It’s a place where 
              you can ask for help, find opportunities, and meet new friends. You will meet both 
              developers and designers, beginners and experts, researchers and artists, teachers and students. 
              Our backgrounds may be very different, but React lets us all create user interfaces together.
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Community;