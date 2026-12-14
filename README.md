# Portal Data Kecamatan Kulim

Website statis HTML, CSS, dan JavaScript untuk GitHub Pages.

## Struktur folder
- `index.html` — halaman utama
- `assets/css/style.css` — desain dan tata letak
- `assets/js/data.js` — **tempat mengisi/mengubah seluruh data portal**
- `assets/js/app.js` — fungsi tampilan dan interaksi

## Cara memasang
1. Ekstrak ZIP.
2. Unggah `index.html`, `README.md`, dan folder `assets` ke root repository GitHub.
3. Jika GitHub menanyakan penggantian file, pilih replace/overwrite untuk file yang sama.
4. Commit changes.
5. Pastikan Settings → Pages menggunakan branch `main` dan folder `/(root)`.

## Cara mengisi data
Edit file `assets/js/data.js`. Contoh format kelurahan:
`{ name: "Nama Kelurahan", area: "0,00 km²", rw: "0", rt: "0", note: "Keterangan" }`

Contoh pejabat:
`{ role: "CAMAT", name: "Nama Pejabat", note: "Camat Kecamatan Kulim" }`

Data awal sengaja menggunakan label "Belum diisi" atau daftar kosong agar tidak menampilkan angka yang belum diverifikasi. Jangan memasukkan NIK, nomor KK, alamat rinci, atau data pribadi ke portal publik.
