import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function CodeSection() {
  return (
    <div style={{ backgroundColor: '#23272f', padding: '60px 0' }} className="border-bottom border-secondary">
      <Container>
        <Row className="align-items-center">
          
          {/* 1. LEFT SIDE: Text and Content */}
          <Col lg={6} className="text-white mb-4 mb-lg-0">
            <h2 className="fw-bold mb-4" style={{ fontSize: '2.5rem' }}>
              Write components with code and markup
            </h2>
            <p className="fs-5 text-white-50 mb-4">
              React components are JavaScript functions. Want to show some content conditionally? 
              Use an <code className="text-info">if</code> statement. Displaying a list? 
              Try array <code className="text-info">map()</code>.
            </p>
            <p className="fs-4 fw-semibold text-info">
              Learning React is learning programming.
            </p>
          </Col>

          {/* 2. RIGHT SIDE: Code Editor Look (Dark Box) */}
          <Col lg={6}>
            <div 
              className="p-4 shadow-lg" 
              style={{ 
                backgroundColor: '#16181d', 
                borderRadius: '15px', 
                border: '1px solid #343a40',
                fontFamily: 'monospace' 
              }}
            >
              {/* Fake Window Buttons */}
              <div className="d-flex gap-2 mb-3">
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f' }}></div>
              </div>

              {/* Code Snippet */}
              <pre className="m-0" style={{ color: '#9cdcfe', fontSize: '0.9rem', lineHeight: '1.6' }}>
                <code>
                  <span style={{ color: '#569cd6' }}>function</span> <span style={{ color: '#dcdcaa' }}>VideoList</span>({'{ videos }'}) {'{'} <br />
                  &nbsp;&nbsp;<span style={{ color: '#569cd6' }}>const</span> listItems = videos.<span style={{ color: '#dcdcaa' }}>map</span>(video ={'>'} <br />
                  &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span style={{ color: '#569cd6' }}>li</span> key={'{video.id}'}&gt;{'{video.title}'}&lt;/<span style={{ color: '#569cd6' }}>li</span>&gt; <br />
                  &nbsp;&nbsp;); <br />
                  &nbsp;&nbsp;<span style={{ color: '#569cd6' }}>return</span> &lt;<span style={{ color: '#569cd6' }}>ul</span>&gt;{'{listItems}'}&lt;/<span style={{ color: '#569cd6' }}>ul</span>&gt;; <br />
                  {'}'}
                </code>
              </pre>
            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
}

export default CodeSection;