'use client';

import { useEffect, useState } from 'react';

export type PendingEntry =
  | { kind: 'custom'; key: 'orderDraft'; summary: string }
  | { kind: 'purchase'; key: string; title?: string; price?: number };

function readPending(): PendingEntry[] {
  const entries: PendingEntry[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i) as string;
      if (!key) continue;
      if (key === 'orderDraft') {
        const raw = window.localStorage.getItem(key);
        if (!raw) continue;
        const d = JSON.parse(raw);
        if (d && (d.text || d.designNotes || d.frameId)) {
          entries.push({ kind: 'custom', key, summary: (d.text as string) || 'কাস্টম কলিগ্রাফি' });
        }
      }
      if (key.startsWith('purchaseDraft_')) {
        const raw = window.localStorage.getItem(key);
        if (!raw) continue;
        const d = JSON.parse(raw);
        entries.push({ kind: 'purchase', key, title: d.itemTitle, price: d.itemPrice });
      }
    }
  } catch {}
  return entries;
}

export default function usePendingOrders() {
  const [list, setList] = useState<PendingEntry[]>([]);

  useEffect(() => {
    const refresh = () => setList(readPending());
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('orderDraftChanged', refresh as EventListener);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('orderDraftChanged', refresh as EventListener);
    };
  }, []);

  return {
    list,
    count: list.length,
  };
}


