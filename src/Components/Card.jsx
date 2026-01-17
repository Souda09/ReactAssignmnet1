import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const topics = [
  {
    title: "JSX (JavaScript XML)",
    text: "JSX ka matlab hai JavaScript mein HTML likhna. Ye code ko parhne aur likhne mein asaan banata hai.",
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80"
  },
  {
    title: "State Management",
    text: "State ek memory ki tarah hai. Jab bhi data badalta hai, React khud hi screen ko update kar deta hai.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80"
  },
  {
    title: "Reconciliation",
    text: "React ka 'Diffing' algorithm jo purane aur naye UI ko compare karta hai aur sirf zaroori cheez badalta hai.",
    img: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=500&q=80"
  },
  {
    title: "Single Page App (SPA)",
    text: "Ismein poora page reload nahi hota, bas content change hota hai. Ye website ko super fast banata hai.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80"
  }
];

function Features() {
  return (
    <div style={{ backgroundColor: '#23272f', padding: '80px 0' }}>
      <Container>
        <h2 className="text-white text-center mb-5 fw-bold">Main Concepts</h2>
        <Row className="g-4">
          {topics.map((item, index) => (
            <Col key={index} md={6} lg={3}>
              <Card className="h-100 border-0 shadow-lg text-white" style={{ backgroundColor: '#16181d', borderRadius: '15px' }}>
                <Card.Img variant="top" src={item.img} style={{ borderRadius: '15px 15px 0 0', height: '160px', objectFit: 'cover' }} />
                <Card.Body>
                  <Card.Title className="text-info">{item.title}</Card.Title>
                  <Card.Text className="text-white-50" style={{ fontSize: '0.9rem' }}>
                    {item.text}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}

export default Features;