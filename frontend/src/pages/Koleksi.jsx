import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, addDays } from 'date-fns';
import {
  Sparkles,
  Search,
  Calendar as CalIcon,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import {
  kebayaData,
  kebayaCategories,
  getBookingKey,
  WEB_APP_URL,
  isApiConfigured,
} from '../data/products';

function ProductCard({ prod }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const totalImages = prod.images.length;

  const prevSlide = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSlideIdx((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
  };

  const nextSlide = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setSlideIdx((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 35 && totalImages > 1) {
      if (diff > 0) setSlideIdx((prev) => (prev === totalImages - 1 ? 0 : prev + 1));
      else setSlideIdx((prev) => (prev === 0 ? totalImages - 1 : prev - 1));
    }
  };

  return (
    <div className="bg-white rounded-2xl sm:rounded-3xl p-2 sm:p-3 border border-[#F4D6E1] shadow-sm hover:shadow-xl hover:shadow-[#C2547E]/15 hover:-translate-y-0.5 transition-all flex flex-col group">
      <div
        className="relative aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden bg-[#FCE8F0] select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={prod.images[slideIdx]}
          alt={`${prod.name} - ${prod.variants[slideIdx]?.label || ''}`}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-500"
        />

        {/* Badge Kode & Kategori */}
        <span className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold text-[#9E355E] flex items-center gap-1 shadow-sm">
          <Sparkles size={9} className="text-[#D46A92]" /> {prod.category}
        </span>

        {/* Badge Multi Varian */}
        {totalImages > 1 && (
          <span className="absolute top-2 right-2 bg-[#3A1E2B]/85 backdrop-blur text-white px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold flex items-center gap-1">
            <Layers size={9} /> {slideIdx + 1}/{totalImages}
          </span>
        )}

        {/* Tombol Geser Foto (Prev / Next) */}
        {totalImages > 1 && (
          <>
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Foto sebelumnya"
              className="absolute left-1.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/85 hover:bg-white text-[#3A1E2B] flex items-center justify-center shadow-md active:scale-95 transition"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Foto berikutnya"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/85 hover:bg-white text-[#3A1E2B] flex items-center justify-center shadow-md active:scale-95 transition"
            >
              <ChevronRight size={16} />
            </button>

            {/* Indikator Titik */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/35 backdrop-blur-sm px-2 py-1 rounded-full">
              {prod.images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSlideIdx(i);
                  }}
                  aria-label={`Pilih varian ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === slideIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/55'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-1.5 sm:p-2.5 flex-grow flex flex-col justify-between">
        <div>
          <p className="text-[10px] font-bold text-[#9E7585] tracking-wider uppercase">{prod.code}</p>
          <h3 className="font-serif font-bold text-[#3A1E2B] text-xs sm:text-base leading-snug mb-1.5 line-clamp-2">
            {prod.name}
          </h3>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-block bg-[#FCE8F0] border border-[#F4D6E1] text-[#9E355E] text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-lg">
              {prod.priceStart}
            </span>
            {totalImages > 1 && (
              <span className="text-[10px] font-semibold text-[#6D4758]">
                • {totalImages} Warna
              </span>
            )}
          </div>
        </div>

        <Link
          to={`/produk/${prod.code}?varian=${slideIdx}`}
          className="mt-3 flex items-center justify-center gap-1 w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white py-2 sm:py-2.5 rounded-xl text-[11px] sm:text-xs font-bold transition"
        >
          Detail & Order <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default function Koleksi() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('kategori') || 'Semua';

  const [selectedCategory, setSelectedCategory] = useState(
    kebayaCategories.includes(initialCat) ? initialCat : 'Semua'
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);

  const [bookedData, setBookedData] = useState({ kebaya: {} });
  const [isLoadingDB, setIsLoadingDB] = useState(isApiConfigured());

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    if (!isApiConfigured()) {
      setIsLoadingDB(false);
      return;
    }

    fetch(WEB_APP_URL)
      .then((res) => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then((data) => {
        setBookedData(data || { kebaya: {} });
        setIsLoadingDB(false);
      })
      .catch(() => setIsLoadingDB(false));
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedDate, selectedCategory]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'Semua') setSearchParams({});
    else setSearchParams({ kategori: cat });
  };
  
const allKebaya = Object.values(kebayaData).sort(
  (a, b) =>
    kebayaCategories.indexOf(a.category) - kebayaCategories.indexOf(b.category)
);

  const filteredKebaya = allKebaya.filter((prod) => {
    if (selectedCategory !== 'Semua' && prod.category !== selectedCategory) {
      return false;
    }
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const match =
        prod.name.toLowerCase().includes(q) ||
        prod.code.toLowerCase().includes(q) ||
        prod.category.toLowerCase().includes(q) ||
        prod.description.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (selectedDate) {
      const days = [0, 1, 2].map((i) => format(addDays(selectedDate, i), 'yyyy-MM-dd'));
      // Produk dianggap tersedia jika minimal 1 variannya ready pada 3 hari tersebut
      const anyVariantAvailable = prod.variants.some((v) => {
        const key = getBookingKey(prod.code, v.label);
        const blocked = bookedData?.kebaya?.[key]?.blockedDates || [];
        return !days.some((d) => blocked.includes(d));
      });
      if (!anyVariantAvailable) return false;
    }
    return true;
  });

  const totalPages = Math.ceil(filteredKebaya.length / itemsPerPage);
  const currentKebaya = filteredKebaya.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedDate(null);
    handleCategoryChange('Semua');
  };

  return (
    <div className="w-full bg-[#FFF8FA] min-h-screen pb-20">
      {/* HEADER */}
      <div className="bg-gradient-to-br from-[#3A1E2B] via-[#532439] to-[#8E2F55] py-12 sm:py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#F2A7C3]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#F6B4CD] font-bold mb-2">
            FLORITTA.ATTIRE Catalog
          </p>
          <h1 className="text-2xl sm:text-5xl font-serif text-white mb-2">Koleksi Kebaya</h1>
          <p className="text-[#F6DCE6] text-xs sm:text-base font-light">
            Geser foto pada produk bertanda multi-warna untuk melihat pilihan varian. Sewa 3 hari (H-1, Hari H, H+1).
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 -mt-7 relative z-20">
        {/* SEARCH, DATE & CATEGORY BAR */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl sm:rounded-3xl shadow-lg shadow-[#C2547E]/10 border border-[#F4D6E1] mb-6 space-y-3.5">
          <div className="flex flex-col md:flex-row gap-2.5 items-center">
            <div className="relative w-full flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C2547E]" size={17} />
              <input
                type="text"
                placeholder="Cari kebaya, warna, LD 120, atau kode..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 sm:py-3 bg-[#FFF8FA] border border-[#F4D6E1] rounded-xl sm:rounded-2xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-[#D46A92]"
              />
            </div>

            <div className="flex items-center w-full md:w-64 bg-[#FFF8FA] border border-[#F4D6E1] rounded-xl sm:rounded-2xl px-3.5 py-2.5">
              <CalIcon size={17} className="text-[#C2547E] mr-2 shrink-0" />
              <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                placeholderText={isLoadingDB ? 'Memuat jadwal...' : 'Cek Tanggal Ready...'}
                disabled={isLoadingDB}
                minDate={new Date()}
                className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#3A1E2B] outline-none cursor-pointer"
              />
              {selectedDate && (
                <button onClick={() => setSelectedDate(null)} className="text-gray-400 hover:text-rose-600">
                  <X size={16} />
                </button>
              )}
            </div>

            {(searchTerm || selectedDate || selectedCategory !== 'Semua') && (
              <button
                onClick={resetFilters}
                className="w-full md:w-auto text-xs font-bold text-rose-600 bg-rose-50 px-4 py-2.5 sm:py-3 rounded-xl hover:bg-rose-100 shrink-0"
              >
                Reset
              </button>
            )}
          </div>

          {/* KATEGORI PILLS (Scroll horizontal rapi di mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {kebayaCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-bold whitespace-nowrap transition shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#C2547E] text-white shadow-sm'
                    : 'bg-[#FFF8FA] text-[#6D4758] border border-[#F4D6E1] hover:bg-[#FCE8F0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* INFO JUMLAH */}
        <div className="flex items-center justify-between mb-4 px-1 text-xs text-[#7A5665]">
          <span>
            Menampilkan <strong className="text-[#3A1E2B]">{filteredKebaya.length}</strong> koleksi
            {selectedCategory !== 'Semua' ? ` kategori ${selectedCategory}` : ''}
          </span>
        </div>

        {/* GRID PRODUK */}
        {currentKebaya.length === 0 ? (
          <div className="text-center py-14 bg-white rounded-3xl border border-dashed border-[#E68DAE] px-4">
            <h3 className="text-lg sm:text-xl font-serif text-[#3A1E2B] mb-2">Kebaya tidak ditemukan</h3>
            <p className="text-xs sm:text-sm text-[#6D4758]">
              Coba ganti kata kunci, kategori, atau pilih tanggal acara lain.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {currentKebaya.map((prod) => (
              <ProductCard key={prod.code} prod={prod} />
            ))}
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 sm:gap-4 mt-10">
            <button
              onClick={() => {
                setCurrentPage((p) => Math.max(p - 1, 1));
                window.scrollTo({ top: 220, behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className="flex items-center gap-1 px-3.5 sm:px-4 py-2 bg-white border border-[#F4D6E1] rounded-xl text-xs sm:text-sm font-bold text-[#3A1E2B] disabled:opacity-40"
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <span className="text-xs sm:text-sm font-semibold text-[#6D4758]">
              Hal <strong className="text-[#C2547E]">{currentPage}</strong> / {totalPages}
            </span>
            <button
              onClick={() => {
                setCurrentPage((p) => Math.min(p + 1, totalPages));
                window.scrollTo({ top: 220, behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className="flex items-center gap-1 px-3.5 sm:px-4 py-2 bg-white border border-[#F4D6E1] rounded-xl text-xs sm:text-sm font-bold text-[#3A1E2B] disabled:opacity-40"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}