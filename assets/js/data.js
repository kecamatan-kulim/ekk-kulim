// Data dasar Kecamatan Kulim.
// Perbarui hanya dengan angka/nama dari dokumen resmi yang telah diverifikasi.
// Jangan masukkan NIK, nomor KK, alamat rinci, atau data pribadi penduduk ke website publik.
window.KULIM_DATA = {
  updatedAt: "Data wilayah dasar — perlu verifikasi/pemutakhiran",
  stats: [
    { label: "Kelurahan", value: "5", note: "Jumlah kelurahan di Kecamatan Kulim", color: "#2863dc" },
    { label: "Luas Wilayah", value: "60,15 km²*", note: "Angka total yang tercantum pada data monografi", color: "#d93883" },
    { label: "Jiwa Penduduk", value: "Belum diisi", note: "Menunggu data kependudukan agregat terverifikasi", color: "#078d83" },
    { label: "RW / RT", value: "55 / 189", note: "Jumlah berdasarkan rincian kelurahan", color: "#e66b2e" }
  ],
  profile: {
    description: "Kecamatan Kulim merupakan salah satu kecamatan di Kota Pekanbaru, Provinsi Riau. Portal ini menyajikan informasi wilayah dan pelayanan secara ringkas. Uraian sejarah, kondisi sosial ekonomi, dan profil pemerintahan perlu dilengkapi berdasarkan dokumen resmi Kecamatan Kulim.",
    geography: "Kota Pekanbaru, Provinsi Riau. Batas wilayah administratif belum dicantumkan karena perlu merujuk dokumen peta dan profil resmi.",
    officeAddress: "Belum diisi — masukkan alamat resmi Kantor Camat Kulim.",
    contact: "Belum diisi — masukkan nomor telepon atau email resmi kecamatan.",
    details: [
      { value: "5", label: "Kelurahan" },
      { value: "Kota Pekanbaru", label: "Wilayah Administrasi" }
    ]
  },
  areas: [
    { name: "Mentangor", area: "4,48 km²", rw: "18", rt: "59", note: "Rincian wilayah" },
    { name: "Pebatuan", area: "8,94 km²", rw: "15", rt: "48", note: "Rincian wilayah" },
    { name: "Sialang Rampai", area: "15,01 km²", rw: "5", rt: "19", note: "Rincian wilayah" },
    { name: "Kulim", area: "25,25 km²", rw: "4", rt: "9", note: "Rincian wilayah" },
    { name: "Pematang Kapau", area: "6,22 km²", rw: "13", rt: "54", note: "Rincian wilayah" }
  ],
  population: {
    total: null,
    male: null,
    female: null,
    source: "Belum diisi — masukkan sumber dan tahun data agregat resmi."
  },
  officials: [],
  services: [
    { icon: "▣", title: "Administrasi Pemerintahan", description: "Informasi persyaratan, prosedur, dan waktu penyelesaian layanan administrasi kecamatan akan ditambahkan setelah diverifikasi." },
    { icon: "⌂", title: "Pelayanan Kelurahan", description: "Informasi layanan pada Kelurahan Kulim, Mentangor, Pebatuan, Sialang Rampai, dan Pematang Kapau." },
    { icon: "☎", title: "Pengaduan dan Informasi", description: "Kanal pengaduan dan kontak resmi belum dicantumkan. Tambahkan setelah ditetapkan oleh pengelola." }
  ],
  potentials: [
    { icon: "✦", title: "Potensi Wilayah", description: "Informasi potensi ekonomi, UMKM, pertanian, dan sosial budaya akan dilengkapi berdasarkan data kelurahan." },
    { icon: "◎", title: "Inovasi Kecamatan", description: "Tambahkan inovasi pelayanan publik dan tata kelola yang telah berjalan serta memiliki dokumentasi." },
    { icon: "▤", title: "Program dan Kegiatan", description: "Tambahkan program prioritas dan kegiatan Kecamatan Kulim beserta tahun pelaksanaannya." }
  ]
};
