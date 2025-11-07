import Image from 'next/image';
import { useOrderModal } from './OrderModalProvider';
import Reveal from './Reveal';

type Item = {
  id: string;
  title: string;
  price: string;
  img: string;
};

const items: Item[] = [
  {
    id: 'c1',
    title: 'সূর্যাস্তের ছায়া',
    price: '৳ ১,২০০',
    img: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c2',
    title: 'সোনালি রেখা',
    price: '৳ ১,৫৫০',
    img: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c3',
    title: 'কালির নৃত্য',
    price: '৳ ১,৮০০',
    img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'c4',
    title: 'রাত্রির সুর',
    price: '৳ ১,৩৫০',
    img: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
  },
];

export default function Gallery() {
  const { open } = useOrderModal();

  return (
    <div className="container-max py-20">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold">প্রস্তুত ক্যালিগ্রাফি</h2>
          <p className="mt-2 text-black/70 dark:text-white/70">ভালোবাসা দিয়ে তৈরি শিল্পকর্ম। এখনই সংগ্রহ করুন।</p>
        </div>
        <a href="#contact" className="hidden sm:inline-block text-primary hover:underline">
          সাহায্য লাগবে?
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((it, idx) => (
          <Reveal key={it.id} delay={idx * 80}>
            <article
              className="group rounded-2xl overflow-hidden border border-black/10 bg-black/5 backdrop-blur hover:bg-black/10 transition dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            >
              <div className="relative aspect-[4/3]">
                <Image src={it.img} alt={it.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-black/0 dark:from-black/60" />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{it.title}</h3>
                  <p className="text-primary mt-1">{it.price}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => open({ mode: 'buy', item: { id: it.id, title: it.title, price: Number(it.price.replace(/[^0-9]/g, '')) } })}
                    className="rounded-full bg-primary text-black font-semibold px-4 py-2 hover:brightness-110 transition"
                  >
                    কিনুন
                  </button>
                  <button
                    onClick={() => open({ mode: 'custom' })}
                    className="rounded-full border border-black/20 px-4 py-2 font-semibold hover:bg-black/5 transition dark:border-white/20 dark:hover:bg-white/10"
                  >
                    অর্ডার
                  </button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}


