import {
  Heart,
  CalendarClock,
  CreditCard,
  Clock,
  Sparkles,
  RotateCcw,
  XCircle,
  Scissors,
  ShieldCheck,
  Wallet,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/products';

const rentalTerms = [
  {
    no: '1',
    title: 'Pemesanan',
    icon: CalendarClock,
    points: [
      'Pemesanan minimal H-3 sebelum tanggal pemakaian.',
      'Untuk pemesanan mendadak harap konfirmasi terlebih dahulu kepada admin.',
    ],
  },
  {
    no: '2',
    title: 'Pembayaran',
    icon: CreditCard,
    points: [
      'Pembayaran DP minimal 50% saat booking untuk mengamankan tanggal.',
      'Pelunasan dibayarkan saat H-1 pemakaian.',
    ],
  },
  {
    no: '3',
    title: 'Masa Sewa',
    icon: Clock,
    points: [
      'Masa sewa maksimal 3 hari: Hari pertama Pengambilan, Hari kedua Pemakaian, Hari ketiga Pengembalian.',
      'Keterlambatan akan dikenakan biaya Rp 100.000 per hari.',
    ],
  },
  {
    no: '4',
    title: 'Kondisi Baju',
    icon: Sparkles,
    points: [
      'Baju dikembalikan dalam kondisi baik tanpa kerusakan apapun dan tanpa noda.',
      'Baju TIDAK BOLEH DICUCI karena sudah free laundry.',
      'Apabila ada kerusakan, noda, atau hilang, penyewa WAJIB mengganti sesuai tingkat kerusakan dan harga.',
    ],
  },
  {
    no: '5',
    title: 'Pengembalian',
    icon: RotateCcw,
    points: [
      'Pengambilan dan pengembalian sesuai jadwal yang disepakati.',
      'Harap konfirmasi terlebih dahulu jika ada perubahan jadwal.',
    ],
  },
  {
    no: '6',
    title: 'Pembatalan',
    icon: XCircle,
    points: [
      'Pembatalan sebelum tanggal sewa mengakibatkan DP HANGUS dan tidak dapat dikembalikan.',
    ],
  },
  {
    no: '7',
    title: 'Kebaya (Free Resize)',
    icon: Scissors,
    fullWidth: true,
    points: [
      'Dilarang RESIZE kebaya sendiri karena sudah tersedia layanan Free Resize di tempat.',
    ],
  },
];

export default function SyaratKetentuan() {
  return (
    <div className="w-full min-h-screen bg-[#FFF8FA] py-10 sm:py-14 px-3 sm:px-4">
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FCE8F0] border border-[#F2C6D8] text-[11px] font-bold uppercase tracking-[0.2em] text-[#C2547E] mb-3">
            <Heart size={12} className="fill-[#C2547E]" /> {BUSINESS_INFO.brand}
          </span>
          <h1 className="text-2xl sm:text-5xl font-serif text-[#3A1E2B] mb-2">
            Aturan Sewa di Floritta Attire
          </h1>
          <p className="text-xs sm:text-base text-[#6D4758] max-w-xl mx-auto">
            Mohon dibaca dengan teliti sebelum melakukan pemesanan.
          </p>
        </div>

        {/* 7 POIN ATURAN SEWA */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {rentalTerms.map((term) => (
              <div
                key={term.no}
                className={`bg-white p-5 sm:p-7 rounded-3xl border border-[#F4D6E1] shadow-sm hover:border-[#E68DAE] transition ${
                  term.fullWidth ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3 pb-3.5 mb-3.5 border-b border-[#FCE8F0]">
                  <div className="w-10 h-10 rounded-xl bg-[#FCE8F0] text-[#C2547E] flex items-center justify-center shrink-0">
                    <term.icon size={19} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C2547E]">
                      Aturan 0{term.no}
                    </span>
                    <h2 className="text-lg sm:text-xl font-serif font-bold text-[#3A1E2B]">
                      {term.title}
                    </h2>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-[#573444]">
                  {term.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                      <CheckCircle2 size={16} className="text-[#D46A92] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* KETENTUAN TAMBAHAN (JAMINAN & DEPOSIT) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gradient-to-br from-[#3A1E2B] to-[#6B2644] text-white p-5 sm:p-6 rounded-3xl flex items-start gap-3.5 shadow-lg">
            <div className="p-2.5 rounded-xl bg-white/15 text-[#F6B4CD] shrink-0">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#F6B4CD]">Ketentuan Wajib</p>
              <h3 className="font-serif font-bold text-base sm:text-lg mt-0.5">
                Wajib Memberi Jaminan KTP / SIM / Kartu Pelajar
              </h3>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#3A1E2B] to-[#6B2644] text-white p-5 sm:p-6 rounded-3xl flex items-start gap-3.5 shadow-lg">
            <div className="p-2.5 rounded-xl bg-white/15 text-[#F6B4CD] shrink-0">
              <Wallet size={22} />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#F6B4CD]">Ketentuan Wajib</p>
              <h3 className="font-serif font-bold text-base sm:text-lg mt-0.5">
                Deposit (Dapat Diambil Saat Pengembalian Kebaya)
              </h3>
            </div>
          </div>
        </section>

        {/* LOKASI, KONTAK & TAGLINE */}
        <div className="bg-[#FCE8F0] border border-[#F2C6D8] rounded-3xl p-5 sm:p-7 text-center space-y-3 mb-8">
          <p className="font-serif italic text-base sm:text-xl text-[#3A1E2B] font-bold">
            “{BUSINESS_INFO.tagline}”
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#573444] pt-1">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <MapPin size={15} className="text-[#C2547E] shrink-0" /> {BUSINESS_INFO.addressNote}
            </span>
            <a
              href={`https://wa.me/${BUSINESS_INFO.waNumber}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold hover:text-[#C2547E] transition"
            >
              <Phone size={15} className="text-[#C2547E] shrink-0" /> {BUSINESS_INFO.waDisplay}
            </a>
          </div>
        </div>

        {/* CTA WHATSAPP */}
        <div className="text-center">
          <a
            href={`https://wa.me/${BUSINESS_INFO.waNumber}?text=Halo%20Admin%20Floritta%20Attire,%20saya%20sudah%20membaca%20aturan%20sewa%20dan%20ingin%20booking%20kebaya`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C2547E] to-[#9E355E] hover:from-[#3A1E2B] hover:to-[#3A1E2B] text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg transition"
          >
            <MessageCircle size={18} /> Saya Paham, Lanjut Chat Admin
          </a>
        </div>
      </div>
    </div>
  );
}