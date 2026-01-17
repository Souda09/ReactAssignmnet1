import React from 'react';
import { Navbar, Nav, Container, Form, InputGroup } from 'react-bootstrap';

// React icons se official icons
import { SiReact } from 'react-icons/si'; 
import { FaGithub, FaSearch } from 'react-icons/fa'; 
import { FiSun } from 'react-icons/fi'; // Minimal Sun icon
import { IoLanguageOutline } from 'react-icons/io5'; // Ye hai wo Translation icon (A + Character)

function ReactDevNavbar() {
  return (
    <Navbar 
      expand="lg" 
      sticky="top" 
      className="py-2 border-bottom border-secondary" 
      style={{ backgroundColor: '#23272f' }}
    >
      <Container fluid className="px-lg-5">
        
        {/* 1. LOGO */}
        <Navbar.Brand href="/" className="d-flex align-items-center fw-bold text-info">
          <SiReact size={30} className="me-2" />
          <span className="text-white d-none d-sm-inline">React</span>
        </Navbar.Brand>

        {/* 2. SEARCH BAR (Desktop Only) */}
        <div className="mx-auto d-none d-md-block" style={{ width: '350px' }}>
          <InputGroup size="sm" className="bg-dark rounded-pill border border-secondary px-2" style={{ backgroundColor: '#16181d' }}>
            <InputGroup.Text className="bg-transparent border-0 text-secondary">
              <FaSearch size={14} />
            </InputGroup.Text>
            <Form.Control
              placeholder="Search"
              className="bg-transparent border-0 text-white shadow-none"
            />
            <InputGroup.Text className="bg-transparent border-0">
              <small className="text-secondary border border-secondary px-1 rounded" style={{ fontSize: '10px' }}>Ctrl K</small>
            </InputGroup.Text>
          </InputGroup>
        </div>

        <Navbar.Toggle aria-controls="react-dev-nav" className="border-0 shadow-none" />

        {/* 3. MENU LINKS */}
        <Navbar.Collapse id="react-dev-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#learn" className="px-3 text-white-50 small">Learn</Nav.Link>
            <Nav.Link href="#reference" className="px-3 text-white-50 small">Reference</Nav.Link>
            <Nav.Link href="#community" className="px-3 text-white-50 small">Community</Nav.Link>
            <Nav.Link href="#blog" className="px-3 text-white-50 small border-end border-secondary me-2">Blog</Nav.Link>

            {/* 4. OFFICIAL ICONS SECTION */}
            <div className="d-flex align-items-center ms-lg-3 gap-3 mt-3 mt-lg-0">
              
              {/* Theme Toggle (Sun) */}
              <Nav.Link title="Switch Theme" className="p-0 text-white-50">
                <FiSun size={22} />
              </Nav.Link>

              {/* Translation Icon (A + Text) */}
              <Nav.Link title="Languages" className="p-0 text-white-50">
                <IoLanguageOutline size={22} /> 
              </Nav.Link>
              
              {/* GitHub */}
              <Nav.Link href="https://github.com" target="_blank" className="p-0 text-white-50">
                <FaGithub size={22} />
              </Nav.Link>
            </div>
          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default ReactDevNavbar;