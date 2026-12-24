'use client';

/** Button that opens the "Enquire now" popup (see EnquiryPopup.jsx). */
export default function EnquireButton({ children = 'Enquire now', className = 'go' }) {
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => window.dispatchEvent(new Event('noven:enquire'))}>
      {children}<i aria-hidden="true">↗</i>
    </button>
  );
}
