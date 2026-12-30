'use client';
import { useEffect, useMemo, useState } from 'react';
import { COURSES, CATS, lessonCount } from '../data';
import CourseCard from '../CourseCard';

const SORTS = { popular: (a, b) => b.students - a.students, rating: (a, b) => b.rating - a.rating, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price };

export default function Catalogue() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const [level, setLevel] = useState('Any');
  const [sort, setSort] = useState('popular');
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    if (p.get('q')) setQ(p.get('q'));
    if (CATS.includes(p.get('cat'))) setCat(p.get('cat'));
  }, []);
  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return COURSES.filter(c => (cat === 'All' || c.cat === cat) && (level === 'Any' || c.level === level) &&
      (!t || (c.title + ' ' + c.blurb + ' ' + c.cat).toLowerCase().includes(t))).sort(SORTS[sort]);
  }, [q, cat, level, sort]);
  const reset = () => { setQ(''); setCat('All'); setLevel('Any'); };
  return (
    <section className="sec page-top">
      <div className="wrap">
        <h1 className="page-h">All courses</h1>
        <div className="toolbar">
          <label className="sbox"><span className="sr">Search</span>
            <input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search courses" />
          </label>
          <label><span className="sr">Level</span>
            <select value={level} onChange={e => setLevel(e.target.value)}>
              {['Any', 'Beginner', 'Intermediate', 'All levels'].map(l => <option key={l} value={l}>{l === 'Any' ? 'Any level' : l}</option>)}
            </select>
          </label>
          <label><span className="sr">Sort by</span>
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="popular">Most popular</option><option value="rating">Highest rated</option>
              <option value="low">Price: low to high</option><option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
        <div className="chips" role="group" aria-label="Category">
          {CATS.map(c => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <p className="count" aria-live="polite">{list.length} course{list.length === 1 ? '' : 's'} · {list.reduce((s, c) => s + lessonCount(c), 0)} lessons</p>
        {list.length ? <div className="cgrid">{list.map(c => <CourseCard key={c.slug} c={c} />)}</div>
          : <div className="none"><p>No courses match that search.</p><button className="btn ghost" onClick={reset}>Clear filters</button></div>}
      </div>
    </section>
  );
}
