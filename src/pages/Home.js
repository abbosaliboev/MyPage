import { useState } from 'react';
import PortfolioImage from '../components/PortfolioImage';
import { Container, Row, Col, Modal } from 'react-bootstrap';
import avatar from '../assets/optimized/avatar.webp';
import cvEnglish from '../assets/CV_Abbos.pdf';
import { useLanguage } from '../context/LanguageContext';
import { tr, educationData, experienceData, globalProgramsText, activitiesData, certificatesText, honorsText } from '../i18n/data';

import certHackathon from '../assets/optimized/certi-hakhaton.webp';
import certTopikCamp from '../assets/optimized/certi-levelup.webp';
import certKLP from '../assets/optimized/certi-language.webp';
import certTopik from '../assets/optimized/certi-topik.webp';
import cert3D from '../assets/optimized/certi-3d.webp';
import certAdvisor from '../assets/optimized/certi-advisor.webp';
import certAIFluency from '../assets/optimized/certi-ai-fluence.webp';
import certClaude from '../assets/optimized/certi-claude.webp';
import certEKCAttendance from '../assets/optimized/certi-ekc2026-atten.webp';
import certEKCPresentation from '../assets/optimized/certi-ekc2026-present.webp';
import certSeoulGlobalCenter from '../assets/optimized/certi-seoul-global-center.webp';
import certEKCVolunteer from '../assets/optimized/certi-ekc2026-volunteerpng.webp';
import awardScholarship from '../assets/optimized/award-levelup.webp';
import awardAIProject2 from '../assets/optimized/award-2024-2.webp';
import awardAIProject from '../assets/optimized/award-2024-1.webp';
import awardSPEDGold from '../assets/optimized/award-sped.webp';
import awardICCASSilver from '../assets/optimized/iccas-silver-award.webp';
import mobiCarePoster from '../assets/optimized/mobicare-poster-ekc2026.webp';

import awardCapstone from '../assets/optimized/award-capstone-2026.webp';
import awardCEDC from '../assets/optimized/award-cedc-2026-silver.webp';
import certOasis from '../assets/optimized/certificate-oasis-6-2026.webp';

// File refs in same order as certificatesText
const certFiles = [certSeoulGlobalCenter, certEKCVolunteer, certEKCPresentation, certEKCAttendance, certClaude, certAIFluency, cert3D, certAdvisor, certHackathon, certTopik, certTopikCamp, certKLP];
// File refs in same order as honorsText
const honorFiles = [awardCEDC, certOasis, awardCapstone, awardICCASSilver, null, awardSPEDGold, awardScholarship, awardAIProject2, awardAIProject];
// File refs in same order as globalProgramsText (null where there's no poster/photo)
const globalProgramFiles = [null, mobiCarePoster, null];

const DocModal = ({ show, onHide, src, alt = 'Document' }) => (
  <Modal show={show} onHide={onHide} centered size="lg">
    <Modal.Body className="text-center p-2">
      {src && (
        <PortfolioImage
          src={src}
          alt={alt}
          sizes="(max-width: 991px) 80vw, 720px"
          loading="eager"
          style={{ width: '80%', maxWidth: 900, height: 'auto', display: 'block', margin: '0 auto' }}
        />
      )}
    </Modal.Body>
  </Modal>
);

const DocRow = ({ text, file, lang, onOpen }) => (
  <Row className="align-items-center mb-4">
    <Col md={2} xs={4} className="text-center">
      {file && (
        <button
          type="button"
          aria-label={tr(text.title, lang)}
          onClick={() => onOpen(file, tr(text.title, lang))}
          style={{ border: 0, padding: 0, background: 'transparent', maxWidth: 120, width: '100%' }}
        >
          <PortfolioImage
            src={file}
            thumbnail
            alt={tr(text.title, lang)}
            style={{ width: '100%', height: 'auto', borderRadius: 8, display: 'block' }}
          />
          {file === certOasis && (
            <span className="d-block text-muted mt-1" style={{ fontSize: '0.75rem' }}>
              {tr({ en: 'OASIS-6 completion certificate', ko: 'OASIS-6 이수증', ru: 'Сертификат OASIS-6', uz: 'OASIS-6 bitirganlik sertifikati' }, lang)}
            </span>
          )}
        </button>
      )}
    </Col>
    <Col md={10} xs={8}>
      <h5 className="mb-1"><strong>{tr(text.title, lang)}</strong></h5>
      {(text.org || text.date) && (
        <p className="mb-1">
          {text.org && <em>{tr(text.org, lang)}</em>}
          {text.org && text.date ? ' · ' : ''}
          {tr(text.date, lang)}
        </p>
      )}
      {text.note && (
        <p className="text-muted" style={{ fontSize: '0.9rem' }}
          dangerouslySetInnerHTML={{ __html: tr(text.note, lang) }}
        />
      )}
    </Col>
  </Row>
);

const GlobalProgramRow = ({ item, image, lang, labels, onOpen }) => (
  <div className="mb-4">
    <h5 className="mb-1"><strong>{tr(item.title, lang)}</strong></h5>
    <p className="mb-1"><em>{tr(item.location, lang)}</em> · {tr(item.date, lang)}</p>
    {item.role && (
      <p className="mb-1 text-muted" style={{ fontSize: '0.9rem' }}><strong>{labels.role}:</strong> {tr(item.role, lang)}</p>
    )}
    {item.award && (
      <p className="mb-1"><strong>{labels.award}:</strong> <span className="fw-bold text-success">{tr(item.award, lang)}</span></p>
    )}
    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{tr(item.description, lang)}</p>
    <p className="mb-0 d-flex justify-content-between align-items-center flex-wrap">
      {item.link ? (
        <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-primary text-decoration-none">
          {labels.viewProject}
        </a>
      ) : <span />}
      {image && (
        <a href="#!" onClick={(e) => { e.preventDefault(); onOpen(image, tr(item.title, lang)); }} className="text-primary text-decoration-none">
          {labels.viewPoster}
        </a>
      )}
    </p>
  </div>
);

const Home = () => {
  const { language, t } = useLanguage();
  const [show, setShow] = useState(false);
  const [active, setActive] = useState({ src: null, alt: '' });
  const open = (src, alt) => { setActive({ src, alt }); setShow(true); };
  const close = () => setShow(false);

  return (
    <Container className="my-5" id="home">
      <Row className="align-items-center">
        {/* Avatar + Intro */}
        <Col md={4} className="text-center mb-4 mb-md-0">
          <PortfolioImage
            src={avatar}
            loading="eager"
            fetchPriority="high"
            sizes="200px"
            alt="Abbos Aliboev"
            style={{ maxWidth: 200, width: '100%', height: 'auto' }}
          />
          <p className="mt-3 mb-0"><a href="mailto:t-autosim@topcore.co.kr">t-autosim@topcore.co.kr</a></p>
          <p className="mb-0">ali@chungbuk.ac.kr</p>
          <p className="mb-0">abbosaliboyev7@gmail.com</p>
        </Col>

        <Col md={8}>
          <h1><strong>Abbos Aliboev</strong></h1>
          <p>{t.home.intro}</p>
          <div className="d-flex gap-2 flex-wrap">
            <a href={cvEnglish} download="Abbos_Aliboev_CV.pdf" target="_blank" rel="noreferrer" className="btn btn-outline-dark btn-sm">
              {t.home.downloadCV}
            </a>
          </div>
        </Col>

        {/* Education & Experience */}
        <Col md={12}>
          <Row className="mt-5">
            <Col md={6}>
              <h2 className="mb-4">{t.home.education}</h2>
              <ul className="list-unstyled">
                {educationData.map((ed, i) => (
                  <li key={`edu-${i}`} className="mb-3">
                    <h5 className="mb-1"><strong>{tr(ed.title, language)}</strong></h5>
                    <p className="mb-1">{tr(ed.date, language)}</p>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}
                      dangerouslySetInnerHTML={{ __html: tr(ed.note, language) }}
                    />
                  </li>
                ))}
              </ul>
            </Col>

            <Col md={6}>
              <h2 className="mb-4">{t.home.experience}</h2>
              <ul className="list-unstyled">
                {experienceData.map((e, i) => (
                  <li key={`exp-${i}`} className="mb-3">
                    <h5 className="mb-1"><strong>{tr(e.title, language)}</strong></h5>
                    <p className="mb-1">{tr(e.org, language)}</p>
                    <p className="mb-1"><em>{tr(e.date, language)}</em></p>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}
                      dangerouslySetInnerHTML={{ __html: tr(e.note, language) }}
                    />
                  </li>
                ))}
              </ul>
            </Col>
          </Row>
        </Col>

        {/* International Programs */}
        <Col md={12}>
          <h2 className="mt-5 mb-4">{t.home.globalPrograms}</h2>
          {globalProgramsText.map((item, i) => (
            <GlobalProgramRow key={`global-${i}`} item={item} image={globalProgramFiles[i]} lang={language} labels={t.labels} onOpen={open} />
          ))}
        </Col>

        {/* Activities */}
        <Col md={12}>
          <h2 className="mt-5 mb-4">{t.home.activities}</h2>
          <ul className="list-unstyled">
            {activitiesData.map((a, i) => (
              <li key={`act-${i}`} className="mb-3">
                <h5 className="mb-1"><strong>{tr(a.title, language)}</strong></h5>
                <p className="mb-0"><em>{tr(a.role, language)}</em></p>
                {a.org && <p className="mb-0 text-muted" style={{ fontSize: '0.9rem' }}>{tr(a.org, language)}</p>}
                <p className="mb-0 text-muted" style={{ fontSize: '0.9rem' }}>{tr(a.date, language)}</p>
              </li>
            ))}
          </ul>
        </Col>

        {/* Honors & Awards */}
        <Col md={12}>
          <h2 className="mt-5">{t.home.honors}</h2>
          {honorsText.map((item, i) => (
            <DocRow key={`honor-${i}`} text={item} file={honorFiles[i]} lang={language} onOpen={open} />
          ))}
        </Col>
      </Row>

      {/* Certificates */}
      <Col md={12}>
        <h2 className="mt-5">{t.home.certificates}</h2>
        {certificatesText.map((item, i) => (
          <DocRow key={`cert-${i}`} text={item} file={certFiles[i]} lang={language} onOpen={open} />
        ))}
      </Col>

      <DocModal show={show} onHide={close} src={active.src} alt={active.alt} />
    </Container>
  );
};

export default Home;
