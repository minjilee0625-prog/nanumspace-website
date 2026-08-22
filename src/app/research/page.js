import Reveal from '@/components/Reveal';
import Stat from '@/components/Stat';
import Button from '@/components/Button';

export const metadata = {
  title: '연구/실적',
  description: '나눔스페이스의 임상시험 프로젝트 실적과 파트너십, 대표 사례를 소개합니다.',
};

const PROJECTS = [
  {
    tag: '임상시험 운영',
    title: '다기관 3상 임상시험 통합 관리',
    desc: 'METORY S24로 국내 여러 임상시험기관의 진행 현황과 이상반응 보고를 실시간 모니터링했습니다.',
  },
  {
    tag: 'RWE 분석',
    title: '희귀질환 레지스트리 데이터 분석',
    desc: '장기 추적 데이터를 정제·분석해 치료 효과에 대한 실사용 근거를 도출했습니다.',
  },
  {
    tag: 'AI 문서화',
    title: '임상시험계획서 작성 자동화',
    desc: 'Clinical GPT를 도입해 문서 초안 작성 시간을 단축하고 검토 효율을 높였습니다.',
  },
];

const PARTNERS = [
  'Partner Pharma A',
  'Partner Pharma B',
  'Partner Pharma C',
  'University Hospital D',
  'Medical Center E',
  'Research Institute F',
  'Biotech G',
  'National Hospital H',
  'Health Alliance I',
  'CRO Partner J',
];

export default function ResearchPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Research &amp; Track Record</span>
          <h1>
            데이터로 증명하는
            <br />
            임상시험 운영 역량
          </h1>
          <p>
            설립 이후 축적한 프로젝트 경험과 파트너십은 나눔스페이스가 신뢰할 수 있는 임상시험
            파트너임을 보여줍니다.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="stat-band">
            <Reveal>
              <Stat to={61} suffix="+" percent={88} label="진행 중인 프로젝트" />
            </Reveal>
            <Reveal>
              <Stat to={49} suffix="+" percent={72} label="완료 프로젝트" />
            </Reveal>
            <Reveal>
              <Stat to={26} suffix="+" percent={60} label="파트너사" />
            </Reveal>
            <Reveal>
              <Stat to={9} percent={45} label="전문 부서" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Project Highlights</span>
            <h2>대표 프로젝트 유형</h2>
            <p>실제 프로젝트명은 비밀유지계약(NDA)에 따라 비공개이며, 대표 사례 유형을 소개합니다.</p>
          </Reveal>
          <div className="grid grid-3">
            {PROJECTS.map((project) => (
              <Reveal className="card is-interactive" key={project.title}>
                <span className="badge badge-muted">{project.tag}</span>
                <h4 style={{ marginTop: 'var(--space-4)' }}>{project.title}</h4>
                <p style={{ marginTop: 'var(--space-3)' }}>{project.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal as="div" className="section-header align-center">
            <span className="eyebrow">Partners</span>
            <h2>함께하는 파트너사</h2>
          </Reveal>
          <Reveal as="div" className="logo-wall">
            {PARTNERS.map((name) => (
              <div className="logo-chip" key={name}>
                {name}
              </div>
            ))}
          </Reveal>
          <p className="form-note" style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
            * 실제 파트너사 로고와 프로젝트 사례는 확보되는 즉시 이 자리에 교체해 주세요.
          </p>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <Reveal as="div" className="cta-band">
            <h2>더 자세한 실적 자료가 필요하신가요?</h2>
            <p>프로젝트 사례집, 파트너십 제안서 등 상세 자료를 요청해보세요.</p>
            <Button href="/careers#contact-form">문의하기</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
