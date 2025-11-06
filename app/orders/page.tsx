'use client';

import Link from 'next/link';
import usePendingOrders from '@/components/usePendingOrders';

export default function OrdersPage() {
  const { list } = usePendingOrders();

  const truncate = (s: string, n = 120) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  const demo = {
    title: 'ডেমো: কাস্টম কলিগ্রাফি',
    summary:
      'আমি কালো ব্যাকগ্রাউন্ডে সোনালি রঙে “বিসমিল্লাহির রহমানির রহিম” লিখতে চাই। থিক-থিন কনট্রাস্ট স্পষ্ট থাকবে, একটু আরবি কুফি মিশ্রণে।',
    price: '৳ ১৪৫০ (১২×১৬ ইঞ্চি)'
  };

  return (
    <div className="pb-16">
      {/* Decorative header */}
      <div className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(800px_300px_at_60%_-50%,rgba(234,179,8,0.25),transparent)] dark:bg-[radial-gradient(800px_300px_at_60%_-50%,rgba(168,85,247,0.25),transparent)]" />
        <div className="border-b border-black/10 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-black/40">
          <div className="container-max py-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">আপনার পেন্ডিং অর্ডার</h1>
              <p className="mt-2 text-black/70 dark:text-white/70">কনফার্ম না করা পর্যন্ত এগুলো পেন্ডিং থাকবে।</p>
            </div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-2 text-sm font-medium hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              ব্যাক
            </Link>
          </div>
        </div>
      </div>

      <div className="container-max pt-8">
        {/* Demo card */}
        <div className="rounded-2xl border border-amber-300/40 bg-amber-50/60 p-5 text-black dark:border-white/10 dark:bg-white/5 dark:text-white">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-black dark:text-white">
                {/* Star icon */}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>
              </span>
              <div>
                <h3 className="font-semibold">{demo.title}</h3>
                <p className="mt-1 text-sm text-black/80 dark:text-white/80">{truncate(demo.summary, 140)}</p>
                <div className="mt-2 text-primary font-semibold">{demo.price}</div>
              </div>
            </div>
            <span className="inline-block rounded-full bg-black/10 px-3 py-1 text-xs text-black dark:bg-white/10 dark:text-white">ডেমো</span>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-black/10 bg-black/5 p-8 text-center dark:border-white/10 dark:bg-white/5">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/10 text-black dark:bg-white/10 dark:text-white">
              {/* Inbox icon */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 13h4l2 3h6l2-3h4v6H3v-6Zm0 0V5h18v8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
            </div>
            <p className="text-black/70 dark:text-white/70">কোনো পেন্ডিং অর্ডার নেই। উপরের ডেমো কার্ডটি শুধু নমুনা।</p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {list.map((e) => (
              <article
                key={e.key}
                className="group rounded-2xl border border-black/10 bg-gradient-to-br from-black/5 to-black/0 p-5 transition hover:-translate-y-0.5 hover:border-black/20 hover:shadow-xl dark:border-white/10 dark:from-white/5 dark:to-transparent dark:hover:border-white/20"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/10 text-black dark:bg-white/10 dark:text-white">
                    {e.kind === 'custom' ? (
                      // Pen nib icon
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 12l8-8M15 5l4 4M4 20l5-1 8-8-4-4-8 8-1 5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
                    ) : (
                      // Tag icon
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 13l-7 7-9-9 7-7h6l3 3v6Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/><circle cx="16" cy="8" r="1.2" fill="currentColor"/></svg>
                    )}
                  </span>
                  <div className="flex-1">
                    {e.kind === 'custom' ? (
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-semibold">কাস্টম কলিগ্রাফি (ড্রাফ্ট)</h3>
                          <span className="rounded-full bg-black/10 px-2.5 py-1 text-xs text-black dark:bg白/10 dark:text-white">পেন্ডিং</span>
                        </div>
                        <p className="mt-2 text-sm text-black/70 dark:text-white/70">{truncate(e.summary || '—')}</p>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-semibold">{e.title || 'আইটেম'}</h3>
                          <span className="rounded-full bg-black/10 px-2.5 py-1 text-xs text-black dark:bg白/10 dark:text-white">পেন্ডিং</span>
                        </div>
                        {typeof e.price !== 'undefined' && (
                          <p className="mt-2 text-primary">৳ {e.price}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


