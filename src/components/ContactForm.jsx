'use client';

import { useRef } from 'react';
import Button from './Button';

export default function ContactForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const typeRef = useRef(null);
  const messageRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();
    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const type = typeRef.current.value;
    const message = messageRef.current.value.trim();

    const body = `이름: ${name}\n이메일: ${email}\n문의유형: ${type}\n\n${message}`;
    const mailto =
      'mailto:contact@nanumspace.com?subject=' +
      encodeURIComponent('[웹사이트 문의] ' + type) +
      '&body=' +
      encodeURIComponent(body);

    window.location.href = mailto;
  }

  return (
    <form id="contact-form" className="card reveal" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="cf-name">이름</label>
          <input id="cf-name" ref={nameRef} type="text" required autoComplete="name" />
        </div>
        <div className="form-field">
          <label htmlFor="cf-email">이메일</label>
          <input id="cf-email" ref={emailRef} type="email" required autoComplete="email" />
        </div>
        <div className="form-field is-full">
          <label htmlFor="cf-type">문의유형</label>
          <select id="cf-type" ref={typeRef} required defaultValue="서비스 도입">
            <option value="서비스 도입">서비스 도입</option>
            <option value="채용 문의">채용 문의</option>
            <option value="파트너십/사업제휴">파트너십/사업제휴</option>
            <option value="기타">기타</option>
          </select>
        </div>
        <div className="form-field is-full">
          <label htmlFor="cf-message">문의 내용</label>
          <textarea id="cf-message" ref={messageRef} required />
        </div>
        <div className="form-field is-full">
          <label className="form-checkbox">
            <input type="checkbox" required />
            <span>개인정보 수집 및 이용에 동의합니다. (필수)</span>
          </label>
        </div>
      </div>
      <Button type="submit" className="form-submit">
        문의 보내기
      </Button>
      <p className="form-note" style={{ marginTop: 'var(--space-4)' }}>
        * 제출 시 이메일 클라이언트가 열리며, 실제 접수를 위해서는 별도 폼 연동(예: 이메일 수신
        서버, Netlify Forms 등)이 필요합니다.
      </p>
    </form>
  );
}
