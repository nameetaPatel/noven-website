'use client';

import { useEffect, useRef } from 'react';
import { startWalkers } from '@/lib/walkers';

/** `only` picks who walks: 'man', 'wom', 'cat' */
export default function Walkers({ only = 'cat man wom', label = 'Two illustrated people walking with NOVEN and DIGITAL boards, with two cats', className = 'walk' }) {
  const box = useRef(null);
  useEffect(() => startWalkers(box.current, only.split(' ')), [only]);
  return <div ref={box} className={className} role="img" aria-label={label} />;
}
