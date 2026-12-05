import { useState, useEffect, useMemo } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { format, addDays } from 'date-fns';
import {
  ShieldCheck,
  Search,
  Calendar as CalIcon,
  User,
  Info,
  History,
  Filter,
  AlertCircle,
  Sparkles,
  Layers,
} from 'lucide-react';
import {
  kebayaData,
  getBookingKey,
  WEB_APP_URL,
  isApiConfigured,
} from '../data/products';

const parseLocalDate = (dateStr) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
};

const formatTanggalTampil = (val) => {
  if (!val) return '-';
  // Jika format YYYY-MM-DD, parse lokal agar tidak geser zona waktu
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(val).trim())) {
    return format(parseLocalDate(String(val).trim()), 'dd MMM yyyy');
  }
  const d = new Date(val);
  if (Number.isNaN(d.getTime())) return String(val);
  return format(d, 'dd MMM yyyy');
};

const ADMIN_PIN = 'adminflorita';

export default function Dashboard() {
  const [isLogin, setIsLogin] = useState(false);
  const [pin, setPin] = useState('');
  const [apiData, setApiData] = useState({ kebaya: {} });
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('input');

  const [searchKebaya, setSearchKebaya] = useState('');
  const [dateError, setDateError] = useState('');

  const firstCode = Object.keys(kebayaData)[0];
  const [form, setForm] = useState({
    kebayaCode: firstCode,
    variantLabel: kebayaData[firstCode]?.variants?.[0]?.label || 'Varian 1',
    name: '',
    phone: '',
    note: '',
    eventDate: null,
  });

  const [searchClient, setSearchClient] = useState('');
  const [viewHistory, setViewHistory] = useState(false);

  useEffect(() => {
    if (isLogin) fetchData();
  }, [isLogin]);

  const filteredKebayaEntries = useMemo(() => {
    const q = searchKebaya.toLowerCase();
    return Object.entries(kebayaData).filter(
      ([code, data]) =>
        code.toLowerCase().includes(q) ||
        data.name.toLowerCase().includes(q) ||
        data.category.toLowerCase().includes(q)
    );
  }, [searchKebaya]);

  const selectedProduct = kebayaData[form.kebayaCode];
  const selectedVariantObj =
    selectedProduct?.variants?.find((v) => v.label === form.variantLabel) ||
    selectedProduct?.variants?.[0];

  const handleKebayaChange = (newCode) => {
    const prod = kebayaData[newCode];
    setForm((prev) => ({
      ...prev,
      kebayaCode: newCode,
      variantLabel: prod?.variants?.[0]?.label || 'Varian 1',
    }));
  };

  useEffect(() => {
    if (filteredKebayaEntries.length > 0) {
      const stillValid = filteredKebayaEntries.some(([c]) => c === form.kebayaCode);
      if (!stillValid) {
        handleKebayaChange(filteredKebayaEntries[0][0]);
      }
    }
  }, [filteredKebayaEntries]);

  const fetchData = () => {
    if (!isApiConfigured()) {
      setApiData({ kebaya: {} });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    fetch(WEB_APP_URL)
      .then((res) => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then((data) => {
        setApiData(data || { kebaya: {} });
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));
  };

  const activeBookingKey = getBookingKey(form.kebayaCode, form.variantLabel);

  const kebayaBlockedDates = useMemo(
    () => apiData?.kebaya?.[activeBookingKey]?.blockedDates || [],
    [apiData, activeBookingKey]
  );

  const excludeDateObjects = useMemo(
    () => kebayaBlockedDates.map(parseLocalDate),
    [kebayaBlockedDates]
  );

  useEffect(() => {
    if (!form.eventDate) {
      setDateError('');
      return;
    }
    const selected3Days = [0, 1, 2].map((i) => format(addDays(form.eventDate, i), 'yyyy-MM-dd'));
    const conflict = selected3Days.some((d) => kebayaBlockedDates.includes(d));

    if (conflict) {
      setDateError(
        `Tanggal 3 hari yang dipilih bentrok pada ${form.kebayaCode} (${form.variantLabel}). Silakan pilih tanggal atau varian lain.`
      );
    } else {
      setDateError('');
    }
  }, [form.eventDate, kebayaBlockedDates, form.kebayaCode, form.variantLabel]);

  const handleDateChange = (date) => {
    if (!date) return;
    const selected3Days = [0, 1, 2].map((i) => format(addDays(date, i), 'yyyy-MM-dd'));
    if (selected3Days.some((d) => kebayaBlockedDates.includes(d))) {
      setDateError(`Rentang sewa 3 hari bentrok pada ${form.kebayaCode} (${form.variantLabel}).`);
      setForm((prev) => ({ ...prev, eventDate: null }));
    } else {
      setDateError('');
      setForm((prev) => ({ ...prev, eventDate: date }));
    }
  };

  if (!isLogin) {
    return (
      <div className="flex justify-center items-center min-h-[75vh] bg-[#FFF8FA] px-4">
        <div className="bg-white p-7 sm:p-8 rounded-3xl shadow-xl shadow-[#C2547E]/10 max-w-sm w-full border border-[#F4D6E1] text-center">
          <ShieldCheck size={46} className="text-[#C2547E] mx-auto mb-3" />
          <h2 className="text-2xl font-serif text-[#3A1E2B] mb-5">Admin Floritta Attire</h2>
          <input
            type="password"
            placeholder="Masukkan PIN Admin"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && pin === ADMIN_PIN && setIsLogin(true)}
            className="w-full p-3.5 border border-[#F4D6E1] rounded-xl mb-4 text-center tracking-widest outline-none focus:ring-2 focus:ring-[#D46A92] bg-[#FFF8FA]"
          />
          <button
            onClick={() => {
              if (pin === ADMIN_PIN) setIsLogin(true);
              else alert('PIN salah!');
            }}
            className="w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] text-white p-3.5 rounded-xl font-bold hover:from-[#3A1E2B] hover:to-[#3A1E2B] transition"
          >
            Masuk Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleSimpan = () => {
    if (!isApiConfigured()) {
      return alert('WEB_APP_URL di src/data/products.js belum diisi. Deploy Google Apps Script terlebih dahulu.');
    }
    if (!form.eventDate || !form.name) {
      return alert('Lengkapi Nama Klien dan Tanggal Mulai Sewa terlebih dahulu!');
    }
    if (dateError) {
      return alert('Masih ada bentrok jadwal! Silakan ganti tanggal atau varian.');
    }

    const datesToBlock = [0, 1, 2].map((i) => format(addDays(form.eventDate, i), 'yyyy-MM-dd'));
    const startBlock = form.eventDate;
    const endBlock = addDays(form.eventDate, 2);
    const idNow = new Date().getTime();

    const payload = {
      kebaya: {
        code: form.kebayaCode,
        variant: form.variantLabel,
        bookingKey: activeBookingKey,
        dates: datesToBlock,
        detail: {
          id: `FLR-${idNow}`,
          productName: selectedProduct.name,
          name: form.name,
          phone: form.phone,
          note: form.note,
          startDateYMD: format(startBlock, 'yyyy-MM-dd'),
          bookingStart: format(startBlock, 'dd MMM yyyy'),
          dateISO: startBlock.toISOString(),
          blocks: `${format(startBlock, 'dd/MM')} - ${format(endBlock, 'dd/MM')}`,
        },
      },
    };

    setIsLoading(true);
    fetch(WEB_APP_URL, { method: 'POST', body: JSON.stringify(payload) })
      .then(() => {
        alert(
          `Jadwal ${selectedProduct.name} (${form.variantLabel}) berhasil disimpan & diblokir 3 hari!`
        );
        setForm({ ...form, name: '', phone: '', note: '', eventDate: null });
        setDateError('');
        fetchData();
      })
      .catch(() => {
        alert('Gagal menyimpan. Cek koneksi / URL Apps Script.');
        setIsLoading(false);
      });
  };

  let allBookings = [];
  Object.values(apiData.kebaya || {}).forEach((obj) => {
    (obj.details || []).forEach((d) => allBookings.push(d));
  });

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filteredBookings = allBookings
    .filter((b) => {
      const q = searchClient.toLowerCase();
      return (
        (b.name || '').toLowerCase().includes(q) ||
        (b.code || '').toLowerCase().includes(q) ||
        (b.productName || '').toLowerCase().includes(q) ||
        (b.variant || '').toLowerCase().includes(q)
      );
    })
    .filter((b) => {
      const d = new Date(b.dateISO || b.bookingStart);
      if (Number.isNaN(d.getTime())) return !viewHistory;
      return viewHistory ? d < today : d >= today;
    })
    .sort((a, b) => {
      const da = new Date(a.dateISO || a.bookingStart);
      const db = new Date(b.dateISO || b.bookingStart);
      return viewHistory ? db - da : da - db;
    });

  return (
    <div className="max-w-6xl mx-auto py-7 sm:py-10 px-3 sm:px-4 min-h-screen">
      {/* TABS UTAMA */}
      <div className="grid grid-cols-2 sm:flex gap-2 mb-6 sm:mb-8 bg-white p-1.5 sm:p-2 rounded-2xl border border-[#F4D6E1] w-full sm:w-max mx-auto shadow-sm">
        <button
          onClick={() => setActiveTab('input')}
          className={`px-3 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
            activeTab === 'input' ? 'bg-[#C2547E] text-white' : 'text-[#6D4758] hover:bg-[#FFF8FA]'
          }`}
        >
          1. Input Jadwal
        </button>
        <button
          onClick={() => setActiveTab('list')}
          className={`px-3 sm:px-6 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition ${
            activeTab === 'list' ? 'bg-[#C2547E] text-white' : 'text-[#6D4758] hover:bg-[#FFF8FA]'
          }`}
        >
          2. Daftar Jadwal
        </button>
      </div>

      {!isApiConfigured() && (
        <div className="mb-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
          <AlertCircle size={18} className="shrink-0 text-amber-600 mt-0.5" />
          <span>
            <strong>Mode Preview:</strong> Isi <code className="font-mono font-bold">WEB_APP_URL</code> di{' '}
            <code className="font-mono">src/data/products.js</code> dengan URL Google Apps Script untuk sinkronisasi ke Google Sheet.
          </span>
        </div>
      )}

      <div className="bg-white rounded-3xl sm:rounded-[2rem] shadow-xl shadow-[#C2547E]/10 border border-[#F4D6E1] p-4 sm:p-8">
        {activeTab === 'input' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="space-y-4 sm:space-y-5">
              <div className="border-b border-[#FCE8F0] pb-3">
                <h3 className="text-lg sm:text-xl font-serif text-[#3A1E2B]">Form Order Kebaya (Per Varian)</h3>
                <p className="text-xs text-[#7A5665] mt-0.5">
                  Setiap input otomatis memblokir jadwal selama <strong>3 hari</strong> khusus untuk varian yang dipilih.
                </p>
              </div>

              {/* PILIH KEBAYA & VARIAN */}
              <div className="p-3.5 sm:p-4 bg-[#FFF8FA] rounded-2xl border border-[#F4D6E1] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#C2547E] flex items-center gap-1">
                    <Sparkles size={13} /> Pilih Kebaya & Varian
                  </span>
                  <input
                    type="text"
                    placeholder="Cari kode / nama / kategori..."
                    value={searchKebaya}
                    onChange={(e) => setSearchKebaya(e.target.value)}
                    className="w-full sm:w-48 px-2.5 py-1.5 text-xs bg-white border border-[#F4D6E1] rounded-lg outline-none focus:border-[#D46A92]"
                  />
                </div>

                <div className="flex gap-3 items-start">
                  <img
                    src={selectedVariantObj?.image}
                    alt="preview"
                    className="w-16 h-20 rounded-xl object-cover object-top border border-[#F4D6E1] shrink-0 bg-white"
                  />
                  <div className="flex-1 min-w-0 space-y-2">
                    <select
                      value={form.kebayaCode}
                      onChange={(e) => handleKebayaChange(e.target.value)}
                      className="w-full p-2.5 bg-white border border-[#F4D6E1] rounded-xl text-xs sm:text-sm font-semibold outline-none"
                    >
                      {filteredKebayaEntries.length > 0 ? (
                        filteredKebayaEntries.map(([c, d]) => (
                          <option key={c} value={c}>
                            [{d.category}] {c} - {d.name}
                          </option>
                        ))
                      ) : (
                        <option value="">Tidak ditemukan...</option>
                      )}
                    </select>

                    {/* SELECTOR VARIAN JIKA MULTI-WARNA */}
                    {selectedProduct?.hasMultipleVariants && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-bold uppercase text-[#6D4758] flex items-center gap-1 mr-1">
                          <Layers size={11} className="text-[#C2547E]" /> Varian:
                        </span>
                        {selectedProduct.variants.map((v) => (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setForm((prev) => ({ ...prev, variantLabel: v.label }))}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                              form.variantLabel === v.label
                                ? 'bg-[#3A1E2B] text-white border-[#3A1E2B]'
                                : 'bg-white text-[#3A1E2B] border-[#F4D6E1]'
                            }`}
                          >
                            {v.label}
                          </button>
                        ))}
                      </div>
                    )}

                    <p className="text-[11px] text-[#7A5665]">
                      {selectedProduct?.priceStart} • Key: <code className="font-mono">{activeBookingKey}</code>
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#6D4758] mb-1">Nama Klien *</label>
                  <input
                    type="text"
                    placeholder="Nama penyewa"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full p-3 border border-[#F4D6E1] rounded-xl bg-[#FFF8FA] focus:bg-white outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6D4758] mb-1">No. WhatsApp</label>
                  <input
                    type="text"
                    placeholder="08..."
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-3 border border-[#F4D6E1] rounded-xl bg-[#FFF8FA] focus:bg-white outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6D4758] mb-1">Catatan (DP / Ukuran / Kelengkapan)</label>
                <input
                  type="text"
                  placeholder="Misal: DP 50k, ambil jam 14.00, hijab + jarik"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  className="w-full p-3 border border-[#F4D6E1] rounded-xl bg-[#FFF8FA] focus:bg-white outline-none text-sm"
                />
              </div>
            </div>

            {/* KALENDER BLOKIR 3 HARI */}
            <div className="bg-[#FFF8FA] p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#F4D6E1] flex flex-col justify-between space-y-5">
              <div>
                <h3 className="text-lg sm:text-xl font-serif text-[#3A1E2B] border-b border-[#F4D6E1] pb-3 mb-2">
                  Pilih Tanggal Mulai / H-1 (Blokir 3 Hari)
                </h3>
                <p className="text-xs text-[#7A5665] mb-3">
                  Tanggal <span className="text-rose-500 line-through font-bold">merah tercoret</span> sudah terbooking pada{' '}
                  <strong>{form.kebayaCode} ({form.variantLabel})</strong>.
                </p>

                <div className="flex justify-center bg-white p-3 sm:p-4 rounded-2xl border border-[#F4D6E1] overflow-x-auto">
                  <DatePicker
                    selected={form.eventDate}
                    onChange={handleDateChange}
                    inline
                    excludeDates={excludeDateObjects}
                    dayClassName={(date) =>
                      kebayaBlockedDates.includes(format(date, 'yyyy-MM-dd'))
                        ? 'text-rose-500 line-through bg-rose-50 font-bold rounded-full'
                        : 'rounded-full'
                    }
                  />
                </div>

                {dateError && (
                  <div className="mt-3 p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2 text-xs font-semibold text-rose-700">
                    <AlertCircle size={16} className="shrink-0 mt-0.5" /> {dateError}
                  </div>
                )}

                {form.eventDate && !dateError && (
                  <div className="mt-3 p-3.5 bg-white border border-[#F4D6E1] rounded-2xl flex items-start gap-3">
                    <Info size={18} className="text-[#C2547E] shrink-0 mt-0.5" />
                    <div className="text-xs space-y-1">
                      <p className="font-bold uppercase text-[#C2547E]">Ringkasan Blokir 3 Hari</p>
                      <p className="text-sm font-bold text-[#3A1E2B]">
                        {format(form.eventDate, 'dd MMM yyyy')} s/d {format(addDays(form.eventDate, 2), 'dd MMM yyyy')}
                      </p>
                      <p className="text-[#6D4758]">
                        • {form.kebayaCode} — {selectedProduct?.name}{' '}
                        {selectedProduct?.hasMultipleVariants ? `(${form.variantLabel})` : ''}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={handleSimpan}
                disabled={isLoading || Boolean(dateError)}
                className="w-full bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white py-3.5 sm:py-4 rounded-xl font-bold shadow-lg disabled:opacity-50 transition"
              >
                {isLoading ? 'Menyimpan...' : 'Simpan & Blokir 3 Hari'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'list' && (
          <div>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mb-5 pb-4 border-b border-[#FCE8F0]">
              <div className="relative w-full sm:w-80">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C2547E]" />
                <input
                  type="text"
                  placeholder="Cari klien, kode, nama kebaya, atau varian..."
                  value={searchClient}
                  onChange={(e) => setSearchClient(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-[#F4D6E1] rounded-xl text-xs sm:text-sm outline-none"
                />
              </div>
              <button
                onClick={() => setViewHistory(!viewHistory)}
                className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#FFF8FA] border border-[#EAB8CC] text-[#3A1E2B]"
              >
                {viewHistory ? <Filter size={14} /> : <History size={14} />}
                {viewHistory ? 'Lihat Jadwal Aktif' : 'Lihat History'}
              </button>
            </div>

            {isLoading ? (
              <p className="text-center py-10 text-sm text-[#7A5665]">Memuat jadwal...</p>
            ) : filteredBookings.length === 0 ? (
              <p className="text-center py-12 text-xs sm:text-sm text-[#7A5665] bg-[#FFF8FA] rounded-2xl border border-dashed border-[#EAB8CC]">
                Belum ada jadwal di kategori ini.
              </p>
            ) : (
              <div className="space-y-3">
                {filteredBookings.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 sm:p-4 rounded-2xl border border-[#F4D6E1] bg-[#FFF8FA]/70 flex flex-col md:flex-row md:items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white border border-[#F4D6E1] text-[#C2547E] shrink-0">
                        <CalIcon size={18} />
                      </div>
                      <div>
                        <p className="text-xs sm:text-sm font-bold text-[#3A1E2B]">
  {formatTanggalTampil(item.bookingStart)}
</p>     <span className="inline-block text-[10px] sm:text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded mt-0.5">
                          Blokir 3 Hari: {item.blocks}
                        </span>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm text-[#3A1E2B] flex flex-wrap items-center gap-1.5">
                        <User size={14} className="text-[#C2547E]" /> {item.name}
                        <span className="text-xs font-normal text-[#7A5665]">({item.phone || '-'})</span>
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                        <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#3A1E2B] text-white">
                          {item.code}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FCE8F0] text-[#9E355E] border border-[#F2C6D8]">
                          {item.variant || 'Varian 1'}
                        </span>
                        <span className="text-xs font-semibold text-[#6D4758] truncate">{item.productName}</span>
                      </div>
                      {item.note && item.note !== '-' && (
                        <p className="text-xs text-[#7A5665] mt-1">Catatan: {item.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}