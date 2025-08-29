import React from "react";
import { Container, Button, Row, Col, Card } from "react-bootstrap";
import "./HeroSection.css";
import heroBg from "./assets/heroimg.jpg";
import buildVideo from "./assets/Build-Your-Ring2.mp4";


import img1 from "./assets/images/img1.jpg";
import img2 from "./assets/images/img2.jpg";
import img3 from "./assets/images/img3.jpg";
import img4 from "./assets/images/img4.jpg";
import img5 from "./assets/images/img5.jpg";
import img6 from "./assets/images/img6.jpg";
import img7 from "./assets/images/img7.jpg"

const images = [img1, img2, img3, img4, img5, img6,img7];

const HeroSection = () => {
  return (
    <>
      {/* HERO TOP */}
      <div
        className="hero-section d-flex align-items-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <Container>
          <Row className="justify-content-end">
            <Col md={6} className="text-end text-white">
              <h1 className="hero-title">Discover Timeless Elegance</h1>
              <p className="hero-subtitle">
                Explore our exclusive collection of engagement rings, wedding
                bands, and fine jewelry.
              </p>
              <Button variant="light" size="lg" className="hero-btn">
                Shop Now
              </Button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* BUILD YOUR RING */}
      <Container className="my-5">
        <h2 className="text-center mb-5 fw-bold">Build Your Ring</h2>

        {/* Row with Step 1 - Video - Step 2 */}
        <Row className="align-items-center justify-content-center text-center mb-5">
          {/* Step 1 */}
          <Col md={4}>
            <Card className="build-card border-0">
              <Card.Body>
                <Card.Title className="fs-3 fw-bold">
                  1. Choose Your Diamond
                </Card.Title>
                <Card.Text className="fs-5 text-muted">
                  Select from a wide range of certified diamonds, cut to
                  perfection.
                </Card.Text>
                <Button variant="light" size="lg"  >
                  Browse Diamonds
                </Button>
              </Card.Body>
            </Card>
          </Col>

          {/* Video Center */}
          <Col md={4} className="d-flex justify-content-center">
            <video
              src={buildVideo}
              autoPlay
              loop
              muted
              playsInline
              className="build-video-circle"
            />
          </Col>

          {/* Step 2 */}
          <Col md={4}>
            <Card className="build-card border-0">
              <Card.Body>
                <Card.Title className="fs-3 fw-bold">
                  2. Choose Your Setting
                </Card.Title>
                <Card.Text className="fs-5 text-muted">
                  Find the perfect setting style to complement your diamond.
                </Card.Text>
                <Button variant="light" size="lg">
                  Browse Settings
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
           <div style={{ backgroundColor: "black", padding: "30px 0" }}>
      <Container>
        <Row className="text-center">
          <Col>
            <h3 style={{ color: "white",fontSize: "20px" }}>FREE VIDEO CONSULTATIONS</h3>
          </Col>
          <Col>
            <h3 style={{ color: "white",fontSize: "20px"  }}>FREE <br /> SHIPPING</h3>
          </Col>
          <Col>
            <h3 style={{ color: "white",fontSize: "20px"  }}>30-DAY <br />RETURNS</h3>
          </Col>
          <Col>
            <h3 style={{ color: "white",fontSize: "20px"  }}>SECURE PAYMENTS</h3>
          </Col>
          <Col>
            <h3 style={{ color: "white",fontSize: "20px" }}>CONFLICT <br /> FREE</h3>
          </Col>
          <Col>
            <h3 style={{ color: "white",fontSize: "20px"  }}>FINANCING OPTIONS </h3>
          </Col>
          <Col>
            <h3 style={{ color: "white",fontSize: "20px"  }}>LIMITED WARRANTY</h3>
          </Col>
        </Row>
      </Container>
    </div>
      <div style={{ backgroundColor: "#f8f8f8", padding: "20px 0" }}>
        
      <Container>
    <h2
      className="text-center mb-4 "
      style={{ color: "#141414" }}>
      DISCOVER DIAMOND BY SHAPE
    </h2>
        <div className="d-flex flex-nowrap overflow-auto">
           
          {images.map((src, idx) => (
            <div
              key={idx}
              className="flex-shrink-0"
              style={{ minWidth: "200px", marginRight: "15px" }}
            >
              <img
                src={src}
                alt={`img-${idx}`}
                style={{
                  width: "100%",
                  height: "400px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />
            </div>
          ))}
        </div>
      </Container>
    </div>

  
    </>
  );
};

export default HeroSection;
