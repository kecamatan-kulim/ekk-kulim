// DATA PORTAL KECAMATAN KULIM
// Ubah isi data di file ini untuk memperbarui tampilan website.
// Pastikan seluruh nama, angka, kontak, dan tanggal telah diverifikasi dari dokumen resmi.
// Jangan masukkan NIK, nomor KK, password, atau data pribadi warga/ASN.
window.KULIM_DATA = {
  updatedAt: "Data wilayah dasar; pemutakhiran berikutnya menunggu verifikasi",
  stats: [
    { label: "Kelurahan", value: "5", note: "Kelurahan dalam Kecamatan Kulim", color: "#2468a6" },
    { label: "Luas Wilayah", value: "60,15 km²*", note: "Angka total monografi yang perlu verifikasi", color: "#d66b91" },
    { label: "Jumlah Penduduk", value: "Belum diisi", note: "Menunggu data agregat resmi", color: "#159b91" },
    { label: "RW / RT", value: "55 / 189", note: "Jumlah berdasarkan rincian kelurahan", color: "#df9b36" }
  ],
  profile: {
    description: "Kecamatan Kulim merupakan bagian dari wilayah administrasi Kota Pekanbaru, Provinsi Riau. Portal ini disiapkan sebagai media informasi publik mengenai profil wilayah, data kelurahan, pelayanan pemerintahan, program pemberdayaan masyarakat, agenda, dan publikasi kegiatan. Uraian sejarah pembentukan, kondisi geografis terperinci, serta data sosial ekonomi perlu dilengkapi menggunakan dokumen profil atau monografi resmi terbaru.",
    geography: "Kota Pekanbaru, Provinsi Riau. Uraian batas wilayah dan koordinat administratif perlu dilengkapi berdasarkan peta atau dokumen resmi.",
    officeAddress: "Belum diisi. Masukkan alamat resmi Kantor Camat Kulim sesuai kop surat atau dokumen pemerintah terbaru.",
    contact: "Belum diisi. Masukkan nomor telepon, email, atau kanal pengaduan resmi yang telah ditetapkan.",
    details: [
      { value: "5", label: "Kelurahan" },
      { value: "Kota Pekanbaru", label: "Kota Administrasi" },
      { value: "Riau", label: "Provinsi" },
      { value: "55 RW · 189 RT", label: "Berdasarkan rincian wilayah" }
    ]
  },
  areas: [
    { name: "Mentangor", area: "4,48 km²", rw: 18, rt: 59, note: "Rincian data wilayah" },
    { name: "Pebatuan", area: "8,94 km²", rw: 15, rt: 48, note: "Rincian data wilayah" },
    { name: "Sialang Rampai", area: "15,01 km²", rw: 5, rt: 19, note: "Rincian data wilayah" },
    { name: "Kulim", area: "25,25 km²", rw: 4, rt: 9, note: "Rincian data wilayah" },
    { name: "Pematang Kapau", area: "6,22 km²", rw: 13, rt: 54, note: "Rincian data wilayah" }
  ],
  population: {
    total: null, male: null, female: null,
    source: "Belum diisi. Cantumkan sumber resmi dan tahun data setelah angka diverifikasi."
  },
  officials: [
    // Contoh: { role: "CAMAT", name: "Nama pejabat", note: "Periode/jabatan" }
  ],
  services: [
    { icon: "▣", title: "Administrasi Pemerintahan", description: "Informasi pelayanan administrasi pemerintahan kecamatan. Tambahkan daftar layanan, persyaratan, alur, waktu penyelesaian, dan biaya sesuai standar pelayanan resmi." },
    { icon: "⌂", title: "Pelayanan Kelurahan", description: "Informasi pelayanan pada Kelurahan Kulim, Mentangor, Pebatuan, Sialang Rampai, dan Pematang Kapau. Rincian layanan mengikuti ketentuan masing-masing kelurahan." },
    { icon: "☎", title: "Pengaduan dan Informasi", description: "Sediakan kontak dan kanal pengaduan resmi kecamatan/kelurahan setelah diverifikasi. Hindari mencantumkan nomor pribadi petugas." },
    { icon: "▤", title: "Informasi Persyaratan", description: "Publikasikan persyaratan dokumen, formulir, dan prosedur pelayanan yang telah ditetapkan secara resmi." },
    { icon: "◎", title: "Informasi Publik", description: "Penyampaian pengumuman, informasi program, kegiatan, dan dokumentasi pemerintahan kepada masyarakat." },
    { icon: "♧", title: "Pemberdayaan Masyarakat", description: "Informasi kegiatan pemberdayaan, kemasyarakatan, dan koordinasi bersama lembaga/organisasi di wilayah." }
  ],
  potentials: [
    { icon: "✦", title: "UMKM dan Ekonomi Kreatif", description: "Pendataan dan publikasi produk unggulan UMKM serta kegiatan promosi ekonomi masyarakat. Lengkapi dengan nama pelaku usaha dan produk yang telah mendapat persetujuan publikasi." },
    { icon: "♧", title: "Pertanian dan Olahan Pangan", description: "Potensi pertanian dan pengembangan produk olahan pangan, termasuk ubi kayu, sebagai salah satu tema pemberdayaan ekonomi masyarakat." },
    { icon: "♡", title: "PKK dan Kesejahteraan Keluarga", description: "Informasi kegiatan PKK, termasuk program Aku Hatinya PKK, pemberdayaan keluarga, lingkungan, dan pemanfaatan pekarangan." },
    { icon: "◎", title: "Kepemudaan dan Olahraga", description: "Publikasi kegiatan kepemudaan, olahraga, pembinaan prestasi, serta kolaborasi organisasi masyarakat seperti FPKB." },
    { icon: "⌂", title: "Pembangunan Kelurahan", description: "Publikasi program pembangunan, pemeliharaan fasilitas, kegiatan lingkungan, dan partisipasi masyarakat di setiap kelurahan." },
    { icon: "✧", title: "Inovasi Pelayanan", description: "Dokumentasi inovasi pelayanan publik dan tata kelola pemerintahan yang benar-benar telah diterapkan." }
  ],
  agenda: [
    {
      day: "14–15", month: "NOV", year: "2026",
      type: "KEGIATAN KEAGAMAAN", title: "MTQ ke-VI Kecamatan Kulim",
      description: "Musabaqah Tilawatil Qur’an ke-VI Kecamatan Kulim Tahun 1448 H / 2026 M.",
      place: "Masjid Paripurna Al-Mukaramah, Jalan Ikhlas RW 08, Kelurahan Pematangkapau",
      status: "Telah dijadwalkan pada 14–15 November 2026"
    }
  ],
  news: [
    {
      category: "PEMBERDAYAAN MASYARAKAT",
      title: "Pengembangan UMKM dan Potensi Olahan Ubi Kayu",
      description: "Ruang publikasi kegiatan pengembangan produk lokal, promosi UMKM, dan pemberdayaan ekonomi masyarakat Kecamatan Kulim.",
      date: "Informasi program"
    },
    {
      category: "PKK",
      title: "Kegiatan Aku Hatinya PKK",
      description: "Publikasi kegiatan pemanfaatan pekarangan, ketahanan pangan keluarga, dan pemberdayaan kesejahteraan keluarga.",
      date: "Informasi program"
    },
    {
      category: "KEPEMUDAAN",
      title: "Kolaborasi Pemuda dan Masyarakat",
      description: "Dokumentasi kegiatan sosial, kepemudaan, olahraga, dan kolaborasi organisasi masyarakat di Kecamatan Kulim.",
      date: "Informasi program"
    }
  ]
};
