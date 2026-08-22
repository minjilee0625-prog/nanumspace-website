'use client';

import { useEffect, useRef, useState } from 'react';
import { useRipple } from './useRipple';

function AccordionItem({ question, children, isOpen, onToggle }) {
  const panelRef = useRef(null);
  const innerRef = useRef(null);
  const onPointerDown = useRipple();

  useEffect(() => {
    const panel = panelRef.current;
    const inner = innerRef.current;
    if (!panel || !inner) return;
    panel.style.height = isOpen ? inner.offsetHeight + 'px' : '0px';
  }, [isOpen]);

  return (
    <div className="accordion-item" data-open={isOpen}>
      <button
        className="accordion-trigger ripple-surface"
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        onPointerDown={onPointerDown}
      >
        {question}
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 9l6 6 6-6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <div className="accordion-panel" ref={panelRef}>
        <div className="accordion-panel__inner" ref={innerRef}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          question={item.question}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex(openIndex === index ? null : index)}
        >
          {item.answer}
        </AccordionItem>
      ))}
    </div>
  );
}
