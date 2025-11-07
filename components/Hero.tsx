import Image from 'next/image';
import { useOrderModal } from './OrderModalProvider';
import img from "@/images/hero.jpg";

export default function Hero() {
  const { open } = useOrderModal();
  return (
    <div className="relative">
      {/* Background placeholder with blur. Replace `unsplash` image later with your own local image in /public and swap this out */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={img}
          fill
          priority
          alt="hero image"
          className="object-cover opacity-60 blur-sm dark:opacity-60 opacity-70"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-white/50 dark:bg-black/40" />
      </div>

      <div className="container-max pt-28 pb-24 sm:pt-36 sm:pb-32">
        <div className="max-w-3xl">
          {/* <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
            চমৎকার হস্তলিপি, আপনার ভাবনার রূপে
          </h1> */}


           <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-rose-500">
  চমৎকার হস্তলিপি, আপনার ভাবনার রূপে
</h1>

          <p className="mt-5 text-lg sm:text-xl text-black/80 dark:text-white/80">
            যে কেউ চাইলে অর্ডার দিয়ে এখান থেকে কাস্টম ক্যালিগ্রাফি তৈরি করাতে পারে।
            পাশাপাশি আমাদের তৈরি করা প্রস্তুত শিল্পকর্মও ক্রয় করতে পারবেন।

          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#gallery"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-black font-semibold shadow-glow hover:brightness-110 transition"
            >
              প্রস্তুত কলিগ্রাফি দেখুন
            </a>
            <button
              onClick={() => open({ mode: 'custom' })}
              className="inline-flex items-center rounded-full border border-black/20 px-6 py-3 font-semibold hover:bg-black/5 transition backdrop-blur dark:border-white/20 dark:hover:bg-white/10"
            >
              কাস্টম অর্ডার করুন
            </button>
            <a
              href="https://wa.me/+880130000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 px-5 py-3 font-semibold text-white shadow-[0_8px_30px_rgba(16,185,129,0.45)] ring-1 ring-emerald-300/60 transition hover:from-emerald-400 hover:to-emerald-500 hover:shadow-[0_12px_40px_rgba(16,185,129,0.6)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-white">
                <path d="M20.52 3.48A11.94 11.94 0 0 0 12 0C5.37 0 0 5.37 0 12c0 2.11.55 4.11 1.6 5.92L0 24l6.24-1.63A12 12 0 1 0 20.52 3.48Zm-8.5 17.47c-2.08 0-4.1-.62-5.82-1.79l-.42-.27-3.7.97.99-3.61-.28-.43A9.4 9.4 0 0 1 2.6 12C2.6 6.81 6.81 2.6 12 2.6c2.5 0 4.85.97 6.62 2.74A9.31 9.31 0 0 1 21.4 12c0 5.19-4.21 9.4-9.38 9.4Zm5.52-6.95c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.28-.47-2.44-1.49-.9-.8-1.5-1.79-1.68-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.45 1.07 2.85 1.22 3.04.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.71.63.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
              </svg>
              WhatsApp
            </a>
            <a
              href="https://m.me/yourpageusername"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-500 px-5 py-3 font-semibold text-white shadow-[0_8px_30px_rgba(59,130,246,0.45)] ring-1 ring-sky-300/60 transition hover:from-blue-500 hover:to-sky-500 hover:shadow-[0_12px_40px_rgba(59,130,246,0.6)] hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="text-white">
                <path d="M12 2.04C6.5 2.04 2 6.12 2 11.09c0 2.85 1.42 5.4 3.65 7.08v3.79l3.35-1.84c.92.26 1.9.4 2.91.4 5.5 0 10-4.08 10-9.05S17.5 2.04 12 2.04Zm.9 11.96-2.28-2.42-4.07 2.42 4.44-4.73 2.32 2.42 4-2.42-4.41 4.73Z"/>
              </svg>
              Messenger
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


