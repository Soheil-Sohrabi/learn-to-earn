import Link from 'next/link';
import { COURSES, INSTRUCTORS, CATS } from './data';
import CourseCard from './CourseCard';
import Pricing from './Pricing';
import Faq from './Faq';

export default function Home() {
  const totalStudents = COURSES.reduce((s, c) => s + c.students, 0);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div className="hero-copy">
            <p className="eyebrow">Online courses · start any day</p>
            <h1>Learn the skills that pay: code, AI and freelancing</h1>
            <p className="lead">Short, project-based courses taught by people who do the job. Watch at your pace, tick off lessons as you go and keep lifetime access.</p>
            <form className="search" action="/courses/" role="search">
              <label className="sr" htmlFor="q">Search courses</label>
              <input id="q" name="q" placeholder="Try “JavaScript” or “AI”" />
              <button className="btn">Find a course</button>
            </form>
            <ul className="stats">
              <li><b>{(totalStudents / 1000).toFixed(1)}k</b> learners</li>
              <li><b>{COURSES.length}</b> courses</li>
              <li><b>4.8</b> average rating</li>
            </ul>
          </div>
          <div className="hero-pic">
            <div className="arch"><img src="/img/student-jack.webp" alt="A student holding notebooks giving a thumbs up" /></div>
            <div className="float f1"><b>+38%</b><span>average pay rise reported by graduates</span></div>
            <div className="float f2"><span className="dot" />Live Q&amp;A every Thursday</div>
          </div>
        </div>
      </section>

      <section className="cats">
        <div className="wrap">
          <ul className="cat-row">
            {CATS.filter(c => c !== 'All').map(c => (
              <li key={c}><Link href={`/courses/?cat=${encodeURIComponent(c)}`}><b>{c}</b><span>{COURSES.filter(x => x.cat === c).length} course{COURSES.filter(x => x.cat === c).length > 1 ? 's' : ''}</span></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <h2>Popular courses this month</h2>
            <Link href="/courses/" className="more">See all courses →</Link>
          </div>
          <div className="cgrid">{COURSES.slice(0, 6).map(c => <CourseCard key={c.slug} c={c} />)}</div>
        </div>
      </section>

      <section className="sec how">
        <div className="wrap how-in">
          <img src="/img/tutor-online.webp" alt="A tutor explaining a lesson on a video call" className="how-pic" loading="lazy" />
          <div>
            <h2>How a course works</h2>
            <ol className="steps">
              <li><span><b>Enrol in one click.</b> Your course appears in My learning straight away.</span></li>
              <li><span><b>Watch short lessons.</b> Most run 10 to 25 minutes, so one fits in a lunch break.</span></li>
              <li><span><b>Build the project.</b> Every module ends with something real for your portfolio.</span></li>
              <li><span><b>Get your certificate.</b> Finish every lesson and download it from your dashboard.</span></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sec" id="instructors">
        <div className="wrap">
          <div className="sec-head"><h2>Taught by people who do the work</h2></div>
          <ul className="inst-grid">
            {Object.values(INSTRUCTORS).map(i => (
              <li key={i.name}><img src={`/img/${i.img}.webp`} alt={i.name} loading="lazy" /><b>{i.name}</b><span>{i.role}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec quote-sec">
        <div className="wrap quote">
          <span className="avatar" aria-hidden="true">PM</span>
          <blockquote>
            <p>“I did the JavaScript course on the bus to work. Four months later I passed my first take-home test and started as a junior developer in Leamington.”</p>
            <footer>Priya M., course graduate</footer>
          </blockquote>
        </div>
      </section>

      <Pricing />
      <Faq />

      <section className="cta">
        <div className="wrap cta-in">
          <h2>Your first lesson takes ten minutes</h2>
          <Link href="/courses/" className="btn light">Browse courses</Link>
        </div>
      </section>
    </>
  );
}
