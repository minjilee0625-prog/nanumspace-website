import Reveal from '@/components/Reveal';
import Stat from '@/components/Stat';
import Button from '@/components/Button';
import HeroVisual from '@/components/HeroVisual';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__background" aria-hidden="true">
          <HeroVisual />
        </div>
        <div className="container">
          <Reveal className="hero__content">
            <span className="eyebrow">AI-Powered Clinical Research</span>
            <h1>
              디지털 기술과 의학 전문성으로
              <br />
              임상시험의 미래를 설계합니다.
            </h1>
            <p>
              나눔스페이스는 AI와 데이터 과학을 임상시험 전 과정에 통합해, 더 빠르고 정확한
              신약개발을 지원하는 차세대 임상시험 혁신기업입니다.
            </p>
            <div className="btn-group">
              <Button href="/services">서비스 알아보기</Button>
              <Button href="/careers#contact-form" variant="secondary">
                문의하기
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-alt">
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

      <section>
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Our Services</span>
            <h2>
              임상시험 전 과정을 잇는
              <br />
              3가지 AI 플랫폼
            </h2>
          </Reveal>
          <div className="grid grid-3">
            <Reveal className="card is-interactive">
              <div className="card__icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 3v3M12 18v3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M3 12h3M18 12h3M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <h3>Clinical GPT SaaS</h3>
              <p>임상시험 문서 작성과 데이터 분석을 지원하는 생성형 AI 플랫폼입니다.</p>
              <Button href="/services#clinical-gpt" variant="text" className="card__link">
                자세히 보기
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
            </Reveal>
            <Reveal className="card is-interactive">
              <div className="card__icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 21s-7-4.6-7-10a7 7 0 0 1 14 0c0 5.4-7 10-7 10z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle cx="12" cy="11" r="2.4" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <h3>METORY S24 Enterprise</h3>
              <p>다기관 임상시험을 실시간으로 관리하는 통합 운영 플랫폼입니다.</p>
              <Button href="/services#metory-s24" variant="text" className="card__link">
                자세히 보기
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
            </Reveal>
            <Reveal className="card is-interactive">
              <div className="card__icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M4 19V9M10 19V5M16 19v-7M20 19H4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3>RWE Analytics</h3>
              <p>실사용 데이터(RWE)를 근거중심 인사이트로 전환하는 분석 솔루션입니다.</p>
              <Button href="/services#rwe-analytics" variant="text" className="card__link">
                자세히 보기
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <Reveal>
              <span className="eyebrow">About Us</span>
              <h2>2022년 설립, AI 기반 임상시험 혁신을 향해</h2>
              <p style={{ margin: 'var(--space-6) 0 var(--space-8)', fontSize: 'var(--font-size-md)' }}>
                나눔스페이스는 임상시험 전문 인력과 데이터 과학자가 함께 만든 조직으로, AI와 데이터
                과학으로 신약개발의 미래를 설계한다는 비전 아래 글로벌 헬스케어 혁신을 이끌어가고
                있습니다.
              </p>
              <Button href="/about" variant="secondary">
                회사소개 더 보기
              </Button>
            </Reveal>
            <Reveal>
              <div className="card">
                <span className="badge">Mission</span>
                <h3 style={{ marginTop: 'var(--space-4)' }}>
                  AI와 데이터 과학으로
                  <br />
                  신약개발의 미래를 설계합니다
                </h3>
                <p style={{ marginTop: 'var(--space-4)' }}>
                  임상 데이터, 의학 전문성, 인공지능 기술을 하나로 연결해 신약개발 전 과정의 효율과
                  신뢰성을 높입니다.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal as="div" className="section-header align-center">
            <span className="eyebrow">Trusted Partners</span>
            <h2>제약사와 의료기관이 신뢰하는 파트너</h2>
          </Reveal>
          <Reveal as="div" className="logo-wall">
            <div className="logo-chip">Partner Pharma A</div>
            <div className="logo-chip">Partner Pharma B</div>
            <div className="logo-chip">University Hospital C</div>
            <div className="logo-chip">Medical Center D</div>
            <div className="logo-chip">Research Institute E</div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal as="div" className="cta-band">
            <h2>함께할 동료와 파트너를 기다립니다</h2>
            <p>나눔스페이스의 임상시험 혁신 여정에 합류하거나, 서비스에 대해 문의해보세요.</p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <Button href="/careers">채용 정보 보기</Button>
              <Button href="/careers#contact-form" variant="secondary">
                문의하기
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
