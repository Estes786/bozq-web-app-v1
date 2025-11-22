# 🚀 Quick Start Guide - BOZQ Barbershop

## ✅ Project Selesai 100%!

Landing page BOZQ Barbershop sudah **production-ready** dan siap deploy!

---

## 🌐 Live Preview

### Sandbox (Aktif Sekarang)
👉 **https://3000-imdhgw510r6khlszncb9d-18e660f9.sandbox.novita.ai**

Bisa langsung dibuka untuk preview lengkap!

---

## 📦 Download Project

### Full Source Code
📥 **https://www.genspark.ai/api/files/s/12hGMa6I**

File: `bozq-barbershop-complete.tar.gz` (757 KB)

**Cara extract:**
\`\`\`bash
tar -xzf bozq-barbershop-complete.tar.gz
cd webapp
npm install
npm run dev
\`\`\`

---

## ⚡ 3 Langkah Deploy ke Vercel (Gratis)

### 1️⃣ Update Nomor WhatsApp (Wajib!)

Edit file `src/components/Contact.tsx`:

**Cari baris 44 dan 84**, ganti nomor ini:
\`\`\`tsx
// Dari:
href="tel:+628123456789"
href="https://wa.me/628123456789"

// Ke nomor asli BOZQ:
href="tel:+6281234567890"  // contoh
href="https://wa.me/6281234567890"  // contoh
\`\`\`

Save dan commit:
\`\`\`bash
git add .
git commit -m "Update WhatsApp number"
\`\`\`

### 2️⃣ Push ke GitHub

\`\`\`bash
# Buat repo baru di GitHub dulu: github.com/new
# Nama repo: bozq-barbershop

# Di terminal:
git remote add origin https://github.com/USERNAME/bozq-barbershop.git
git push -u origin main
\`\`\`

### 3️⃣ Deploy di Vercel

1. Buka **https://vercel.com**
2. Login dengan GitHub
3. Click **"New Project"**
4. Import **"bozq-barbershop"**
5. Click **"Deploy"**
6. Tunggu 1-2 menit
7. ✅ **Selesai!**

URL otomatis: `https://bozq-barbershop.vercel.app`

---

## 📱 Yang Udah Jadi

### ✅ Features
- Hero section dengan tagline "Duduk Anteng, Pulang Ganteng"
- 9 layanan lengkap dengan harga sesuai daftar
- Gallery dengan foto asli barbershop (3 foto)
- Testimoni pelanggan dengan rating
- Form booking online
- Info kontak lengkap + Google Maps
- Responsive mobile & desktop

### ✅ Data Akurat
- ✅ Harga sesuai daftar price list
- ✅ Jam buka: 09.00 - 21.00 WIB
- ✅ Alamat: Jl. Raya Kedungrandu, Patikraja
- ✅ Link Google Maps sudah benar
- ✅ Foto gallery dari upload Anda

### ⚠️ Yang Perlu Diganti
- ❌ Nomor WhatsApp (masih placeholder)
- ❌ Link Instagram/Facebook (opsional)

---

## 📚 Dokumentasi Lengkap

Ada 3 file dokumentasi:

1. **README.md** - Overview dan cara pakai
2. **DEPLOYMENT.md** - Panduan deploy detail (Vercel, Netlify, dll)
3. **PROJECT_SUMMARY.md** - Technical summary lengkap

Baca kalau butuh info lebih detail!

---

## 🔄 Update Konten Nanti

### Update Harga
Edit `src/components/Services.tsx`:
\`\`\`tsx
{
  title: 'Cukur Dewasa & Remaja',
  price: 'Rp. 18.000',  // Ubah disini
  // ...
}
\`\`\`

### Tambah Foto Gallery
1. Taruh foto di `public/gallery/foto-baru.jpg`
2. Edit `src/components/Gallery.tsx`:
\`\`\`tsx
const images = [
  '/gallery/haircut-1.jpg',
  '/gallery/haircut-2.jpg',
  '/gallery/foto-baru.jpg',  // Tambah disini
]
\`\`\`

3. Build dan push:
\`\`\`bash
npm run build
git add .
git commit -m "Add new gallery photo"
git push origin main
# Vercel auto-deploy!
\`\`\`

---

## 🆘 Troubleshooting

### Build Error
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
npm run build
\`\`\`

### Lupa Password GitHub
Reset di github.com/password_reset

### Vercel Deploy Gagal
- Pastikan push ke GitHub berhasil
- Check build logs di Vercel dashboard
- Pastikan `vercel.json` ada di root

---

## 💡 Tips

1. **Vercel gratis selamanya** untuk project personal
2. **Auto-deploy** setiap kali push ke GitHub
3. **SSL certificate gratis** dari Vercel
4. **Global CDN** untuk akses cepat di seluruh dunia

---

## 📞 Kontak

Kalau ada masalah:
1. Baca `DEPLOYMENT.md` dulu
2. Check dokumentasi Vercel: vercel.com/docs
3. Tanya developer via WhatsApp

---

## ✨ That's It!

Project udah selesai 100%. Tinggal:
1. Ganti nomor WA (5 menit)
2. Push ke GitHub (2 menit)
3. Deploy di Vercel (2 menit)

**Total: < 10 menit** 🚀

Good luck! 🎉
