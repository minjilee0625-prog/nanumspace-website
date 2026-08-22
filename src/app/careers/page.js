import Reveal from '@/components/Reveal';
import Accordion from '@/components/Accordion';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: '채용/문의',
  description: '나눔스페이스의 채용 프로세스와 인재상, 문의 방법을 안내합니다.',
};

const PROCESS = [
  { step: 'STEP 1', title: '서류 지원', desc: '채용 포지션에 맞는 이력서와 포트폴리오를 제출합니다.' },
  { step: 'STEP 2', title: '서류 검토', desc: '담당 부서와 인사팀이 함께 서류를 검토합니다.' },
  { step: 'STEP 3', title: '실무/임원 면접', desc: '직무 역량과 조직 적합성을 함께 이야기 나눕니다.' },
  { step: 'STEP 4', title: '최종 합격 및 처우 협의', desc: '합격자를 대상으로 처우를 협의하고 입사일을 조율합니다.' },
];

const POSITIONS = [
  { title: '임상 데이터 분석가', team: '데이터분석팀 · 경력 무관' },
  { title: '임상시험 운영 매니저(CRA)', team: '임상운영팀 · 경력 3년 이상' },
  { title: 'AI 플랫폼 프론트엔드 개발자', team: '제품개발팀 · 경력 무관' },
];

const FAQ_ITEMS = [
  {
    question: '채용 지원은 어떻게 하나요?',
    answer: '아래 문의 폼에 지원 포지션과 이력서 링크를 남겨주시면 담당자가 안내드립니다.',
  },
  {
    question: '재택근무나 하이브리드 근무가 가능한가요?',
    answer: '직무 특성에 따라 하이브리드 근무를 운영하고 있습니다. 자세한 사항은 부서별로 안내드립니다.',
  },
  {
    question: '파트너십/사업 제휴 문의는 어디로 하면 되나요?',
    answer: "아래 문의 폼에서 '문의유형'을 파트너십/사업제휴로 선택해 남겨주시면 담당팀이 연락드립니다.",
  },
];

export default function CareersPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Careers &amp; Contact</span>
          <h1>
            임상시험의 미래를
            <br />
            함께 설계할 동료를 찾습니다
          </h1>
          <p>
            데이터, 의학, 기술이 만나는 곳에서 헬스케어 혁신을 만들어갈 동료와 파트너를 기다립니다.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Hiring Process</span>
            <h2>채용 프로세스</h2>
          </Reveal>
          <Reveal as="div" className="timeline">
            {PROCESS.map((item) => (
              <div className="timeline__item" key={item.step}>
                <div className="timeline__year">{item.step}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-alt">
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">Open Positions</span>
            <h2>현재 채용 중인 포지션</h2>
          </Reveal>
          <Reveal as="div" className="grid grid-3">
            {POSITIONS.map((position) => (
              <div className="card" key={position.title}>
                <span className="badge">상시채용</span>
                <h4 style={{ marginTop: 'var(--space-4)' }}>{position.title}</h4>
                <p style={{ marginTop: 'var(--space-3)' }}>{position.team}</p>
              </div>
            ))}
          </Reveal>
          <p className="form-note" style={{ marginTop: 'var(--space-8)' }}>
            * 실제 채용 공고와 상세 요건은 채용 사이트 링크로 교체해 주세요.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal as="div" className="section-header">
            <span className="eyebrow">FAQ</span>
            <h2>자주 묻는 질문</h2>
          </Reveal>
          <Reveal as="div">
            <Accordion items={FAQ_ITEMS} />
          </Reveal>
        </div>
      </section>

      <section id="contact" className="contact-panel">
        <div className="container">
          <div className="grid grid-2" style={{ gap: 'var(--space-12)' }}>
            <Reveal>
              <span className="eyebrow">Contact</span>
              <h2>문의하기</h2>
              <p style={{ margin: 'var(--space-4) 0 var(--space-8)', fontSize: 'var(--font-size-md)' }}>
                서비스 도입, 채용, 파트너십 등 어떤 문의든 남겨주시면 빠르게 답변드립니다.
              </p>
              <div className="contact-list">
                <div className="contact-list__item">
                  <span className="contact-list__icon">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                  <div>
                    <h4>이메일</h4>
                    <p>contact@nanumspace.com</p>
                  </div>
                </div>
                <div className="contact-list__item">
                  <span className="contact-list__icon">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 21s-7-4.6-7-10a7 7 0 0 1 14 0c0 5.4-7 10-7 10z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                      />
                      <circle cx="12" cy="11" r="2.4" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </span>
                  <div>
                    <h4>오시는 길</h4>
                    <p>서울특별시 (상세 주소는 실제 정보로 교체해 주세요)</p>
                  </div>
                </div>
                <div className="contact-list__item">
                  <span className="contact-list__icon">
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div>
                    <h4>업무 시간</h4>
                    <p>평일 09:00 – 18:00 (주말/공휴일 휴무)</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
