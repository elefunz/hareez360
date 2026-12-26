# Panduan pasang HAREEZ 360

## A. Google Apps Script (simpan rekod dan fail)

1. Di komputer, buka <https://script.google.com> dengan akaun Google yang akan menyimpan evidens. Tekan **New project**.
2. Padam semua kod yang ada. Tampal seluruh isi `apps-script/Code.gs`, kemudian tekan ikon **Save**.
3. Di bar atas, pilih fungsi **sediakan** dan tekan **Run**.
4. Google meminta kebenaran. Tekan **Review permissions**, pilih akaun, **Advanced**, **Go to ... (unsafe)**, kemudian **Allow**. Amaran ini muncul kerana skrip itu milik anda sendiri dan belum disemak oleh Google.
5. Di **Execution log**, salin **kod sambungan**. Simpan di tempat selamat dan jangan kongsi.
6. Tekan **Deploy**, **New deployment**, ikon gear, **Web app**. Tetapkan *Execute as*: **Me**, *Who has access*: **Anyone**. Tekan **Deploy**.
7. Salin **Web app URL** yang berakhir dengan `/exec`.

"Anyone" diperlukan supaya aplikasi boleh menghubungi skrip. Tanpa kod sambungan, skrip menolak semua permintaan.

Jika `Code.gs` dikemas kini kemudian: tampal kod baharu, **Deploy**, **Manage deployments**, ikon pensel, *Version*: **New version**, **Deploy**. Alamatnya kekal sama.

## B. GitHub (alamat web aplikasi)

1. Di <https://github.com/new>, cipta repositori **hareez360**. Pilih **Public** (GitHub Pages percuma memerlukannya). Jangan tambah README.
2. Dalam folder projek ini:

```bash
git init -b main
git add .
git commit -m "HAREEZ 360: Fasa 1 hingga 3"
git remote add origin https://github.com/NAMA-ANDA/hareez360.git
git push -u origin main
```

3. Di GitHub: **Settings**, **Pages**, *Source*: **GitHub Actions**.
4. Buka tab **Actions**, pilih **Terbitkan HAREEZ 360**, **Run workflow**. Alamatnya ialah `https://NAMA-ANDA.github.io/hareez360/`.

Kod sambungan dan evidens tidak pernah masuk ke GitHub. Nama dan sekolah dalam data demo boleh dilihat umum.

## C. Sambung dan pasang

1. Buka alamat itu di telefon. iPhone: Safari, Kongsi, **Add to Home Screen**. Android: Chrome, **Install app**.
2. Buka HAREEZ 360 dari skrin utama, pergi ke **Akaun**, **Sambung Google Drive**. Tampal alamat `/exec` dan kod sambungan.
3. Ulang pada peranti lain dengan alamat dan kod yang sama.

Pada iPhone, pasang dahulu sebelum menyambung, kerana aplikasi yang dipasang menyimpan data berasingan daripada Safari.
