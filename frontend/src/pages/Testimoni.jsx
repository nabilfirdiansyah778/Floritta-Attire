import { Link } from 'react-router-dom';
import { Star, Quote, ArrowRight, MessageCircle, Heart, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

const ulasanData = [
  {
    id: 1,
    nama: 'Klien Wisuda',
    acara: 'Wisuda • Kebaya Biru Navy',
    waktu: '19.28',
    rating: 5,
    teks: 'Haii kaa ini ya aku spill fotonyaa.. Aku suka bgt sewa kebaya di floritta attire, koleksi kebayanya bagus" dan premiumm nyaman dan cocok untuk dipakee buat acara wisuda yg gonjrengg abiezz. Terimakasii 🤍',
  },
  {
    id: 2,
    nama: 'Klien Floritta',
    acara: 'Kebaya Brokat Emas',
    waktu: '10.51',
    rating: 5,
    teks: 'makasih yaa kakkk bintang 10000 buat florittaaa, puas bangeet happyyy 🥹🫶🏻',
  },
  {
    id: 3,
    nama: 'Klien Floritta',
    acara: 'Kebaya Motif Pink / Ungu',
    waktu: '20.02',
    rating: 5,
    teks: 'Makasi ya kaak, bajunya bagus bangetttt. Syukur bgt masih ada disini dan lebih bagusss 🫶🏻🫶🏻',
  },
  {
    id: 4,
    nama: 'Klien Floritta',
    acara: 'Set Kebaya Pink Payet',
    waktu: '17.29',
    rating: 5,
    teks: 'makasii yaa kak buat set kebayaanyaa bagus bgtt waktu di pake terus murahh bgtt 🥹💗',
  },
];

export default function Testimoni() {
  return (
    <div className="w-full min-h-screen bg-[#FFF8FA] py-12 sm:py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FCE8F0] text-xs font-bold uppercase tracking-[0.2em] text-[#C2547E] mb-3">
            <Heart size={12} className="fill-[#C2547E]" /> Real Client Reviews
          </span>
          <h1 className="text-2xl sm:text-5xl font-serif text-[#3A1E2B] mb-2">Testimoni Klien</h1>
          <p className="text-xs sm:text-base text-[#6D4758] max-w-lg mx-auto">
            {BUSINESS_INFO.tagline}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-12">
          {ulasanData.map((t) => (
            <div
              key={t.id}
              className="bg-white p-6 sm:p-7 rounded-3xl border border-[#F4D6E1] relative shadow-sm hover:shadow-lg hover:shadow-[#C2547E]/10 transition flex flex-col justify-between"
            >
              <div>
                <Quote size={32} className="text-[#FCE8F0] absolute top-5 right-5" />
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={15} className="text-[#D46A92] fill-[#D46A92]" />
                  ))}
                </div>
                <p className="text-[#4A2837] italic text-xs sm:text-base leading-relaxed mb-5 relative z-10">
                  "{t.teks}"
                </p>
              </div>

              <div className="border-t border-[#FCE8F0] pt-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif font-bold text-sm sm:text-base text-[#3A1E2B]">{t.nama}</h3>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#9E7585]">
                    <Clock size={11} /> {t.waktu} WIB
                  </span>
                </div>
                <span className="text-[11px] font-bold text-[#C2547E] bg-[#FCE8F0] px-3 py-1 rounded-full">
                  {t.acara}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/koleksi"
            className="inline-flex justify-center items-center gap-2 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-bold text-sm py-3.5 px-8 rounded-full transition shadow-md"
          >
            Lihat Katalog <ArrowRight size={17} />
          </Link>
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Floritta%20Attire,%20saya%20ingin%20tanya%20ketersediaan%20kebaya`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex justify-center items-center gap-2 bg-white hover:bg-[#FCE8F0] text-[#3A1E2B] border border-[#EAB8CC] font-bold text-sm py-3.5 px-8 rounded-full transition"
          >
            <MessageCircle size={17} className="text-[#C2547E]" /> Chat Admin
          </a>
        </div>
      </div>
    </div>
  );
}