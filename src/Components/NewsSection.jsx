import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FiArrowRight } from 'react-icons/fi';

function NewsSection() {
  const newsItems = [
    {
      title: "Additional Vulnerabilities in RSC",
      date: "December 11, 2025",
    },
    {
      title: "Vulnerability in React Server Components",
      date: "December 3, 2025",
    },
    {
      title: "React Conf 2025 Recap",
      date: "October 16, 2025",
    }
  ];

  return (
    <div style={{ backgroundColor: '#23272f', padding: '80px 0' }} className="text-white border-top border-secondary">
      <Container>
        <Row className="gy-5 align-items-start">
          
          {/* --- LEFT SIDE: Heading and Description --- */}
          <Col lg={6}>
            <h2 className="display-5 fw-bold mb-4" style={{ color: '#F6F7F9' }}>
              Upgrade when the future is ready
            </h2>
            <div className="text-white-50 fs-5 pr-lg-4">
              <p className="mb-4">
                React approaches changes with care. Every React commit is tested on business-critical 
                surfaces with over a billion users. Over 100,000 React components at Meta help 
                validate every migration strategy.
              </p>
              <p className="mb-4">
                The React team is always researching how to improve React. Some research takes years 
                to pay off. React has a high bar for taking a research idea into production. 
              </p>
              <a href="#news" className="text-info text-decoration-none fw-bold d-flex align-items-center gap-2">
                Read more React news <FiArrowRight />
              </a>
            </div>
          </Col>

          {/* --- RIGHT SIDE: Separate News Boxes --- */}
          <Col lg={6}>
            <h4 className="fw-bold mb-4 px-2" style={{ color: '#F6F7F9' }}>Latest React News</h4>
            
            <div className="d-flex flex-column gap-3">
              {newsItems.map((news, index) => (
                <div 
                  key={index} 
                  className="p-4 news-card-box"
                  style={{ 
                    backgroundColor: '#1C1E24', 
                    borderRadius: '16px', 
                    border: '1px solid #343A40',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                >
                  <h6 className="text-info mb-2 fw-bold" style={{ fontSize: '1.15rem' }}>
                    {news.title}
                  </h6>
                  <div className="text-secondary small fw-medium">
                    {news.date}
                  </div>
                </div>
              ))}
            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
}

export default NewsSection;