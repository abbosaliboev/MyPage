import { Container, Row, Col } from 'react-bootstrap';
import PortfolioImage from '../components/PortfolioImage';
import ProfileImg from '../assets/optimized/my-photo.webp';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <Container className="my-5" id="about">
      <h2 className="mb-4">{t.about.title}</h2>
      <Row className="mb-5 align-items-center">
        <Col md={4}>
          <PortfolioImage src={ProfileImg} alt="Abbos Aliboev" className="img-fluid rounded" sizes="(max-width: 767px) 100vw, 400px" loading="eager" />
        </Col>
        <Col md={8}>
          <p dangerouslySetInnerHTML={{ __html: t.about.p1 }} />
          <p dangerouslySetInnerHTML={{ __html: t.about.p2 }} />
          <p dangerouslySetInnerHTML={{ __html: t.about.p3 }} />
        </Col>
      </Row>
    </Container>
  );
};

export default About;
