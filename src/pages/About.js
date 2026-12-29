import { Container, Row, Col } from 'react-bootstrap';
import PortfolioImage from '../components/PortfolioImage';
import FocusTags from '../components/FocusTags';
import ProfileImg from '../assets/optimized/my-photo.webp';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <Container className="my-5" id="about">
      <p className="section-eyebrow">{t.focus.eyebrow}</p>
      <h2 className="mb-4">{t.about.title}</h2>
      <Row className="mb-5 align-items-center">
        <Col md={4}>
          <PortfolioImage
            src={ProfileImg}
            alt="Abbos Aliboev"
            className="img-fluid rounded"
            sizes="(min-width: 1400px) 416px, (min-width: 1200px) 356px, (min-width: 992px) 296px, (min-width: 768px) 216px, (min-width: 576px) 516px, calc(100vw - 24px)"
            loading="eager"
            fetchPriority="high"
          />
        </Col>
        <Col md={8}>
          <FocusTags />
          <p dangerouslySetInnerHTML={{ __html: t.about.p1 }} />
          <p dangerouslySetInnerHTML={{ __html: t.about.p2 }} />
          <p dangerouslySetInnerHTML={{ __html: t.about.p3 }} />
        </Col>
      </Row>
    </Container>
  );
};

export default About;
