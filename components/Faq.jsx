'use client';

import { useState } from 'react';
import { faqs } from '@/lib/site';

export default function Faq({ title = 'Things you might ask' }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="faq">
      <div>
        <p className="lbl">Frequently asked questions</p>
        <h2 className="d" data-r>{title}</h2>
        <svg className="sleep" viewBox="0 0 300 190" aria-hidden="true">
          <g className="br"><path d="M262 140c34-8 28-56-8-50" fill="none" stroke="#0A0A0A" strokeWidth="16" strokeLinecap="round" /><path d="M262 140c34-8 28-56-8-50" fill="none" stroke="#C11220" strokeWidth="9" strokeLinecap="round" /><ellipse cx="150" cy="130" rx="125" ry="52" fill="#C11220" stroke="#0A0A0A" strokeWidth="4" /><path d="M130 90l8 24M160 84l8 26M192 86l6 24M222 94l4 22" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" /></g>
          <path d="M40 90l-4-36 28 20zM96 76l20-32 10 38z" fill="#C11220" stroke="#0A0A0A" strokeWidth="4" strokeLinejoin="round" /><circle cx="76" cy="116" r="44" fill="#C11220" stroke="#0A0A0A" strokeWidth="4" /><path d="M52 112q10 8 20 0M86 112q10 8 20 0M72 130l6 5 6-5" fill="none" stroke="#0A0A0A" strokeWidth="4" strokeLinecap="round" /><ellipse cx="40" cy="170" rx="20" ry="9" fill="#FFF6F2" stroke="#0A0A0A" strokeWidth="4" />
        </svg>
        <div className="zz" aria-hidden="true"><span>z</span><span>z</span><span>z</span></div>
      </div>
      <div>
        {faqs.map((f, i) => (
          <div className={`fq${open === i ? ' o' : ''}`} key={f.q}>
            <button type="button" aria-expanded={open === i} aria-controls={`faq-${i}`} onClick={() => setOpen(open === i ? -1 : i)}>{f.q}</button>
            <div className="ans" id={`faq-${i}`}><div inert={open !== i}><p>{f.a}</p></div></div>
          </div>
        ))}
      </div>
    </section>
  );
}
