'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useLearning } from './store';

const LINKS = [['/', 'Home'], ['/courses/', 'Courses'], ['/#instructors', 'Instructors'], ['/#pricing', 'Pricing']];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { enrolled } = useLearning();
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link href="/" className="logo"><span>L2E</span>Learn to Earn</Link>
        <nav aria-label="Main" className={open ? 'links open' : 'links'}>
          {LINKS.map(([h, l]) => <Link key={h} href={h} aria-current={path === h ? 'page' : undefined} onClick={() => setOpen(false)}>{l}</Link>)}
        </nav>
        <Link href="/dashboard/" className="btn sm">My learning{enrolled.length > 0 && <b className="badge">{enrolled.length}</b>}</Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
      </div>
    </header>
  );
}
