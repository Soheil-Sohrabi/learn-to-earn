'use client';
import { useState } from 'react';

const QA = [
  ['Do I need any experience?', 'No. Every beginner course starts from scratch, and each course page says what you need before you start.'],
  ['How long do I have access?', 'Single courses are yours for life, including updates. All-access members keep access while subscribed.'],
  ['Can I get a refund?', 'Yes, within 14 days of buying if you have watched less than a third of the course.'],
  ['Are the certificates recognised?', 'They are not formal qualifications, but they link to the projects you built, which is what employers ask to see.'],
];

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec faq">
      <div className="wrap faq-in">
        <h2>Questions before you start</h2>
        <div>
          {QA.map(([q, a], i) => (
            <div key={q} className={open === i ? 'qa on' : 'qa'}>
              <h3><button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>{q}</button></h3>
              {open === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
