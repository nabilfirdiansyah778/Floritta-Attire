import { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, addDays } from 'date-fns';
import {
  CalendarCheck,
  ArrowLeft,
  Tag,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Package,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import {
  kebayaData,
  getBookingKey,
  BUSINESS_INFO,
  WEB_APP_URL,
  isApiConfigured,
} from '../data/products';

const parseLocalDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

export default function DetailProduk() {
  const { code } = useParams();
  const [searchParams] = useSearchParams();
  const product = kebayaData[code];

  const initialVariantIdx = Number(searchParams.get('varian') || 0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(
    product && initialVariantIdx >= 0 && initialVariantIdx < product.variants.length
      ? initialVariantIdx
      : 0
  );

  const [apiData, setApiData] = useState({ kebaya: {} });
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(0);
  const [notif, setNotif] = useState({ type: '', message: '' });

  const touchStartX = useRef(0);

  useEffect(() => {
    if (!isApiConfigured()) return;

    fetch(WEB_APP_URL)
      .then((res) => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then((data) => setApiData(data || { kebaya: {} }))
      .catch(() => {});
  }, [code]);

  const activeVariant = product?.variants?.[selectedVariantIdx] || product?.variants?.[0];
  const bookingKey = activeVariant ? getBookingKey(code, activeVariant.label) : '';

  const bookedKebayaDates = useMemo(
    () => apiData?.kebaya?.[bookingKey]?.blockedDates || [],
    [apiData, bookingKey]
  );

  const excludeDateObjects = useMemo(
    () => bookedKebayaDates.map(parseLocalDate),
    [bookedKebayaDates]
  );

  // Reset tanggal pilihan jika ganti varian dan ternyata bentrok
  useEffect(() => {
    if (!selectedDate) return;
    const selected3Days = [0, 1, 2].map((i) => format(addDays(selectedDate, i), 'yyyy-MM-dd'));
    if (selected3Days.some((d) => bookedKebayaDates.includes(d))) {
      setSelectedDate(null);
      setNotif({
        type: 'error',
        message: `Tanggal sebelumnya sudah terbooking pada ${activeVariant?.label}. Silakan pilih tanggal lain.`,
      });
    } else {
      setNotif({ type: '', message: '' });
    }
  }, [selectedVariantIdx, bookedKebayaDates]);

  if (!product) {
    return (
      <div className="p-16 text-center">
        <p className="text-xl font-serif text-[#3A1E2B] mb-4">Produk tidak ditemukan.</p>
        <Link to="/koleksi" className="text-sm font-bold text-[#C2547E] underline">
          Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const totalVariants = product.variants.length;

  const handleSwipeStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleSwipeEnd = (e) => {
    if (totalVariants <= 1) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) setSelectedVariantIdx((p) => (p === totalVariants - 1 ? 0 : p + 1));
      else setSelectedVariantIdx((p) => (p === 0 ? totalVariants - 1 : p - 1));
    }
  };

  const handleDateSelect = (date) => {
    const selected3Days = [0, 1, 2].map((i) => format(addDays(date, i), 'yyyy-MM-dd'));
    if (selected3Days.some((d) => bookedKebayaDates.includes(d))) {
      setNotif({
        type: 'error',
        message: `Rentang sewa 3 hari bentrok pada ${activeVariant.label}. Silakan pilih tanggal lain.`,
      });
      setSelectedDate(null);
    } else {
      setNotif({ type: 'success', message: '' });
      setSelectedDate(date);
    }
  };

  const handlePesanWA = () => {
    if (!selectedDate) {
      return setNotif({ type: 'error', message: 'Pilih tanggal mulai sewa (H-1) terlebih dahulu ya!' });
    }
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    const startStr = `${selectedDate.getDate()} ${months[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
    const endD = addDays(selectedDate, 2);
    const endStr = `${endD.getDate()} ${months[endD.getMonth()]} ${endD.getFullYear()}`;

    const pkg = product.packages[selectedPackage];
    const varianLine = product.hasMultipleVariants
      ? `• Varian Warna: ${activeVariant.label}%0A`
      : '';

    const textWa =
      `Halo Admin Floritta Attire! Saya ingin booking:%0A` +
      `• Kode Kebaya: ${code}%0A` +
      `• Produk: ${product.name}%0A` +
      varianLine +
      `• Paket: ${pkg.label} (${pkg.price})%0A` +
      `• Tanggal Sewa 3 Hari: ${startStr} s/d ${endStr}%0A%0A` +
      `Apakah jadwal tersebut masih available?`;

    window.open(`https://wa.me/${BUSINESS_INFO.waNumber}?text=${textWa}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FFF8FA] py-6 sm:py-8 px-3 sm:px-4">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/koleksi"
          className="inline-flex items-center gap-2 text-[#6D4758] hover:text-[#C2547E] font-bold mb-5 uppercase text-xs tracking-widest transition"
        >
          <ArrowLeft size={16} /> Kembali ke Katalog
        </Link>

        <div className="bg-white rounded-3xl sm:rounded-[2rem] shadow-xl shadow-[#C2547E]/10 border border-[#F4D6E1] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* GALERI FOTO + SWIPE */}
          <div className="lg:col-span-5 bg-[#FCE8F0] flex flex-col">
            <div
              className="relative aspect-[3/4] lg:flex-1 w-full overflow-hidden select-none"
              onTouchStart={handleSwipeStart}
              onTouchEnd={handleSwipeEnd}
            >
              <img
                src={activeVariant.image}
                alt={`${product.name} - ${activeVariant.label}`}
                className="w-full h-full object-cover object-top"
              />

              {totalVariants > 1 && (
                <>
                  <span className="absolute top-3 right-3 bg-[#3A1E2B]/85 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Layers size={12} /> {activeVariant.label} ({selectedVariantIdx + 1}/{totalVariants})
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedVariantIdx((p) => (p === 0 ? totalVariants - 1 : p - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#3A1E2B] flex items-center justify-center shadow-lg active:scale-95"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedVariantIdx((p) => (p === totalVariants - 1 ? 0 : p + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 text-[#3A1E2B] flex items-center justify-center shadow-lg active:scale-95"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            {/* THUMBNAIL VARIAN DI BAWAH FOTO */}
            {totalVariants > 1 && (
              <div className="p-3 bg-white border-t border-[#F4D6E1] flex gap-2.5 overflow-x-auto">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`relative shrink-0 w-16 h-20 rounded-xl overflow-hidden border-2 transition ${
                      selectedVariantIdx === idx
                        ? 'border-[#C2547E] ring-2 ring-[#C2547E]/30 scale-105'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={v.image} alt={v.label} className="w-full h-full object-cover object-top" />
                    <span className="absolute bottom-0 inset-x-0 bg-black/55 text-white text-[9px] font-bold text-center py-0.5">
                      {v.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* DETAIL & BOOKING */}
          <div className="lg:col-span-7 p-5 sm:p-8 lg:p-10 space-y-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-2.5">
                <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-[#FCE8F0] text-[#C2547E] border border-[#F4D6E1]">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-full bg-[#FFF8FA] text-[#3A1E2B] border border-[#F4D6E1]">
                  <Tag size={11} /> {code}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-serif text-[#3A1E2B] mb-2">{product.name}</h1>
              <p className="text-xs sm:text-sm text-[#6D4758] leading-relaxed">{product.description}</p>
            </div>

            {/* SPESIFIKASI */}
            <div className="bg-[#FFF8FA] p-4 rounded-2xl border border-[#F4D6E1] space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-2.5">
                <Package size={16} className="text-[#C2547E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-[#C2547E] tracking-wider">Kelengkapan</p>
                  <p className="font-semibold text-[#3A1E2B] mt-0.5">{product.include}</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#FCE8F0]">
                <div className="flex items-start gap-2">
                  <Sparkles size={15} className="text-[#C2547E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#C2547E] tracking-wider">Ukuran / LD</p>
                    <p className="font-semibold text-[#3A1E2B]">{product.ld}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 size={15} className="text-[#C2547E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#C2547E] tracking-wider">Harga Sewa</p>
                    <p className="font-bold text-[#9E355E]">{product.priceStart} / 3 Hari</p>
                  </div>
                </div>
              </div>
            </div>

            {/* PILIH VARIAN (JIKA MULTI-WARNA) */}
            {product.hasMultipleVariants && (
              <div>
                <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#3A1E2B] mb-2.5">
                  1. Pilih Varian Warna
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition ${
                        selectedVariantIdx === idx
                          ? 'bg-[#3A1E2B] text-white border-[#3A1E2B] shadow-md'
                          : 'bg-white text-[#3A1E2B] border-[#F4D6E1] hover:bg-[#FFF8FA]'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PILIH TANGGAL SEWA PER VARIAN */}
            <div>
              <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#3A1E2B] mb-2">
                {product.hasMultipleVariants ? '2.' : '1.'} Pilih Tanggal Mulai Sewa / H-1 (Durasi 3 Hari)
              </h3>
              {product.hasMultipleVariants && (
                <p className="text-xs text-[#7A5665] mb-2.5">
                  Menampilkan kalender ketersediaan khusus untuk <strong>{activeVariant.label}</strong>.
                </p>
              )}

              <div className="bg-[#FFF8FA] border border-[#F4D6E1] rounded-2xl p-3 sm:p-4 flex justify-center overflow-x-auto">
                <DatePicker
                  selected={selectedDate}
                  onChange={handleDateSelect}
                  inline
                  minDate={new Date()}
                  excludeDates={excludeDateObjects}
                  dayClassName={(date) =>
                    bookedKebayaDates.includes(format(date, 'yyyy-MM-dd'))
                      ? 'text-rose-500 line-through bg-rose-50 font-bold rounded-full'
                      : 'rounded-full'
                  }
                />
              </div>

              {notif.type === 'error' && (
                <div className="mt-3 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2 text-xs font-semibold text-rose-700">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" /> {notif.message}
                </div>
              )}

              {selectedDate && (
                <div className="mt-3 p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3">
                  <CalendarCheck className="text-emerald-700 shrink-0 mt-0.5" size={19} />
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-emerald-950">
                      Jadwal Tersedia ({product.hasMultipleVariants ? activeVariant.label : code})!
                    </p>
                    <p className="text-[11px] sm:text-xs text-emerald-800 mt-0.5">
                      Masa Sewa 3 Hari: <strong>{format(selectedDate, 'dd MMM yyyy')}</strong> s/d{' '}
                      <strong>{format(addDays(selectedDate, 2), 'dd MMM yyyy')}</strong>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* TOMBOL BOOKING WHATSAPP */}
            <button
              onClick={handlePesanWA}
              className="w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white py-3.5 sm:py-4 rounded-2xl font-bold text-sm sm:text-base tracking-wide shadow-xl shadow-[#C2547E]/25 transition-all"
            >
              Booking Sekarang via WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}