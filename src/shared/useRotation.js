import { useEffect, useRef, useState } from 'react';
import { SYSTEMS, IA } from './content.js';

const ORDER = SYSTEMS.map((s) => s.id);
const DOCS = IA.docs.map((d) => d.id);

// Hero question picker: auto-advances every 7s until the visitor picks one,
// pauses while hovered. Document tabs auto-advance every 5.2s until clicked.
export function useRotation() {
  const [pick, setPick] = useState(ORDER[0]);
  const [prev, setPrev] = useState('');
  const [manual, setManual] = useState(false);
  const [doc, setDoc] = useState(DOCS[0]);
  const [docManual, setDocManual] = useState(false);
  const hover = useRef(false);
  const last = useRef(Date.now());
  const lastDoc = useRef(Date.now());
  const state = useRef({});
  state.current = { pick, manual, doc, docManual };

  const advance = () => {
    const s = state.current;
    if (s.manual) return;
    last.current = Date.now();
    setPrev(s.pick);
    setPick(ORDER[(ORDER.indexOf(s.pick) + 1) % ORDER.length]);
  };

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => {
      const s = state.current;
      const now = Date.now();
      if (!s.manual && !hover.current && now - last.current > 7000) advance();
      if (!s.docManual && now - lastDoc.current > 5200) {
        lastDoc.current = now;
        setDoc(DOCS[(DOCS.indexOf(s.doc) + 1) % DOCS.length]);
      }
    }, 500);
    return () => clearInterval(t);
  }, []);

  return {
    pick, prev, manual, doc, docManual,
    system: SYSTEMS.find((s) => s.id === pick),
    choose: (id) => { if (id === state.current.pick) return; last.current = Date.now(); setPrev(state.current.pick); setPick(id); setManual(true); },
    chooseDoc: (id) => { setDoc(id); setDocManual(true); },
    next: advance,
    hoverIn: () => { hover.current = true; },
    hoverOut: () => { hover.current = false; last.current = Date.now(); },
    // progress duration for the auto-advance timer bar, in ms
    period: 7000,
    docPeriod: 5200,
  };
}
