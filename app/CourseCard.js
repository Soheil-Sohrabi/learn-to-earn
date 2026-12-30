import Link from 'next/link';
import { INSTRUCTORS, lessonCount } from './data';

export const Stars = ({ r }) => <span className="stars" aria-label={`Rated ${r} out of 5`}>★ <b>{r.toFixed(1)}</b></span>;

export default function CourseCard({ c }) {
  const i = INSTRUCTORS[c.inst];
  return (
    <article className="ccard">
      <Link href={`/courses/${c.slug}/`} className="ccard-link">
        <div className="cpic"><img src={`/img/${c.img}.webp`} alt="" loading="lazy" /><span className="tag">{c.cat}</span></div>
        <div className="cbody">
          <p className="cmeta">{c.level} · {lessonCount(c)} lessons · {c.hours} h</p>
          <h3>{c.title}</h3>
          <p className="cinst"><img src={`/img/${i.img}.webp`} alt="" />{i.name}</p>
          <div className="crow"><Stars r={c.rating} /><span className="cprice">£{c.price}</span></div>
        </div>
      </Link>
    </article>
  );
}
