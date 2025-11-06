'use client';

import { useEffect, useState } from 'react';

export default function BackdropFX() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = () => setReduce(mq.matches);
    handler();
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  return (
    <div aria-hidden className={(reduce ? 'fx-no-motion ' : '') + 'pointer-events-none absolute inset-0 -z-10 overflow-hidden'}>
      {/* Soft gradient blobs */}
      <div className="fx-blob" style={{ width: 380, height: 380, left: '-6%', top: '6%', background: 'radial-gradient(closest-side, rgba(168,85,247,0.55), transparent)' }} />
      <div className="fx-blob" style={{ width: 420, height: 420, right: '-4%', top: '18%', background: 'radial-gradient(closest-side, rgba(34,211,238,0.55), transparent)' }} />
      <div className="fx-blob" style={{ width: 520, height: 520, left: '20%', top: '55%', background: 'radial-gradient(closest-side, rgba(234,179,8,0.5), transparent)' }} />
      <div className="fx-blob" style={{ width: 460, height: 460, right: '10%', top: '85%', background: 'radial-gradient(closest-side, rgba(59,130,246,0.45), transparent)' }} />

      {/* Floating colorful dots */}
      <span className="fx-dot" style={{ width: 10, height: 10, left: '12%', top: '22%', background: 'linear-gradient(45deg, #22d3ee, #a855f7)', animationDelay: '0s' }} />
      <span className="fx-dot" style={{ width: 14, height: 14, left: '32%', top: '12%', background: 'linear-gradient(45deg, #eab308, #22d3ee)', animationDelay: '.7s' }} />
      <span className="fx-dot" style={{ width: 8, height: 8, left: '58%', top: '18%', background: 'linear-gradient(45deg, #a855f7, #22d3ee)', animationDelay: '1.3s' }} />
      <span className="fx-dot" style={{ width: 12, height: 12, left: '76%', top: '28%', background: 'linear-gradient(45deg, #eab308, #a855f7)', animationDelay: '2s' }} />
      <span className="fx-dot" style={{ width: 9, height: 9, left: '18%', top: '64%', background: 'linear-gradient(45deg, #22d3ee, #eab308)', animationDelay: '2.6s' }} />
      <span className="fx-dot" style={{ width: 11, height: 11, left: '68%', top: '62%', background: 'linear-gradient(45deg, #a855f7, #eab308)', animationDelay: '3.2s' }} />
      <span className="fx-dot" style={{ width: 10, height: 10, left: '12%', top: '82%', background: 'linear-gradient(45deg, #22d3ee, #a855f7)', animationDelay: '3.8s' }} />
      <span className="fx-dot" style={{ width: 8, height: 8, left: '48%', top: '90%', background: 'linear-gradient(45deg, #eab308, #22d3ee)', animationDelay: '4.2s' }} />

      {/* Breathing rings */}
      <div className="fx-ring" style={{ width: 160, height: 160, left: '8%', top: '70%' }} />
      <div className="fx-ring" style={{ width: 120, height: 120, right: '12%', top: '88%' }} />
    </div>
  );
}


