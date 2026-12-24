'use client';

import { useEffect, useRef } from 'react';
import ContactForm from './ContactForm';
import { site } from '@/lib/site';

/**
 * "Enquire now" side tab + popup form with the Noven logo.
 * Any other button can open it too: window.dispatchEvent(new Event('noven:enquire'))
 */
export default function EnquiryPopup() {
  const box = useRef(null);

  const open = () => {
    const d = box.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.classList.add('modal-on');
  };
  const close = () => box.current?.close();

  useEffect(() => {
    const d = box.current;
    const done = () => document.documentElement.classList.remove('modal-on');
    window.addEventListener('noven:enquire', open);
    d.addEventListener('close', done);
    return () => { window.removeEventListener('noven:enquire', open); d.removeEventListener('close', done); done(); };
  }, []);

  return (
    <>
      <button className="sidetab" type="button" aria-haspopup="dialog" onClick={open}>
        <b>N.</b><span>Enquire now</span>
      </button>

      <dialog
        className="enq"
        ref={box}
        aria-labelledby="enq-title"
        // click on the dark backdrop (outside the card) closes it
        onClick={(e) => { if (e.target === box.current) close(); }}
      >
        <div className="enq-card">
          <button className="enq-x" type="button" aria-label="Close enquiry form" onClick={close}>×</button>
          <div className="enq-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/noven-logo.webp" alt="Noven Digital Private Limited" width="256" height="61" />
            <h2 id="enq-title" className="d">Let’s grow your brand</h2>
            <p>Share a few details and our team will get back to you shortly.</p>
          </div>
          <ContactForm title="" compact />
          <p className="enq-alt">
            Prefer to talk? Call <a href={site.phoneHref}>{site.phone}</a> or email <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </dialog>
    </>
  );
}
