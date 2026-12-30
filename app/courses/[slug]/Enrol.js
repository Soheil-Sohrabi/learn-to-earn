'use client';
import Link from 'next/link';
import { useState } from 'react';
import { enroll, toggleLesson, useLearning } from '../../store';
import { lessonCount } from '../../data';

export default function Enrol({ c, curriculum }) {
  const s = useLearning();
  const joined = s.enrolled.includes(c.slug);
  const done = s.done[c.slug] || [];
  const [open, setOpen] = useState(0);
  const pct = Math.round((done.length / lessonCount(c)) * 100);

  if (curriculum) return (
    <div className="curr">
      {c.modules.map((m, mi) => (
        <div key={m.title} className={open === mi ? 'mod on' : 'mod'}>
          <h3><button aria-expanded={open === mi} onClick={() => setOpen(open === mi ? -1 : mi)}>
            <span>{mi + 1}. {m.title}</span><small>{m.lessons.length} lessons · {m.lessons.reduce((t, l) => t + l.m, 0)} min</small>
          </button></h3>
          {open === mi && <ul>{m.lessons.map((l, li) => {
            const id = `${mi}-${li}`, ok = done.includes(id);
            return <li key={id}>
              {joined
                ? <label className="lesson"><input type="checkbox" checked={ok} onChange={() => toggleLesson(c.slug, id)} /><span className={ok ? 'struck' : ''}>{l.t}</span></label>
                : <span className="lesson locked">{mi === 0 && li === 0 ? '▶ ' : '🔒 '}{l.t}</span>}
              <small>{l.m} min</small>
            </li>;
          })}</ul>}
        </div>
      ))}
      {!joined && <p className="hint">Enrol to unlock every lesson and track your progress.</p>}
    </div>
  );

  return (
    <div className="buy">
      <img src={`/img/${c.img}.webp`} alt="" />
      <div className="buy-b">
        {joined ? <>
          <p className="prog-l">{pct}% complete · {done.length} of {lessonCount(c)} lessons</p>
          <div className="bar"><i style={{ width: pct + '%' }} /></div>
          <Link href="/dashboard/" className="btn wide">Go to My learning</Link>
        </> : <>
          <p className="amt">£{c.price}</p>
          <button className="btn wide" onClick={() => enroll(c.slug)}>Enrol now</button>
          <p className="hint">Demo site: enrolling is free and saved in this browser.</p>
        </>}
        <ul className="incl"><li>{c.hours} hours of video</li><li>Projects with code reviews</li><li>Certificate of completion</li><li>14-day refund</li></ul>
      </div>
    </div>
  );
}
