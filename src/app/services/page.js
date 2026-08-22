import Reveal from '@/components/Reveal';
import Button from '@/components/Button';

export const metadata = {
  title: '사업/서비스',
  description:
    'Clinical GPT SaaS, METORY S24 Enterprise, RWE Analytics — 임상시험 전 과정을 잇는 나눔스페이스의 AI 플랫폼을 소개합니다.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Our Services</span>
          <h1>
            임상시험 전 과정을 잇는
            <br />
            3가지 AI 플랫폼
          </h1>
          <p>
            문서 작성부터 다기관 운영, 실사용 데이터 분석까지 — 나눔스페이스는 임상시험의 모든
            단계를 AI로 연결합니다.
          </p>
        </div>
      </section>

      <section id="clinical-gpt">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <Reveal>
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
              <span className="step-tag">
                <span className="step-tag__index">01</span>SERVICE
              </span>
              <span className="badge">SaaS</span>
              <h2 style={{ marginTop: 'var(--space-4)' }}>Clinical GPT SaaS</h2>
              <p style={{ marginTop: 'var(--space-4)', fontSize: 'var(--font-size-md)' }}>
                생성형 AI로 임상시험계획서(IRB 문서), 임상시험 보고서 등 방대한 문서 작업을
                자동화하고, 임상 데이터에 대한 질의응답을 지원하는 SaaS 플랫폼입니다.
              </p>
            </Reveal>
            <Reveal className="card">
              <h4>핵심 기능</h4>
              <ul
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-3)',
                  marginTop: 'var(--space-4)',
                  fontSize: 'var(--font-size-sm)',
                }}
              >
                <li>• 임상시험 문서 초안 자동 생성</li>
                <li>• 임상 데이터 기반 질의응답(RAG)</li>
                <li>• 다국어 임상 문서 번역·요약</li>
                <li>• 감사 추적이 가능한 문서 버전 관리</li>
              </ul>
              <h4 style={{ marginTop: 'var(--space-8)' }}>대상 고객</h4>
              <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--font-size-sm)' }}>
                제약사 임상개발팀, CRO, 임상시험 문서 작성 담당 부서
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="metory-s24" className="section-alt">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <Reveal className="card" style={{ order: 2 }}>
              <h4>핵심 기능</h4>
              <ul
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-3)',
                  marginTop: 'var(--space-4)',
                  fontSize: 'var(--font-size-sm)',
                }}
              >
                <li>• 다기관 임상시험 실시간 모니터링</li>
                <li>• 임상시험 대상자(subject) 통합 관리</li>
                <li>• 이상반응(AE) 보고 및 알림 자동화</li>
                <li>• 기관별 진행률·품질 대시보드</li>
              </ul>
              <h4 style={{ marginTop: 'var(--space-8)' }}>대상 고객</h4>
              <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--font-size-sm)' }}>
                다기관 임상시험을 운영하는 제약사, 대학병원, 임상시험센터
              </p>
            </Reveal>
            <Reveal style={{ order: 1 }}>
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
              <span className="step-tag">
                <span className="step-tag__index">02</span>SERVICE
              </span>
              <span className="badge">Enterprise</span>
              <h2 style={{ marginTop: 'var(--space-4)' }}>METORY S24 Enterprise</h2>
              <p style={{ marginTop: 'var(--space-4)', fontSize: 'var(--font-size-md)' }}>
                여러 임상시험기관에서 동시에 진행되는 임상시험을 하나의 대시보드에서 실시간으로
                관리할 수 있는 통합 운영 플랫폼입니다.
              </p>
            </Reveal>
          </div>

          <Reveal as="div" style={{ marginTop: 'var(--space-12)' }}>
            <div className="monitor-preview">
              <div className="monitor-preview__bar">
                <span className="monitor-preview__dot"></span>
                <span className="monitor-preview__dot"></span>
                <span className="monitor-preview__dot"></span>
                <span className="monitor-preview__title">
                  METORY S24 · 기관별 실시간 모니터링 (예시 화면)
                </span>
              </div>
              <div className="monitor-preview__row">
                <span className="monitor-preview__site">서울 A병원 · 3상 임상시험</span>
                <span className="status-badge status-badge-good">양호</span>
              </div>
              <div className="monitor-preview__row">
                <span className="monitor-preview__site">부산 B의료원 · 2상 임상시험</span>
                <span className="status-badge status-badge-caution">주의</span>
              </div>
              <div className="monitor-preview__row">
                <span className="monitor-preview__site">대구 C대학병원 · 3상 임상시험</span>
                <span className="status-badge status-badge-warning">미흡</span>
              </div>
              <div className="monitor-preview__row">
                <span className="monitor-preview__site">인천 D센터 · 이상반응 보고</span>
                <span className="status-badge status-badge-critical">심각</span>
              </div>
            </div>
            <p className="form-note" style={{ marginTop: 'var(--space-4)' }}>
              * 실제 화면이 아닌, 기능을 설명하기 위한 예시 목업입니다.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="rwe-analytics">
        <div className="container">
          <div className="grid grid-2" style={{ alignItems: 'center' }}>
            <Reveal>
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
              <span className="step-tag">
                <span className="step-tag__index">03</span>SERVICE
              </span>
              <span className="badge">Analytics</span>
              <h2 style={{ marginTop: 'var(--space-4)' }}>RWE Analytics</h2>
              <p style={{ marginTop: 'var(--space-4)', fontSize: 'var(--font-size-md)' }}>
                실사용 데이터(Real-World Evidence)를 수집·정제하고, 통계 분석을 통해 신약개발과
                시장진입 전략에 활용할 수 있는 근거중심 인사이트로 전환합니다.
              </p>
            </Reveal>
            <Reveal className="card">
              <h4>핵심 기능</h4>
              <ul
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-3)',
                  marginTop: 'var(--space-4)',
                  fontSize: 'var(--font-size-sm)',
                }}
              >
                <li>• 다기관 실사용 데이터 통합·정제</li>
                <li>• 통계·역학 분석 리포트 생성</li>
                <li>• 허가 후 안전성 평가(PMS) 지원</li>
                <li>• 맞춤형 데이터 시각화 대시보드</li>
              </ul>
              <h4 style={{ marginTop: 'var(--space-8)' }}>대상 고객</h4>
              <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--font-size-sm)' }}>
                제약사 RWE/시장접근 부서, 의료기관 연구소, 정책 연구기관
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <Reveal as="div" className="section-header align-center">
            <span className="eyebrow">How It Connects</span>
            <h2>임상시험 라이프사이클을 잇는 3가지 서비스</h2>
          </Reveal>
          <Reveal as="div" className="gradient-panel">
            <div className="gradient-panel__grid">
              <div className="gradient-panel__card">
                <span className="step-tag">
                  <span className="step-tag__index">01</span>DESIGN
                </span>
                <div className="card__icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M6 4h9l5 5v11a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path d="M15 4v5h5" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </div>
                <h3>Clinical GPT SaaS</h3>
                <p>시험 설계 · 문서화</p>
              </div>
              <div className="gradient-panel__card">
                <span className="step-tag">
                  <span className="step-tag__index">02</span>EXECUTE
                </span>
                <div className="card__icon">
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
                    <path
                      d="M4 12h3M17 12h3M12 4v3M12 17v3M6.3 6.3l2.1 2.1M15.6 15.6l2.1 2.1M17.7 6.3l-2.1 2.1M8.4 15.6l-2.1 2.1"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3>METORY S24</h3>
                <p>다기관 실행 · 모니터링</p>
              </div>
              <div className="gradient-panel__card">
                <span className="step-tag">
                  <span className="step-tag__index">03</span>EVIDENCE
                </span>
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
                <p>근거 창출 · 활용</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal as="div" className="cta-band">
            <h2>우리 임상시험에 맞는 플랫폼이 궁금하신가요?</h2>
            <p>서비스 도입 상담부터 파일럿 운영까지, 나눔스페이스 팀이 함께합니다.</p>
            <Button href="/careers#contact-form">문의하기</Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
