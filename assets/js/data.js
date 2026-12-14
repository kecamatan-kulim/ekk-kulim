// EDIT DATA DI FILE INI. Ganti teks "Belum diisi" dan angka null dengan data resmi yang sudah diverifikasi.
// Jangan masukkan NIK, nomor KK, alamat rinci, atau data pribadi penduduk ke website publik.
window.KULIM_DATA = {
  updatedAt: "Belum diatur",
  stats: [
    { label: "Kelurahan", value: "Belum diisi", note: "Jumlah kelurahan di Kecamatan Kulim", color: "#2863dc" },
    { label: "Luas Wilayah", value: "Belum diisi", note: "Luas wilayah administratif", color: "#d93883" },
    { label: "Jiwa Penduduk", value: "Belum diisi", note: "Jumlah penduduk berdasarkan data terverifikasi", color: "#078d83" },
    { label: "RW / RT", value: "Belum diisi", note: "Jumlah RW dan RT di seluruh kelurahan", color: "#e66b2e" }
  ],
  profile: {
    description: "Tambahkan uraian singkat mengenai Kecamatan Kulim, sejarah pembentukan, karakteristik wilayah, dan gambaran umum pemerintahan.",
    geography: "Isi letak geografis dan batas wilayah.",
    officeAddress: "Isi alamat resmi Kantor Camat Kulim.",
    contact: "Isi nomor telepon atau email resmi.",
    details: [
      { value: "Belum diisi", label: "Jumlah Kelurahan" },
      { value: "Belum diisi", label: "Tahun Data Profil" }
    ]
  },
  areas: [
    // Contoh format: { name: "Nama Kelurahan", area: "0,00 km²", rw: "0", rt: "0", note: "Keterangan" }
  ],
  population: {
    total: null,
    male: null,
    female: null,
    source: "Isi sumber dan tahun data kependudukan."
  },
  officials: [
    // Contoh format: { role: "CAMAT", name: "Nama pejabat", note: "Periode/jabatan" }
  ],
  services: [
    { icon: "▣", title: "Administrasi Pemerintahan", description: "Tambahkan jenis layanan, persyaratan, dan jam pelayanan." },
    { icon: "⌂", title: "Pelayanan Kelurahan", description: "Tambahkan informasi layanan pada kelurahan." },
    { icon: "☎", title: "Pengaduan dan Informasi", description: "Tambahkan kanal pengaduan atau kontak resmi." }
  ],
  potentials: [
    { icon: "✦", title: "Potensi Wilayah", description: "Tambahkan potensi unggulan wilayah Kecamatan Kulim." },
    { icon: "◎", title: "Inovasi Kecamatan", description: "Tambahkan inovasi pelayanan dan tata kelola." },
    { icon: "▤", title: "Program dan Kegiatan", description: "Tambahkan program prioritas dan kegiatan kecamatan." }
  ]
};