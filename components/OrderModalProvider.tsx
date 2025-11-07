'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import sendOrder from '@/handlers/order';
type PurchaseItem = { id: string; title: string; price: number } | null;
type OpenOptions = { mode: 'custom' } | { mode: 'buy'; item: { id: string; title: string; price: number } };
type Ctx = {
  open: (opts?: OpenOptions) => void;
  close: () => void;
};

const OrderModalCtx = createContext<Ctx | null>(null);

export default function OrderModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<'custom' | 'buy'>('custom');
  const [item, setItem] = useState<PurchaseItem>(null);

  const open = useCallback((opts?: OpenOptions) => {
    if (opts?.mode === 'buy') {
      setMode('buy');
      setItem(opts.item);
    } else {
      setMode('custom');
      setItem(null);
    }
    setIsOpen(true);
  }, []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <OrderModalCtx.Provider value={value}>
      {children}
      {isOpen && <OrderModal onClose={close} mode={mode} item={item} />}
    </OrderModalCtx.Provider>
  );
}

export function useOrderModal() {
  const ctx = useContext(OrderModalCtx);
  if (!ctx) throw new Error('useOrderModal must be used within OrderModalProvider');
  return ctx;
}

function OrderModal({ onClose, mode, item }: { onClose: () => void; mode: 'custom' | 'buy'; item: PurchaseItem }) {
  type FrameOption = { id: string; size: string; price: number };
  const frameOptions: FrameOption[] = [
    { id: 's', size: '8×10 ইঞ্চি', price: 850 },
    { id: 'm', size: '12×16 ইঞ্চি', price: 1450 },
    { id: 'l', size: '18×24 ইঞ্চি', price: 2450 },
  ];

  type Draft = {
    step: 1 | 2;
    text: string;
    designNotes: string;
    frameId: string;
    name: string;
    district: string;
    thana: string;
    phone: string;
    itemTitle?: string;
    itemPrice?: number;
  };

  const STORAGE_KEY = mode === 'buy' && item ? `purchaseDraft_${item.id}` : 'orderDraft';

  const [draft, setDraft] = useState<Draft>(() => {
    if (typeof window === 'undefined')
      return { step: mode === 'buy' ? 2 : 1, text: '', designNotes: '', frameId: '', name: '', district: '', thana: '', phone: '', itemTitle: item?.title, itemPrice: item?.price };
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as Draft;
    } catch {}
    return { step: mode === 'buy' ? 2 : 1, text: '', designNotes: '', frameId: '', name: '', district: '', thana: '', phone: '', itemTitle: item?.title, itemPrice: item?.price };
  });

  const setAndStore = useCallback((update: Partial<Draft>) => {
    setDraft((prev) => {
      const next = { ...prev, ...update } as Draft;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        window.dispatchEvent(new CustomEvent('orderDraftChanged'));
      } catch {}
      return next;
    });
  }, []);

  const clearStorage = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new CustomEvent('orderDraftChanged'));
    } catch {}
  };

  const currentFrame = frameOptions.find((f) => f.id === draft.frameId) || null;

  const onCancel = () => {
    clearStorage();
    onClose();
  };

  const canGoNext = draft.text.trim().length > 0 && draft.designNotes.trim().length > 0 && !!draft.frameId;
  const canConfirm =
    draft.name.trim() && draft.district.trim() && draft.thana.trim() && /^\+?\d{6,15}$/.test(draft.phone.trim());

  const onConfirm = () => {
    // Demo: send payload to console; replace with API call later
    const payload =
      mode === 'buy' && item
        ? { type: 'purchase', item, contact: { name: draft.name, district: draft.district, thana: draft.thana, phone: draft.phone } }
        : { type: 'custom', details: draft, price: currentFrame?.price ?? 0 };
     sendOrder(payload);
    clearStorage();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl rounded-2xl border border-black/10 bg-white p-0 dark:border-white/10 dark:bg-black/80 overflow-hidden">
        <div className="px-6 pt-6 pb-3">
          <h3 className="text-xl font-semibold">{mode === 'buy' ? 'পণ্য ক্রয়' : 'কাস্টম অর্ডার'}</h3>
          <p className="mt-1 text-sm text-black/70 dark:text-white/70">তথ্য দিন এবং {mode === 'buy' ? 'ক্রয়' : 'অর্ডার'} কনফার্ম করুন।</p>
          {mode === 'buy' && item && (
            <div className="mt-3 rounded-lg border border-black/10 bg-black/5 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{item.title}</span>
                <span className="text-primary font-semibold">৳ {item.price}</span>
              </div>
            </div>
          )}
        </div>

        {/* Stepper */}
        <div className="flex items-center gap-2 px-6 pb-4 text-sm">
          <div className={'flex-1 h-1 rounded-full ' + (draft.step >= 1 ? 'bg-primary' : 'bg-black/10 dark:bg-white/10')} />
          <div className={'flex-1 h-1 rounded-full ' + (draft.step >= 2 ? 'bg-primary' : 'bg-black/10 dark:bg-white/10')} />
        </div>

        <div className="px-6 pb-6">
          {draft.step === 1 ? (
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label className="text-sm">কী লেখা থাকবে?</label>
                <textarea
                  value={draft.text}
                  onChange={(e) => setAndStore({ text: e.target.value })}
                  rows={3}
                  placeholder="উদাহরণ: বসমিল্লাহ, নাম, উক্তি ইত্যাদি"
                  className="rounded-lg bg-black/5 border border-black/10 px-3 py-2 outline-none focus:border-primary dark:bg-white/5 dark:border-white/10"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm">ডিজাইন/স্টাইলের ভাবনা</label>
                <textarea
                  value={draft.designNotes}
                  onChange={(e) => setAndStore({ designNotes: e.target.value })}
                  rows={3}
                  placeholder="রঙ, স্টাইল, স্ক্রিপ্ট, বিশেষ নির্দেশনা..."
                  className="rounded-lg bg-black/5 border border-black/10 px-3 py-2 outline-none focus:border-primary dark:bg-white/5 dark:border-white/10"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm">ফ্রেম সাইজ</label>
                <div className="relative">
                  <select
                    value={draft.frameId}
                    onChange={(e) => setAndStore({ frameId: e.target.value })}
                    className="w-full appearance-none rounded-lg bg-black/5 border border-black/10 px-3 py-2 pr-8 outline-none focus:border-primary dark:bg-white/5 dark:border-white/10"
                  >
                    <option value="" disabled>
                      একটি সাইজ নির্বাচন করুন
                    </option>
                    {frameOptions.map((f) => (
                      <option key={f.id} value={f.id} className="text-black">
                        {f.size} — ৳ {f.price}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/60 dark:text-white/60">▾</div>
                </div>
                {currentFrame && (
                  <p className="text-sm text-black/70 dark:text-white/70">মোট মূল্য: <span className="font-semibold">৳ {currentFrame.price}</span></p>
                )}
              </div>
              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onCancel}
                  className="rounded-full border border-black/20 px-4 py-2 font-semibold hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
                >
                  বাতিল
                </button>
                <button
                  type="button"
                  disabled={!canGoNext}
                  onClick={() => setAndStore({ step: 2 })}
                  className="rounded-full bg-primary text-black font-semibold px-5 py-2 hover:brightness-110 disabled:opacity-50"
                >
                  নেক্সট
                </button>
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
                <div className="grid gap-2">
                  <label className="text-sm">নাম</label>
                  <input
                    value={draft.name}
                    onChange={(e) => setAndStore({ name: e.target.value })}
                    className="rounded-lg bg-black/5 border border-black/10 px-3 py-2 outline-none focus:border-primary dark:bg-white/5 dark:border-white/10"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm">জেলা</label>
                  <input
                    value={draft.district}
                    onChange={(e) => setAndStore({ district: e.target.value })}
                    className="rounded-lg bg-black/5 border border-black/10 px-3 py-2 outline-none focus:border-primary dark:bg-white/5 dark:border-white/10"
                  />
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 sm:gap-4">
                <div className="grid gap-2">
                  <label className="text-sm">থানা/উপজেলা</label>
                  <input
                    value={draft.thana}
                    onChange={(e) => setAndStore({ thana: e.target.value })}
                    className="rounded-lg bg-black/5 border border-black/10 px-3 py-2 outline-none focus:border-primary dark:bg-white/5 dark:border-white/10"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm">ফোন</label>
                  <input
                    value={draft.phone}
                    onChange={(e) => setAndStore({ phone: e.target.value })}
                    placeholder="উদাহরণ: 01XXXXXXXXX"
                    className="rounded-lg bg-black/5 border border-black/10 px-3 py-2 outline-none focus:border-primary dark:bg-white/5 dark:border-white/10"
                  />
                </div>
              </div>
              {currentFrame && (
                <p className="text-sm text-black/70 dark:text-white/70">মোট মূল্য: <span className="font-semibold">৳ {currentFrame.price}</span></p>
              )}
              <div className="mt-2 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setAndStore({ step: 1 })}
                  className="rounded-full border border-black/20 px-4 py-2 font-semibold hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
                >
                  ব্যাক
                </button>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-full border border-black/20 px-4 py-2 font-semibold hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
                  >
                    বাতিল
                  </button>
                  <button
                    type="button"
                    disabled={!canConfirm}
                    onClick={onConfirm}
                    className="rounded-full bg-primary text-black font-semibold px-5 py-2 hover:brightness-110 disabled:opacity-50"
                  >
                    কনফার্ম
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


