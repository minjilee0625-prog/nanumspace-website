import Reveal from '@/components/Reveal';
import Stat from '@/components/Stat';

export const metadata = {
  title: '회사소개',
  description: '나눔스페이스의 미션과 비전, 연혁, 조직 구조와 파트너십을 소개합니다.',
};

const DEPARTMENTS = [
  { name: '경영지원', desc: '전략 수립과 조직 운영을 총괄합니다.' },
  { name: '임상운영', desc: '다기관 임상시험의 전 과정을 관리합니다.' },
  { name: '데이터분석', desc: '임상·실사용 데이터를 분석해 인사이트를 도출합니다.' },
  { name: '임상약물감시', desc: '약물 안전성 모니터링과 이상반응 평가를 수행합니다.' },
  { name: '의학전략', desc: '임상시험 설계와 의학적 자문을 담당합니다.' },
  { name: '규제/품질관리', desc: '규제 대응과 품질 기준 준수를 관리합니다.' },
  { name: '제품개발', desc: 'Clinical GPT, METORY S24 등 AI 플랫폼을 개발합니다.' },
  { name: '파트너십/사업개발', desc: '제약사·의료기관과의 협력을 확대합니다.' },
  { name: '인사/피플팀', desc: '구성원의 성장과 조직문화를 지원합니다.' },
];

const TIMELINE = [
  { year: '2022', title: '나눔스페이스 설립', desc: '임상시험 전문 인력과 데이터 과학자가 모여 AI 기반 임상시험 솔루션 개발을 시작했습니다.' },
  { year: '2023', title: 'Clinical GPT SaaS 출시', desc: '생성형 AI로 임상시험 문서 작성과 데이터 분석을 지원하는 첫 플랫폼을 선보였습니다.' },
  { year: '2024', title: 'METORY S24 Enterprise 정식 출시', desc: '다기관 임상시험을 실시간으로 관리하는 통합 운영 플랫폼으로 서비스를 확장했습니다.' },
  { year: '2025', title: 'RWE Analytics 플랫폼 런칭', desc: '실사용 데이터를 근거 중심 인사이트로 전환하는 분석 서비스를 추가했습니다.' },
  { year: '2026', title: '26개 파트너사, 61건의 프로젝트 운영', desc: '제약사와 의료기관 파트너십을 확대하며 글로벌 헬스케어 혁신을 이어가고 있습니다.' },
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

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>
            임상 데이터와 AI, 의학 전문성을
            <br />
            하나로 연결합니다
          </h1>
          <p>
            나눔스페이스는 임상시험 전문 인력과 데이터 과학자가 함께 설립한 조직으로, 디지털
            기술과 의학 전문성을 통합해 글로벌 헬스케어 혁신을 이끌고 있습니다.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid grid-2">
            <Reveal className="card">
              <span className="badge">Mission</span>
              <h3 style={{ marginTop: 'var(--space-4)' }}>
                AI와 데이터 과학으로
                <br />
                신약개발의 미래를 설계합니다
              </h3>
              <p style={{ marginTop: 'var(--space-4)' }}>
                임상 데이터, 의학 전문성, 인공지능 기술을 하나로 연결해 신약개발 전 과정의 효율과
                신뢰성을 높이는 것이 나눔스페이스의 존재 이유입니다.
              </p>
            </Reveal>
            <Reveal className="card">
              <span className="badge">Vision</span>
              <h3 style={{ marginTop: 'var(--space-4)' }}>
                AI 기반 임상시험 혁신의
                <br />
                글로벌 No.1을 지향합니다
              </h3>
              <p style={{ marginTop: 'var(--space-4)' }}>
                국내를 넘어 전세계 제약사와 의료기관이 신뢰하는 임상시험 파트너로서, 데이터 기반
                의사결정이 표준이 되는 임상 생태계를 만들어갑니다.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Our Journey</span>
            <h2>주요 연혁</h2>
            <p>2022년 설립 이후 임상시험 전 과정을 지원하는 AI 플랫폼을 확장해왔습니다.</p>
          </Reveal>
          <Reveal as="div" className="timeline">
            {TIMELINE.map((item) => (
              <div className="timeline__item" key={item.year}>
                <div className="timeline__year">{item.year}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </Reveal>
          <p className="form-note" style={{ marginTop: 'var(--space-8)' }}>
            * 연혁의 구체적 일정은 실제 회사 자료로 교체해 주세요. 현재는 공개된 정보를 바탕으로
            재구성한 예시입니다.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Organization</span>
            <h2>전문성으로 연결된 9개 부서</h2>
          </Reveal>
          <Reveal as="div" className="grid grid-3">
            {DEPARTMENTS.map((dept) => (
              <div className="card" key={dept.name}>
                <h4>{dept.name}</h4>
                <p>{dept.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <Reveal as="div" className="section-header align-center">
            <span className="eyebrow">Partnerships</span>
            <h2>제약사와 의료기관이 신뢰하는 파트너</h2>
          </Reveal>
          <Reveal as="div" className="logo-wall">
            {PARTNERS.map((name) => (
              <div className="logo-chip" key={name}>
                {name}
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="stat-band">
            <Reveal>
              <Stat to={61} suffix="+" label="진행 중인 프로젝트" />
            </Reveal>
            <Reveal>
              <Stat to={49} suffix="+" label="완료 프로젝트" />
            </Reveal>
            <Reveal>
              <Stat to={26} suffix="+" label="파트너사" />
            </Reveal>
            <Reveal>
              <Stat to={9} label="전문 부서" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
