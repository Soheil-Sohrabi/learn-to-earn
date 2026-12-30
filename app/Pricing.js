'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section className="sec pricing" id="pricing">
      <div className="wrap">
        <div className="sec-head"><h2>Pay per course or learn everything</h2>
          <div className="toggle" role="group" aria-label="Billing period">
            <button aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
            <button aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly <small>2 months free</small></button>
          </div>
        </div>
        <div className="plans">
          <div className="plan">
            <h3>Single course</h3>
            <p className="amt">£79–£199</p>
            <p className="per">one-off, lifetime access</p>
            <ul><li>One course of your choice</li><li>Projects and quizzes</li><li>Certificate of completion</li></ul>
            <Link href="/courses/" className="btn ghost">Choose a course</Link>
          </div>
          <div className="plan hot">
            <p className="pill">Most popular</p>
            <h3>All access</h3>
            <p className="amt">£{yearly ? '20' : '24'}<small>/month</small></p>
            <p className="per">{yearly ? 'billed £240 a year' : 'billed monthly, cancel any time'}</p>
            <ul><li>Every course, including new ones</li><li>Live Q&amp;A every Thursday</li><li>Code reviews on your projects</li><li>Certificates for every course</li></ul>
            <Link href="/courses/" className="btn light">Start learning</Link>
          </div>
          <div className="plan">
            <h3>Teams</h3>
            <p className="amt">£{yearly ? '16' : '19'}<small>/seat</small></p>
            <p className="per">from 5 seats</p>
            <ul><li>Everything in All access</li><li>Progress reports for managers</li><li>One invoice for the team</li></ul>
            <a href="mailto:teams@learntoearn.example" className="btn ghost">Talk to us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
