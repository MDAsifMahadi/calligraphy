export default function Footer() {
  return (
    <div className="bg-black/5 border-t border-black/10 dark:bg-white/5 dark:border-white/10">
      <div className="container-max py-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg text-black dark:text-white">Calligraphy</h3>
          <p className="mt-2 text-sm text-black/70 dark:text-white/70">
            কাস্টম কলিগ্রাফি অর্ডার এবং প্রস্তুত শিল্পকর্ম বিক্রয়। আপনার গল্প, আমাদের
            কালি।
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-black dark:text-white">যোগাযোগ</h4>
          <ul className="mt-2 space-y-1 text-sm text-black/80 dark:text-white/80">
            <li><a href="mailto:md.asif.mahadi.shihsb@gmail.com">ইমেইল: md.asif.mahadi.shihsb@gmail.com</a></li>
            <li><a href="tel:+880308277588">ফোন: +880308277588</a></li>
            <li>ঠিকানা: ঢাকা, বাংলাদেশ</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-black dark:text-white">দ্রুত লিঙ্ক</h4>
          <ul className="mt-2 space-y-1 text-sm">
            <li><a className="text-black/80 hover:text-black dark:text-white/80 dark:hover:text-white hover:underline" href="#home">হোম</a></li>
            <li><a className="text-black/80 hover:text-black dark:text-white/80 dark:hover:text-white hover:underline" href="#gallery">কলিগ্রাফি</a></li>
            <li><a className="text-black/80 hover:text-black dark:text-white/80 dark:hover:text-white hover:underline" href="#contact">যোগাযোগ</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-black/10 dark:border-white/10">
        <div className="container-max py-5 text-sm text-black/60 dark:text-white/60 flex items-center justify-between">
          <p>© {new Date().getFullYear()} Calligraphy. সর্বস্বত্ব সংরক্ষিত।</p>
          <p>ডেমো কনটেন্ট — পরিবর্তন করুন আপনার তথ্য দিয়ে।</p>
        </div>
      </div>
    </div>
  );
}


