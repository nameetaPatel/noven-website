'use client';

import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { projects } from '@/lib/site';

const filters = ['All', ...new Set(projects.map((p) => p.service))];

export default function PortfolioGrid() {
  const [on, setOn] = useState('All');
  const list = projects.filter((p) => on === 'All' || p.service === on);
  return (
    <>
      <div className="flt" role="group" aria-label="Filter projects by service">
        {filters.map((f) => <button key={f} type="button" className={on === f ? 'on' : ''} aria-pressed={on === f} onClick={() => setOn(f)}>{f}</button>)}
      </div>
      <p className="sr" aria-live="polite">{list.length} projects shown</p>
      <div className="pgrid">{list.map((p, i) => <ProjectCard key={p.id} p={p} eager={i < 3} />)}</div>
    </>
  );
}
