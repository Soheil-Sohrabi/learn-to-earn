'use client';
import Link from 'next/link';
import { byslug, lessonCount, COURSES } from '../data';
import { leave, useLearning } from '../store';
import CourseCard from '../CourseCard';

export default function Dashboard() {
  const s = useLearning();
  const mine = s.enrolled.map(x => byslug[x]).filter(Boolean);
  const rows = mine.map(c => ({ c, n: (s.done[c.slug] || []).length, t: lessonCount(c) }));
  const doneAll = rows.reduce((a, r) => a + r.n, 0);
  const mins = rows.reduce((a, { c }) => a + c.modules.flatMap((m, mi) => m.lessons.map((l, li) => ((s.done[c.slug] || []).includes(`${mi}-${li}`) ? l.m : 0))).reduce((x, y) => x + y, 0), 0);
  const next = c => { for (const [mi, m] of c.modules.entries()) for (const [li, l] of m.lessons.entries()) if (!(s.done[c.slug] || []).includes(`${mi}-${li}`)) return l.t; return null; };
  return (
    <section className="sec page-top">
      <div className="wrap">
        <h1 className="page-h">My learning</h1>
        <ul className="kpis">
          <li><b>{mine.length}</b><span>courses</span></li>
          <li><b>{doneAll}</b><span>lessons finished</span></li>
          <li><b>{Math.floor(mins / 60)}h {mins % 60}m</b><span>watched</span></li>
          <li><b>{rows.filter(r => r.n === r.t).length}</b><span>certificates</span></li>
        </ul>
        {!mine.length ? (
          <div className="none"><p>You haven’t enrolled in a course yet. Pick one below to get started.</p>
            <div className="cgrid">{COURSES.slice(0, 3).map(c => <CourseCard key={c.slug} c={c} />)}</div></div>
        ) : (
          <ul className="mine">
            {rows.map(({ c, n, t }) => {
              const pct = Math.round((n / t) * 100), nx = next(c);
              return (
                <li key={c.slug}>
                  <img src={`/img/${c.img}.webp`} alt="" />
                  <div>
                    <h2 className="h3">{c.title}</h2>
                    <p className="hint">{nx ? <>Next: {nx}</> : <>Finished. Your certificate is ready.</>}</p>
                    <div className="bar"><i style={{ width: pct + '%' }} /></div>
                    <p className="prog-l">{pct}% · {n} of {t} lessons</p>
                  </div>
                  <div className="mine-act">
                    <Link className="btn sm" href={`/courses/${c.slug}/`}>{n ? 'Continue' : 'Start'}</Link>
                    <button className="linkish" onClick={() => leave(c.slug)}>Remove</button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
