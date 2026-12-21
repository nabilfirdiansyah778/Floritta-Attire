export const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbx6B-rlC4PlPo2LaZT39DMfiDFlPBw_FUwR-sfLPJdh2WqNZl6kSeb7KqWMHLb24Orc/exec";

export const isApiConfigured = () =>
  typeof WEB_APP_URL === "string" &&
  WEB_APP_URL.trim().startsWith("https://script.google.com/");

export const BUSINESS_INFO = {
  brand: "Floritta Attire",
  brandUpper: "FLORITTA.ATTIRE",
  tagline: "Kenakan kebaya terbaikmu, ciptakan momen paling berkesan.",
  igHandle: "@floritta.attire",
  igUrl: "https://instagram.com/floritta.attire",
  tiktokHandle: "@floritta.attire",
  tiktokUrl: "https://tiktok.com/@floritta.attire",
  waNumber: "6285604073799",
  bank: {
    name: "BCA",
    number: "1234567890", // Sesuaikan dengan nomor rekening resmi Floritta Attire
    holder: "FLORITTA ATTIRE",
  },
  addressNote: "Jl. Joyo Utomo 522, Merjosari, Malang",
};

export const getBookingKey = (code, variantLabel = "Varian 1") =>
  `${code}::${variantLabel}`;

const formatRupiah = (angka) => "Rp " + angka.toLocaleString("id-ID");

const buildPackages = (hargaSet) => [
  { label: "Sewa 3 Hari (H-1, Hari H, H+1)", price: formatRupiah(hargaSet) },
];

const DEFAULT_INCLUDE = "Kebaya (Tanyakan Admin untuk kelengkapan rok/selendang/hijab)";
const LUXURY_INCLUDE = "Include: Rok, Hijab, Selendang, Kamisol / Korset";
const DEFAULT_LD = "Tanya Admin untuk detail LD & Free Resize";
const DEFAULT_DESC = "Sewa 3 hari (H-1, Hari H, H+1). Free laundry.";

const makeProduct = ({
  code,
  name,
  category,
  folder,
  price,
  files,
  ld = DEFAULT_LD,
  include,
  note = "",
}) => {
  const fileList = Array.isArray(files) ? files : [files];
  const variants = fileList.map((file, idx) => ({
    id: `V${idx + 1}`,
    label: fileList.length > 1 ? `Varian ${idx + 1}` : "Varian 1",
    image: encodeURI(`/${folder}/${file}`),
  }));

  const resolvedInclude =
    include || (category === "Luxury" ? LUXURY_INCLUDE : DEFAULT_INCLUDE);

  return {
    code,
    name,
    category,
    ld,
    include: resolvedInclude,
    description: note ? `${note}. ${DEFAULT_DESC}` : DEFAULT_DESC,
    priceNumber: price,
    priceStart: formatRupiah(price),
    packages: buildPackages(price),
    images: variants.map((v) => v.image),
    variants,
    hasMultipleVariants: variants.length > 1,
  };
};

const rawProducts = [
  // ===================== IVORY (1 file -> 1 produk) =====================
  makeProduct({ code: "IVR-001", name: "Kebaya Ivory Studio Butter Yellow", category: "Ivory", folder: "Ivory", price: 550000, files: "Kebaya Ivory Studio Butter Yellow.webp" }),

  // ===================== LUXURY (44 file -> 44 produk) =====================
  makeProduct({ code: "LUX-001", name: "Kebaya Lux Maroon ByWafa", category: "Luxury", folder: "Luxury", price: 350000, files: "Kebaya Lux Maroon ByWafa.webp" }),
  makeProduct({ code: "LUX-002", name: "Kebaya Lux Pink byR", category: "Luxury", folder: "Luxury", price: 400000, note: "Bisa untuk hijab dan non hijab", files: "Kebaya Lux Pink byR.webp" }),
  makeProduct({ code: "LUX-003", name: "Luxury Cream Mahogany", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Cream Mahogany.webp" }),
  makeProduct({ code: "LUX-004", name: "Luxury Emerald", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Emerald.webp" }),
  makeProduct({ code: "LUX-005", name: "Luxury Ivory Yellow Sage", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Ivory Yellow Sage.webp" }),
  makeProduct({ code: "LUX-006", name: "Luxury Kebaya Black Butter Yellow", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Kebaya Black Butter Yellow.webp" }),
  makeProduct({ code: "LUX-007", name: "Luxury Kebaya Black", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Kebaya Black.webp" }),
  makeProduct({ code: "LUX-008", name: "Luxury Kebaya Blue Ice", category: "Luxury", folder: "Luxury", price: 400000, files: "Luxury Kebaya Blue Ice.webp" }),
  makeProduct({ code: "LUX-009", name: "Luxury Kebaya Blue", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Kebaya Blue.webp" }),
  makeProduct({ code: "LUX-010", name: "Luxury Kebaya Butter Yellow", category: "Luxury", folder: "Luxury", price: 375000, files: "Luxury Kebaya Butter Yellow.webp" }),
  makeProduct({ code: "LUX-011", name: "Luxury Kebaya Cream Coklat", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Kebaya Cream Coklat.webp" }),
  makeProduct({ code: "LUX-012", name: "Luxury Kebaya Cream Gold", category: "Luxury", folder: "Luxury", price: 300000, files: "Luxury Kebaya Cream Gold.webp" }),
  makeProduct({ code: "LUX-013", name: "Luxury Kebaya Cream Taro", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Kebaya Cream Taro.webp" }),
  makeProduct({ code: "LUX-014", name: "Luxury Kebaya Emerald Green", category: "Luxury", folder: "Luxury", price: 375000, files: "Luxury Kebaya Emerald Green.webp" }),
  makeProduct({ code: "LUX-015", name: "Luxury Kebaya Emerald (LD 120)", category: "Luxury", folder: "Luxury", price: 375000, ld: "LD 120 (Ukuran Besar)", files: "Luxury Kebaya Emerald.webp" }),
  makeProduct({ code: "LUX-016", name: "Luxury Kebaya Gold Maroon", category: "Luxury", folder: "Luxury", price: 280000, files: "Luxury Kebaya Gold Maroon.webp" }),
  makeProduct({ code: "LUX-017", name: "Luxury Kebaya Ivory Blue 2", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Kebaya Ivory Blue 2.webp" }),
  makeProduct({ code: "LUX-018", name: "Luxury Kebaya Ivory Blue", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Kebaya Ivory Blue.webp" }),
  makeProduct({ code: "LUX-019", name: "Luxury Kebaya Ivory Pink", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Kebaya Ivory Pink.webp" }),
  makeProduct({ code: "LUX-020", name: "Luxury Kebaya Mahogany Gold", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Kebaya Mahogany Gold.webp" }),
  makeProduct({ code: "LUX-021", name: "Luxury Kebaya Mahogany", category: "Luxury", folder: "Luxury", price: 250000, files: "Luxury Kebaya Mahogany.webp" }),
  makeProduct({ code: "LUX-022", name: "Luxury Kebaya Maroon 2", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Kebaya Maroon 2.webp" }),
  makeProduct({ code: "LUX-023", name: "Luxury Kebaya Maroon 3", category: "Luxury", folder: "Luxury", price: 250000, files: "Luxury Kebaya Maroon 3.webp" }),
  makeProduct({ code: "LUX-024", name: "Luxury Kebaya Maroon Navy", category: "Luxury", folder: "Luxury", price: 375000, files: "Luxury Kebaya Maroon Navy.webp" }),
  makeProduct({ code: "LUX-025", name: "Luxury Kebaya Maroon Sage", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Kebaya Maroon Sage.webp" }),
  makeProduct({ code: "LUX-026", name: "Luxury Kebaya Maroon", category: "Luxury", folder: "Luxury", price: 375000, files: "Luxury Kebaya Maroon.webp" }),
  makeProduct({ code: "LUX-027", name: "Luxury Kebaya Navy 2", category: "Luxury", folder: "Luxury", price: 300000, files: "Luxury Kebaya Navy 2.webp" }),
  makeProduct({ code: "LUX-028", name: "Luxury Kebaya Navy Maroon", category: "Luxury", folder: "Luxury", price: 375000, files: "Luxury Kebaya Navy Maroon.webp" }),
  makeProduct({ code: "LUX-029", name: "Luxury Kebaya Navy", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Kebaya Navy.webp" }),
  makeProduct({ code: "LUX-030", name: "Luxury Kebaya Pink 3", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Kebaya Pink 3.webp" }),
  makeProduct({ code: "LUX-031", name: "Luxury Kebaya Pink Orange", category: "Luxury", folder: "Luxury", price: 300000, files: "Luxury Kebaya Pink Orange.webp" }),
  makeProduct({ code: "LUX-032", name: "Luxury Kebaya Soft Pink Fusia", category: "Luxury", folder: "Luxury", price: 375000, files: "Luxury Kebaya Soft Pink Fusia.webp" }),
  makeProduct({ code: "LUX-033", name: "Luxury Kebaya Soft Pink", category: "Luxury", folder: "Luxury", price: 375000, files: "Luxury Kebaya Soft Pink.webp" }),
  makeProduct({ code: "LUX-034", name: "Luxury Kebaya White Pink", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Kebaya White Pink.webp" }),
  makeProduct({ code: "LUX-035", name: "Luxury Kebaya XL Pink Taro", category: "Luxury", folder: "Luxury", price: 300000, ld: "Ukuran XL", files: "Luxury Kebaya XL Pink Taro.webp" }),
  makeProduct({ code: "LUX-036", name: "Luxury Kebaya Full Set", category: "Luxury", folder: "Luxury", price: 375000, include: "Include: Rok (Songket/Batik), Hijab, Selendang, Kamisol / Korset", files: "Luxury Kebaya.webp" }),
  makeProduct({ code: "LUX-037", name: "Luxury Pink Navy", category: "Luxury", folder: "Luxury", price: 400000, files: "Luxury Pink Navy.webp" }),
  makeProduct({ code: "LUX-038", name: "Luxury Soft Pink 2", category: "Luxury", folder: "Luxury", price: 350000, files: "Luxury Soft Pink 2.webp" }),
  makeProduct({ code: "LUX-039", name: "Luxury Soft Pink", category: "Luxury", folder: "Luxury", price: 325000, files: "Luxury Soft Pink.webp" }),
  makeProduct({ code: "LUX-040", name: "Kebaya Coklat Gold LD 110-120", category: "Luxury", folder: "Luxury", price: 325000, ld: "LD 110–120 cm", files: "Kebaya Coklat Gold LD 110-120.webp" }),
  makeProduct({ code: "LUX-041", name: "Kebaya Pink Bunga", category: "Luxury", folder: "Luxury", price: 325000, files: "Kebaya Pink Bunga.webp" }),
  makeProduct({ code: "LUX-042", name: "Kebaya Pink Fusia LD 120", category: "Luxury", folder: "Luxury", price: 400000, ld: "LD 120", files: "Kebaya Pink Fusia.webp" }),
  makeProduct({ code: "LUX-043", name: "Kebaya Pink Maroon", category: "Luxury", folder: "Luxury", price: 400000, files: "Kebaya Pink Maroon.webp" }),
  makeProduct({ code: "LUX-044", name: "Kebaya Tosca Pink byR", category: "Luxury", folder: "Luxury", price: 400000, note: "Bisa untuk hijab dan non hijab", files: "Kebaya Tosca Pink byR.webp" }),
  makeProduct({ code: "LUX-045", name: "Kebaya Luxury Teracota byW", category: "Luxury", folder: "Luxury", price: 350000, files: "Kebaya Luxury Teracota byw.webp" }),
  makeProduct({
    code: "LUX-046",
    name: "Kebaya Pink Non Hijab Rok Duyung",
    category: "Luxury",
    folder: "Luxury",
    price: 225000,
    ld: "LD 98",
    include: "Set rok, Kamisol / longtorso",
    files: "Kebaya pink non hijab rok duyung.webp",
  }),
  makeProduct({
    code: "LUX-047",
    name: "Kebaya Janggan Premium dengan Longtorso",
    category: "Luxury",
    folder: "Luxury",
    price: 250000,
    ld: "LD 100–110",
    include: "Set Kebaya + Longtorso, Rok batik",
    files: "Kebaya Janggan Premium dengan longtorso.webp",
  }),
  makeProduct({
    code: "LUX-048",
    name: "Kebaya Navy Non Hijab Rok Duyung",
    category: "Luxury",
    folder: "Luxury",
    price: 225000,
    ld: "LD 100",
    include: "Set kebaya + Rok duyung, Kamisol",
    files: "Kebaya Navy non hijab rok duyung.webp",
  }),
  makeProduct({
    code: "LUX-049",
    name: "Kebaya Pink by.yr",
    category: "Luxury",
    folder: "Luxury",
    price: 250000,
    ld: "LD 100–110",
    files: "KEBAYA pink byYR.webp",
  }),
  makeProduct({
    code: "LUX-050",
    name: "Luxury Kebaya Sage",
    category: "Luxury",
    folder: "Luxury",
    price: 350000,
    files: "Luxury Kebaya Sage.webp",
  }),

  // ===================== PREMIUM (13 file -> 13 produk) =====================
  makeProduct({ code: "PRM-001", name: "Premium Kebaya Burgundy Maroon", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Burgundy Maroon.webp" }),
  makeProduct({ code: "PRM-002", name: "Premium Kebaya Burgundy", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Burgundy.webp" }),
  makeProduct({ code: "PRM-003", name: "Premium Kebaya Cream", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Cream.webp" }),
  makeProduct({ code: "PRM-004", name: "Premium Kebaya Denim LD 120", category: "Premium", folder: "Premium", price: 250000, ld: "LD 120", files: "Premium Kebaya Denim LD 120.webp" }),
  makeProduct({ code: "PRM-005", name: "Premium Kebaya Emerald Blue", category: "Premium", folder: "Premium", price: 230000, files: "Premium Kebaya Emerald Blue.webp" }),
  makeProduct({ code: "PRM-006", name: "Premium Kebaya Fucia", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Fucia.webp" }),
  makeProduct({ code: "PRM-007", name: "Premium Kebaya Ivory Bunga", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Ivory Bunga.webp" }),
  makeProduct({ code: "PRM-008", name: "Premium Kebaya Pink 2", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Pink 2.webp" }),
  makeProduct({ code: "PRM-009", name: "Premium Kebaya Pink 3", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Pink 3.webp" }),
  makeProduct({ code: "PRM-010", name: "Premium Kebaya Pink 4", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Pink 4.webp" }),
  makeProduct({ code: "PRM-011", name: "Premium Kebaya Pink LD 120", category: "Premium", folder: "Premium", price: 250000, ld: "LD 120", files: "Premium Kebaya Pink LD120.webp" }),
  makeProduct({ code: "PRM-012", name: "Premium Kebaya Pink Non Hijab", category: "Premium", folder: "Premium", price: 250000, note: "Model non hijab", files: "Premium Kebaya Pink non hijab.webp" }),
  makeProduct({ code: "PRM-013", name: "Premium Kebaya Pink", category: "Premium", folder: "Premium", price: 250000, files: "Premium Kebaya Pink.webp" }),

  // ===================== MEDIUM (9 file -> 9 produk) =====================
  makeProduct({ code: "MED-001", name: "Medium Kebaya Black", category: "Medium", folder: "Medium", price: 200000, files: "Medium Kebaya Black.webp" }),
  makeProduct({ code: "MED-002", name: "Medium Kebaya Blue Navy", category: "Medium", folder: "Medium", price: 200000, files: "Medium Kebaya Blue Navy.webp" }),
  makeProduct({ code: "MED-003", name: "Medium Kebaya Denim L", category: "Medium", folder: "Medium", price: 200000, ld: "Ukuran L", files: "Medium Kebaya Denim L.webp" }),
  makeProduct({ code: "MED-004", name: "Medium Kebaya Emerald Blue", category: "Medium", folder: "Medium", price: 200000, files: "Medium Kebaya Emerald Blue.webp" }),
  makeProduct({ code: "MED-005", name: "Medium Kebaya L", category: "Medium", folder: "Medium", price: 200000, ld: "Ukuran L", files: "Medium Kebaya L.webp" }),
  makeProduct({ code: "MED-006", name: "Medium Kebaya Navy L", category: "Medium", folder: "Medium", price: 200000, ld: "Ukuran L", files: "Medium Kebaya Navy L.webp" }),
  makeProduct({ code: "MED-007", name: "Medium Kebaya Pink 2", category: "Medium", folder: "Medium", price: 200000, files: "Medium Kebaya Pink 2.webp" }),
  makeProduct({ code: "MED-008", name: "Medium Kebaya Pink", category: "Medium", folder: "Medium", price: 200000, files: "Medium Kebaya Pink.webp" }),
  makeProduct({ code: "MED-009", name: "Medium Kebaya", category: "Medium", folder: "Medium", price: 200000, files: "Medium Kebaya.webp" }),

  // ===================== REGULAR (Termasuk Janggan, Kutubaru, Encim) =====================
  makeProduct({ code: "REG-001", name: "Kebaya Blue", category: "Regular", folder: "Regular", price: 75000, files: "Kebaya Blue.webp" }),
  makeProduct({ code: "REG-002", name: "Kebaya Emerald", category: "Regular", folder: "Regular", price: 75000, files: "Kebaya Emerald.webp" }),
  makeProduct({ code: "REG-003", name: "Kebaya Pesta Emerald", category: "Regular", folder: "Regular", price: 50000, files: "Kebaya Pesta Emerald.webp" }),
  makeProduct({ code: "REG-004", name: "Kebaya Pink", category: "Regular", folder: "Regular", price: 50000, include: "Include jarik, hijab, manset", files: "Kebaya Pink.webp" }),
  makeProduct({
    code: "REG-005",
    name: "Kebaya Regular Payet Hijab",
    category: "Regular",
    folder: "Regular",
    price: 75000,
    note: "Tersedia 2 pilihan varian warna (geser foto untuk melihat semua varian)",
    files: [
      "Kebaya Regular Payet Hijab.webp",
      "Kebaya Regular Payet Hijab2.webp",
    ],
  }),
  makeProduct({ code: "REG-006", name: "Kebaya Regular Pink Payet", category: "Regular", folder: "Regular", price: 150000, files: "Kebaya Regular Pink Payet.webp" }),
  makeProduct({ code: "REG-007", name: "Set Kebaya Denim", category: "Regular", folder: "Regular", price: 150000, files: "set Kebaya Denim.webp" }),

  // Subfolder Regular/Janggan
  makeProduct({ code: "JGN-001", name: "Kebaya Janggan", category: "Regular", folder: "Regular/Janggan", price: 100000, files: "Kebaya Janggan.webp" }),
  makeProduct({
    code: "JGN-002",
    name: "Kebaya Janggan Payet",
    category: "Regular",
    folder: "Regular/Janggan",
    price: 75000,
    note: "Tersedia 4 pilihan varian warna (geser foto untuk melihat semua varian)",
    files: [
      "Kebaya Janggan Payet.webp",
      "Kebaya Janggan Payet2.webp",
      "Kebaya Janggan Payet3.webp",
      "Kebaya Janggan Payet4.webp",
    ],
  }),
  makeProduct({
    code: "JGN-003",
    name: "Kebaya Janggan Regular",
    category: "Regular",
    folder: "Regular/Janggan",
    price: 65000,
    note: "Tersedia 3 pilihan varian warna (geser foto untuk melihat semua varian)",
    files: [
      "Kebaya Janggan Regular.webp",
      "Kebaya Janggan Regular2.webp",
      "Kebaya Janggan Regular3.webp",
    ],
  }),

  // Subfolder Regular/Kutubaru
  makeProduct({
    code: "KTB-001",
    name: "Kebaya Kutubaru Regular",
    category: "Regular",
    folder: "Regular/Kutubaru",
    price: 65000,
    note: "Tersedia 5 pilihan varian warna (geser foto untuk melihat semua varian)",
    files: [
      "Kebaya Kutubaru Regular.webp",
      "Kebaya Kutubaru Regular2.webp",
      "Kebaya Kutubaru Regular3.webp",
      "Kebaya Kutubaru Regular4.webp",
      "Kebaya Kutubaru Regular5.webp",
    ],
  }),
  makeProduct({ code: "KTB-002", name: "Kutubaru Hijab Cream", category: "Regular", folder: "Regular/Kutubaru", price: 75000, files: "Kutubaru Hijab Cream.webp" }),

  // Subfolder Regular/Encim
  makeProduct({ code: "ENC-001", name: "Kebaya Encim Butter Yellow", category: "Regular", folder: "Regular/Encim", price: 75000, files: "Kebaya Encim Butter Yellow.webp" }),
  makeProduct({ code: "ENC-002", name: "Kebaya Encim Merah", category: "Regular", folder: "Regular/Encim", price: 75000, files: "Kebaya Encim Merah.webp" }),
  makeProduct({ code: "ENC-003", name: "Kebaya Encim", category: "Regular", folder: "Regular/Encim", price: 75000, files: "Kebaya Encim.webp" }),
];

export const kebayaData = rawProducts.reduce((acc, item) => {
  acc[item.code] = item;
  return acc;
}, {});

export const kebayaCategories = [
  "Semua",
  "Ivory",
  "Luxury",
  "Premium",
  "Medium",
  "Regular",
];