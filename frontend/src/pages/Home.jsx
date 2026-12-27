import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  CalendarCheck,
  Heart,
  Scissors,
  MessageCircle,
  Clock,
  Shirt,
  Layers,
  ShieldCheck,
  Gem,
  CheckCircle2,
  Tag,
  Star,
} from 'lucide-react';
import { kebayaData, kebayaCategories, BUSINESS_INFO } from '../data/products';

export default function Home() {
  const featuredCodes = ['IVR-001', 'LUX-001', 'JGN-002', 'PRM-001'];
  const featuredKebaya = featuredCodes
    .map((code) => kebayaData[code])
    .filter(Boolean);

  const quickFittingRules = [
    { icon: Clock, title: 'Walk-In / Janji Fitting', desc: 'Sesuai jam operasional. Terakhir kedatangan pukul 17.00 WIB.' },
    { icon: Shirt, title: 'Wajib Inner / Manset', desc: 'Menutupi area ketiak. Tidak diperkenankan fitting memakai tanktop.' },
    { icon: Layers, title: 'Maksimal 3 Kebaya', desc: 'Maksimal try-on 3 kebaya per kedatangan agar tetap nyaman.' },
    { icon: CheckCircle2, title: 'Cek Stok Varian', desc: 'Cek ketersediaan tanggal per varian warna langsung di katalog.' },
  ];

  const promoSteps = [
    'Sewa kebaya pilihanmu di Floritta Attire.',
    'Berikan ulasan dan rating bintang 5 di Google Maps kami.',
    'Tunjukkan bukti ulasan kepada admin untuk langsung dapat potongan Rp 30.000.',
  ];

  return (
    <div className="w-full overflow-hidden bg-[#FFF8FA]">
      {/* 1. HERO SECTION */}
      <section className="relative pt-8 pb-16 lg:pt-14 lg:pb-24 px-4 overflow-hidden bg-gradient-to-br from-[#FDEBF2] via-[#FFF8FA] to-[#FCE4EE]">
        <div className="absolute -top-32 right-0 w-[26rem] h-[26rem] bg-[#F3A8C3]/35 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-[#E68DAE]/25 rounded-full blur-[110px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-center lg:text-left space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#F2C6D8] text-[#A83C66] text-[11px] sm:text-xs font-bold tracking-widest uppercase shadow-sm">
                <Sparkles size={13} className="text-[#D46A92]" /> Mulai Rp 50.000 • 8 Kategori Kebaya
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-serif text-[#3A1E2B] leading-[1.15] tracking-tight">
                Keindahan Detail &{' '}
                <span className="italic font-light text-[#C2547E] block sm:inline">
                  Sentuhan Timeless
                </span>{' '}
                di Setiap Momen Spesial.
              </h1>

              <p className="text-[#6D4758] text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed">
                <strong className="text-[#3A1E2B]">{BUSINESS_INFO.brandUpper}</strong> menghadirkan koleksi sewa kebaya lengkap dari Regular, Kutubaru, Janggan, Encim, Medium, Premium, Luxury, hingga Ivory untuk wisuda, lamaran, dan acara spesialmu.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <Link
                  to="/koleksi"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-semibold px-7 py-3.5 sm:py-4 rounded-full shadow-lg shadow-[#C2547E]/25 transition-all"
                >
                  Eksplorasi Katalog <ArrowRight size={18} />
                </Link>
                <Link
                  to="/snk"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/90 hover:bg-[#FCE8F0] text-[#3A1E2B] border border-[#EAB8CC] font-semibold px-7 py-3.5 sm:py-4 rounded-full transition"
                >
                  <Heart size={17} className="text-[#C2547E]" /> Rules Fitting & S&K
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2 max-w-lg mx-auto lg:mx-0">
                <div className="bg-white/85 border border-[#F4D6E1] rounded-2xl p-3 text-center shadow-sm">
                  <p className="font-serif font-bold text-base sm:text-xl text-[#9E355E]">80+ Model</p>
                  <p className="text-[10px] sm:text-[11px] text-[#7A5665] font-medium">8 Kategori Lengkap</p>
                </div>
                <div className="bg-white/85 border border-[#F4D6E1] rounded-2xl p-3 text-center shadow-sm">
                  <p className="font-serif font-bold text-base sm:text-xl text-[#9E355E]">3 Hari</p>
                  <p className="text-[10px] sm:text-[11px] text-[#7A5665] font-medium">Sewa H-1 s/d H+1</p>
                </div>
                <div className="bg-white/85 border border-[#F4D6E1] rounded-2xl p-3 text-center shadow-sm">
                  <p className="font-serif font-bold text-base sm:text-xl text-[#9E355E]">50K+</p>
                  <p className="text-[10px] sm:text-[11px] text-[#7A5665] font-medium">Harga Terjangkau</p>
                </div>
              </div>
            </div>

            {/* Kanan: Editorial Collage */}
            <div className="lg:col-span-6 relative pt-2 lg:pt-0">
              <div className="relative max-w-md lg:max-w-lg mx-auto">
                <div className="grid grid-cols-12 gap-3 sm:gap-4 items-end">
                  <div className="col-span-7">
                    <div className="aspect-[3/4] rounded-[1.8rem] sm:rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl shadow-[#C2547E]/20 bg-[#FCE8F0]">
                      <img
                        src={kebayaData['IVR-001']?.images[0]}
                        alt="Kebaya Ivory Studio Butter Yellow"
                        className="w-full h-full object-cover object-top hover:scale-105 transition duration-700"
                      />
                    </div>
                  </div>
                  <div className="col-span-5 space-y-3 sm:space-y-4">
                    <div className="bg-[#3A1E2B] text-white p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl shadow-xl border border-[#D46A92]/40">
                      <div className="flex items-center gap-1.5 text-[#F6B4CD] text-[10px] font-bold uppercase tracking-widest mb-1">
                        <Sparkles size={11} /> Multi Varian
                      </div>
                      <p className="font-serif text-sm sm:text-base font-bold leading-snug">Cek Real-Time</p>
                      <p className="text-[10px] sm:text-[11px] text-[#E5C8D4] mt-0.5">Jadwal per warna</p>
                    </div>
                    <div className="aspect-[3/4] rounded-[1.5rem] sm:rounded-[1.8rem] overflow-hidden border-4 border-white shadow-xl shadow-[#C2547E]/15 bg-[#FCE8F0]">
                      <img
                        src={kebayaData['LUX-001']?.images[0]}
                        alt="Kebaya Lux Maroon ByWafa"
                        className="w-full h-full object-cover object-top hover:scale-105 transition duration-700"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RIBBON HIGHLIGHT */}
      <div className="bg-[#3A1E2B] text-[#FDECF2] py-3.5 px-4 border-y border-[#D46A92]/30">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-2 text-[10px] sm:text-xs font-bold uppercase tracking-[0.18em]">
          <span className="flex items-center gap-1.5"><Sparkles size={13} className="text-[#F2A7C3]" /> 8 Kategori Kebaya</span>
          <span className="flex items-center gap-1.5"><Scissors size={13} className="text-[#F2A7C3]" /> Tersedia Ukuran s/d LD 120</span>
          <span className="flex items-center gap-1.5"><CalendarCheck size={13} className="text-[#F2A7C3]" /> Sewa 3 Hari</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={13} className="text-[#F2A7C3]" /> Free Laundry</span>
        </div>
      </div>

      {/* 3. BANNER PROMO SPESIAL (RESPONSIVE MOBILE & DESKTOP) */}
      <section className="py-10 sm:py-14 px-4 max-w-6xl mx-auto">
        <div className="bg-white rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-7 lg:p-9 border border-[#F4D6E1] shadow-xl shadow-[#C2547E]/10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Poster Promo (Utuh & tidak terpotong di mobile maupun desktop) */}
            <div className="lg:col-span-5">
              <div className="w-full max-w-md mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border-2 border-[#F4D6E1] bg-[#FFF8FA] shadow-md">
                <img
                  src="/banner.webp"
                  alt="Promo Spesial Floritta Attire - Potongan Rp 30.000 Ulasan Google Maps"
                  loading="lazy"
                  className="w-full h-auto block object-contain"
                />
              </div>
            </div>

            {/* Detail Promo & CTA */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-4 sm:space-y-5 px-1 sm:px-2">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FCE8F0] border border-[#F2C6D8] text-[#A83C66] text-[11px] font-bold uppercase tracking-widest">
                <Tag size={13} className="text-[#C2547E]" /> Promo Spesial Floritta Attire
              </div>

              <h2 className="text-2xl sm:text-4xl font-serif text-[#3A1E2B] leading-tight">
                Dapatkan Potongan{' '}
                <span className="text-[#C2547E] font-bold">Rp 30.000</span>{' '}
                dengan Ulasan Google Maps
              </h2>

              <p className="text-xs sm:text-base text-[#6D4758] leading-relaxed">
                Berlaku untuk setiap penyewaan kebaya di <strong>{BUSINESS_INFO.brand}</strong>. Cukup bagikan pengalaman terbaikmu melalui ulasan di Google Maps kami.
              </p>

              <div className="space-y-2.5 text-left bg-[#FFF8FA] border border-[#F4D6E1] rounded-2xl p-4 sm:p-5">
                {promoSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#C2547E] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-[#4A2837] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Floritta%20Attire,%20saya%20ingin%20tanya%20promo%20potongan%20Rp%2030.000%20ulasan%20Google%20Maps`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full shadow-md transition"
                >
                  <Star size={16} /> Klaim Promo via WhatsApp
                </a>
                <Link
                  to="/koleksi"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FCE8F0] text-[#3A1E2B] border border-[#EAB8CC] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-full transition"
                >
                  Pilih Kebaya Sekarang <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PILIH KATEGORI CEPAT */}
      <section className="py-10 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C2547E] mb-1">Jelajahi Kategori</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-[#3A1E2B]">Pilih Koleksi Sesuai Acaramu</h2>
        </div>
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {kebayaCategories.filter((c) => c !== 'Semua').map((cat) => (
            <Link
              key={cat}
              to={`/koleksi?kategori=${encodeURIComponent(cat)}`}
              className="px-5 py-2.5 rounded-full bg-white border border-[#F4D6E1] hover:border-[#C2547E] hover:bg-[#FCE8F0] text-xs sm:text-sm font-bold text-[#3A1E2B] transition shadow-sm"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* 5. KOLEKSI TERFAVORIT */}
      <section className="py-10 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 gap-3 text-center md:text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#C2547E] mb-1">Curated Selection</p>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#3A1E2B]">Koleksi Kebaya Terfavorit</h2>
          </div>
          <Link
            to="/koleksi"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#C2547E] hover:text-[#3A1E2B] border-b-2 border-[#E68DAE] pb-1 transition"
          >
            Lihat Semua Koleksi <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {featuredKebaya.map((prod) => (
            <Link
              key={prod.code}
              to={`/produk/${prod.code}`}
              className="group bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-3 border border-[#F4D6E1] shadow-sm hover:shadow-xl hover:shadow-[#C2547E]/15 hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-[#FCE8F0] mb-3">
                <img
                  src={prod.images[0]}
                  alt={prod.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded-full text-[10px] font-bold text-[#9E355E] shadow-sm">
                  {prod.category}
                </span>
                {prod.hasMultipleVariants && (
                  <span className="absolute bottom-2 right-2 bg-[#3A1E2B]/85 text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                    {prod.variants.length} Warna
                  </span>
                )}
              </div>
              <div className="px-1 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-[#3A1E2B] text-xs sm:text-base leading-snug mb-1 line-clamp-2">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-bold text-[#C2547E]">{prod.priceStart} / 3 Hari</p>
                </div>
                <span className="mt-2.5 block text-center text-[11px] sm:text-xs font-bold py-2 rounded-xl bg-[#FCE8F0] text-[#9E355E] group-hover:bg-[#C2547E] group-hover:text-white transition">
                  Cek Tanggal & Order
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. RULES FITTING */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto bg-gradient-to-br from-[#FCE8F0] via-[#FFF3F7] to-[#FADCE8] rounded-[2rem] sm:rounded-[2.5rem] p-5 sm:p-10 border border-[#F2C6D8]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#C2547E] text-[11px] font-bold uppercase tracking-widest mb-2.5 shadow-sm">
                <Heart size={12} className="fill-[#C2547E]" /> Mohon Dibaca Sebelum Fitting
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif text-[#3A1E2B]">Rules Fitting Kebaya</h2>
            </div>
            <Link
              to="/snk"
              className="inline-flex items-center justify-center gap-2 bg-[#3A1E2B] hover:bg-[#C2547E] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition shadow-md shrink-0"
            >
              Baca Rules & S&K Lengkap <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {quickFittingRules.map((rule, idx) => (
              <div key={idx} className="bg-white/95 p-4 sm:p-5 rounded-2xl border border-[#F4D6E1] shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#FCE8F0] text-[#C2547E] flex items-center justify-center mb-3">
                  <rule.icon size={19} />
                </div>
                <h3 className="font-serif font-bold text-base sm:text-lg text-[#3A1E2B] mb-1">{rule.title}</h3>
                <p className="text-xs sm:text-sm text-[#6D4758] leading-relaxed">{rule.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#3A1E2B] via-[#512438] to-[#8E2F55] text-white rounded-[2rem] sm:rounded-[2.5rem] p-7 sm:p-12 text-center shadow-2xl">
          <Gem size={30} className="text-[#F6B4CD] mx-auto mb-3" />
          <h2 className="text-2xl sm:text-4xl font-serif mb-3">Siap Tampil Memukau Bersama {BUSINESS_INFO.brand}?</h2>
          <p className="text-[#F6DCE6] text-xs sm:text-base max-w-xl mx-auto leading-relaxed mb-7">
            Konsultasikan warna, ukuran LD, atau cek ketersediaan tanggal kebaya impianmu bersama admin kami.
          </p>
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Floritta%20Attire,%20saya%20ingin%20tanya%20ketersediaan%20kebaya`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#FCE8F0] text-[#3A1E2B] font-bold text-sm px-7 py-3.5 rounded-full transition shadow-lg"
          >
            <MessageCircle size={18} className="text-[#C2547E]" /> Hubungi Admin via WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}