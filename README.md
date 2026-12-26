# HAREEZ 360

Your Professional Journey, Digitally Connected.

Portfolio profesional digital untuk guru. Status: Fasa 1 hingga 3 siap dibina. Untuk memasang, baca [PANDUAN_PASANG.md](PANDUAN_PASANG.md).

## Jalankan

Perlukan Node.js 22 atau lebih baharu.

```bash
npm install
npm run dev          # buka alamat yang dipaparkan
npm test             # ujian logik
npm run build        # binaan untuk hosting, dalam dist/
npm run build:single # satu fail HTML, dalam dist-single/
```

Untuk mencuba di iPhone, sambung ke Wi-Fi yang sama dan buka alamat "Network" yang dipaparkan oleh `npm run dev`.

## Struktur

| Folder | Isi |
|---|---|
| `src/domain` | Jenis data, pengiraan statistik, import rubrik, ujian |
| `src/data` | Data demo, storan (`repository.ts`) dan tindakan (`store.tsx`) |
| `src/components` | Bulatan 3D, borang, dialog |
| `src/assets` | Logo untuk antara muka, dan dua imej asal dalam `asal/` |
| `public/assets/icons` | favicon.ico, icon-192, icon-512, apple-touch-icon dan ikon maskable |
| `scripts` | `sediakan_ikon.py`: hasilkan semula ikon daripada imej asal |
| `apps-script` | `Code.gs`: pelayan Google Sheets dan Drive |
| `tests` | Ujian pelayan Google dengan Google tiruan, gabungan data dan semakan fail |
| `.github/workflows` | Terbit ke GitHub Pages setiap kali push ke `main` |
| `src/pages` | Utama, Rubrik, Evidens, Portfolio, Akaun |

Semua angka dashboard dikira oleh `computeStats` dalam `src/domain/selectors.ts`.
Hanya padanan berstatus `disahkan` dikira. Cadangan AI kekal `dicadang` sehingga pengguna mengesahkannya.

## Rubrik

28 aspek instrumen PBPPP kategori PdP ada dalam `src/data/rubric.ts`. Tajuk mengikut borang skor PBPPP. Cadangan dokumen ialah idea umum, bukan senarai rasmi KPM. Untuk menggantikannya, import CSV:

```csv
dimensi,elemen,kod,tajuk,cadangan_dokumen
1,E5 Kesediaan dan Kewibawaan,5.1,Kesediaan Menjalankan Arahan/Tugas-tugas Lain,Surat lantikan|Sijil penghargaan
```

Atau JSON: `[{"dimensi":1,"kod":"5.1","tajuk":"...","cadangan_dokumen":["..."]}]`

## Simpan perubahan ke Git

```bash
git add .
git commit -m "Terangkan perubahan"
git push
```

## Cara data disimpan

- Setiap peranti menyimpan salinan sendiri dan boleh digunakan luar talian.
- Apabila disambung, rekod diselaraskan dengan Google Sheets dan fail dihantar ke Google Drive mengikut tahun dan kategori.
- Jika rekod yang sama disunting pada dua peranti sebelum selaras, suntingan peranti yang menyimpan kemudian digunakan.
- Kod sambungan disimpan pada peranti dan dalam Script Properties sahaja.

## Belum ada

- Analisis AI sebenar (Fasa 4). Yang ada sekarang ialah simulasi untuk satu rekod demo.
- PDF, cetakan dan pautan penilai (Fasa 5).
