import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COURSES, INSTRUCTORS, byslug, lessonCount } from '../../data';
import { Stars } from '../../CourseCard';
import Enrol from './Enrol';

export const dynamicParams = false;
export function generateStaticParams() { return COURSES.map(c => ({ slug: c.slug })); }
export async function generateMetadata({ params }) {
  const c = byslug[(await params).slug];
  return { title: c.title, description: c.blurb };
}

export default async function Course({ params }) {
  const c = byslug[(await params).slug];
  if (!c) notFound();
  const i = INSTRUCTORS[c.inst];
  return (
    <>
      <section className="chero">
        <div className="wrap chero-in">
          <div>
            <p className="crumbs"><Link href="/courses/">Courses</Link> / {c.cat}</p>
            <h1>{c.title}</h1>
            <p className="lead">{c.blurb}</p>
            <p className="cfacts"><Stars r={c.rating} /> <span>{c.students.toLocaleString('en-GB')} learners</span><span>{c.level}</span><span>{lessonCount(c)} lessons · {c.hours} h</span></p>
            <p className="cinst"><img src={`/img/${i.img}.webp`} alt="" />Taught by <b>{i.name}</b></p>
          </div>
          <Enrol c={c} />
        </div>
      </section>
      <section className="sec">
        <div className="wrap cbody-grid">
          <div>
            <h2 className="h3">What you’ll be able to do</h2>
            <ul className="outcomes">{c.outcomes.map(o => <li key={o}>{o}</li>)}</ul>
            <h2 className="h3">Curriculum</h2>
            <Enrol c={c} curriculum />
          </div>
          <aside className="inst-card">
            <img src={`/img/${i.img}.webp`} alt={i.name} />
            <b>{i.name}</b><span>{i.role}</span>
            <p>{i.bio}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
