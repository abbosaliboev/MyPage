import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Container, Row, Col } from 'react-bootstrap';
import PortfolioImage from '../components/PortfolioImage';
import Img1 from '../assets/optimized/logo192.webp';
import Img2 from '../assets/optimized/logo192.webp';
import Img3 from '../assets/optimized/logo192.webp';
import Img4 from '../assets/optimized/logo192.webp';

const Gallery = () => {
  const { t } = useLanguage();
  return (
    <Container className="my-5" id="gallery">
      <h2 className="mb-4 text-center">{t.blog.gallery}</h2>
      <Row className="g-3">
        <Col xs={12} md={6} className="text-center">
          <PortfolioImage
            src={Img1}
            alt="React"
            sizes="300px"
            className="d-block mx-auto rounded"
            style={{ maxWidth: '300px', height: 'auto' }}
          />
        </Col>
        <Col xs={12} md={6} className="text-center">
          <PortfolioImage
            src={Img2}
            alt="React"
            sizes="300px"
            className="d-block mx-auto rounded"
            style={{ maxWidth: '300px', height: 'auto' }}
          />
        </Col>
        <Col xs={12} md={6} className="text-center">
          <PortfolioImage
            src={Img3}
            alt="React"
            sizes="300px"
            className="d-block mx-auto rounded"
            style={{ maxWidth: '300px', height: 'auto' }}
          />
        </Col>
        <Col xs={12} md={6} className="text-center">
          <PortfolioImage
            src={Img4}
            alt="React"
            sizes="300px"
            className="d-block mx-auto rounded"
            style={{ maxWidth: '300px', height: 'auto' }}
          />
        </Col>
      </Row>
    </Container>
  );
};

export default Gallery;