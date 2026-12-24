'use client';

import { useId, useRef, useState } from 'react';
import { services, site } from '@/lib/site';

const interests = [...services.map((s) => s.name), 'Not sure yet'];

/** No server needed: the message opens in WhatsApp or the visitor's email app, ready to send. */
/** compact: short version for the popup (no company, a dropdown instead of chips, small message box) */
export default function ContactForm({ title = 'Tell us about it', compact = false }) {
  const uid = useId(); // keeps ids unique when the popup and the contact page form are both on screen
  const form = useRef(null);
  const [errors, setErrors] = useState({});
  const [note, setNote] = useState('');

  const send = (how) => {
    const d = new FormData(form.current);
    const v = Object.fromEntries(['name', 'phone', 'email', 'company', 'goals'].map((k) => [k, (d.get(k) || '').trim()]));
    const bad = {};
    if (!v.name) bad.name = 'Please add your name';
    if (v.phone.replace(/\D/g, '').length < 10) bad.phone = 'Please add a phone number with at least 10 digits';
    if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) bad.email = 'This email doesn’t look right';
    if (!v.goals) bad.goals = compact ? 'Please add a short message' : 'Please tell us a little about your goals';
    setErrors(bad);
    const first = Object.keys(bad)[0];
    if (first) { setNote(''); form.current.elements[first].focus(); return; }

    const text = [
      'New project enquiry', `Name: ${v.name}`, `Phone: ${v.phone}`,
      v.email && `Email: ${v.email}`, v.company && `Company: ${v.company}`,
      d.getAll('interest').filter(Boolean).length && `Interested in: ${d.getAll('interest').filter(Boolean).join(', ')}`,
      `Goals: ${v.goals}`,
    ].filter(Boolean).join('\n');

    if (how === 'whatsapp') {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setNote('WhatsApp is opening with your message. Press send there to reach us.');
    } else {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry from ${v.name}`)}&body=${encodeURIComponent(text)}`;
      setNote('Your email app is opening with your message. Press send there to reach us.');
    }
  };

  const field = (name, label, props = {}, Tag = 'input') => (
    <label>
      {label}
      <Tag name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${uid}e-${name}` : undefined} {...props} />
      {errors[name] && <span className="err" id={`${uid}e-${name}`}>{errors[name]}</span>}
    </label>
  );

  if (compact) {
    return (
      <form className="form compact" ref={form} noValidate onSubmit={(e) => { e.preventDefault(); send('whatsapp'); }}>
        <div className="r2">
          {field('name', 'Your name *', { autoComplete: 'name' })}
          {field('phone', 'Phone *', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
          {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          <label>
            Service
            <select name="interest" defaultValue="">
              <option value="">Select</option>
              {interests.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        </div>
        {field('goals', 'Message *', { rows: 2, placeholder: 'What would you like to grow?' }, 'textarea')}
        <div className="btns">
          <button className="go alt" type="submit">Send on WhatsApp<i aria-hidden="true">↗</i></button>
          <button className="go" type="button" onClick={() => send('email')}>Send by email<i aria-hidden="true">↗</i></button>
        </div>
        <p className="fmsg" role="status">{note}</p>
      </form>
    );
  }

  return (
    <form className="form" ref={form} noValidate onSubmit={(e) => { e.preventDefault(); send('whatsapp'); }}>
      {title && <h2 className="d">{title}</h2>}
      <div className="r2">
        {field('name', 'Your name *', { autoComplete: 'name' })}
        {field('phone', 'Phone *', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' })}
        {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {field('company', 'Company', { autoComplete: 'organization' })}
      </div>
      <fieldset className="chips">
        <legend>What do you need?</legend>
        {interests.map((n) => <label key={n}><input type="checkbox" name="interest" value={n} /><span>{n}</span></label>)}
      </fieldset>
      {field('goals', 'Your goals *', { rows: 5 }, 'textarea')}
      <div className="btns">
        <button className="go alt" type="submit">Send on WhatsApp<i aria-hidden="true">↗</i></button>
        <button className="go" type="button" onClick={() => send('email')}>Send by email<i aria-hidden="true">↗</i></button>
      </div>
      <p className="fmsg" role="status">{note}</p>
    </form>
  );
}
