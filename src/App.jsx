import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import HeroSection from "./HeroSection";
import {
  Navbar,
  Nav,
  Container,
  Form,
  FormControl,
  Button,
} from "react-bootstrap";
import {
  Envelope,
  CameraVideo,
  GeoAlt,
  Heart,
  Bag,
  Person,
  Search,
} from "react-bootstrap-icons";


export default function AppNavbar() {
  return (
    <>
      {/* Offer Bar */}
      <div className="bg-dark text-light text-center py-1 small">
        Use code <strong>SPARKLE20</strong> for 20% off at checkout
      </div>

      {/* Utility Bar */}
      <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom small flex-wrap">
        <div className="d-flex gap-3 flex-wrap">
          <span><Envelope className="me-1" /> Email</span>
          <span><CameraVideo className="me-1" /> Virtual meeting</span>
          <span><GeoAlt className="me-1" /> Showroom</span>
        </div>
        <div className="d-flex gap-3 align-items-center flex-wrap mt-2 mt-md-0">
          <span><Heart className="me-1" /> Favorites</span>
          <span><Bag className="me-1" /> Bag</span>
          <span><Person className="me-1" /> Account</span>
          <Form className="d-flex ms-2">
            <FormControl
              type="search"
              placeholder="Search"
              className="me-2"
              size="sm"
            />
            <Button variant="outline-secondary" size="sm">
              <Search />
            </Button>
          </Form>
        </div>
      </div>

      {/* Brand */}
      <Navbar bg="white" expand="lg" className="border-bottom">
        <Container className="justify-content-center">
          <Navbar.Brand href="#" className="fw-bold fs-4">
            NATURE SPARKLE
          </Navbar.Brand>
        </Container>
      </Navbar>

      {/* Secondary Nav */}
      <Navbar bg="white" expand="lg" className="border-bottom">
        <Container className="justify-content-center">
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav ">
            <Nav className="gap-4 mx-auto nav-links-custom">
              <Nav.Link href="#">ENGAGEMENT RINGS</Nav.Link>
              <Nav.Link href="#">WEDDING BANDS</Nav.Link>
              <Nav.Link href="#">FINE JEWELRY</Nav.Link>
              <Nav.Link href="#">DIAMONDS</Nav.Link>
              <Nav.Link href="#">EDUCATION</Nav.Link>
              <Nav.Link href="#">ABOUT US</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <HeroSection/>
    </>
  );
}
