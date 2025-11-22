# 🚀 Panduan Deployment BOZQ Barbershop

## Pilihan Deployment

### 1. Deploy ke Vercel (RECOMMENDED - Gratis & Mudah)

#### Via Vercel Dashboard (Paling Mudah)

1. **Push ke GitHub terlebih dahulu:**
   \`\`\`bash
   # Sudah ada git repository, tinggal push
   git remote add origin https://github.com/USERNAME/bozq-barbershop.git
   git push -u origin main
   \`\`\`

2. **Deploy via Vercel:**
   - Buka https://vercel.com
   - Login dengan GitHub
   - Click "Add New Project"
   - Import repository "bozq-barbershop"
   - Vercel akan auto-detect Vite
   - Click "Deploy"
   - Selesai! 🎉

**Hasilnya:**
- URL Production: `https://bozq-barbershop.vercel.app`
- Auto-deploy setiap push ke GitHub
- Free SSL Certificate
- Global CDN

#### Via Vercel CLI

\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
\`\`\`

---

### 2. Deploy ke Netlify (Alternative)

1. **Push ke GitHub** (sama seperti Vercel)

2. **Deploy via Netlify:**
   - Buka https://netlify.com
   - Login dengan GitHub
   - Click "Add new site"
   - Import from GitHub
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy"

**Hasilnya:**
- URL Production: `https://bozq-barbershop.netlify.app`
- Auto-deploy setiap push
- Free hosting

---

### 3. Deploy ke GitHub Pages

\`\`\`bash
# Install gh-pages
npm install -D gh-pages

# Add deploy script to package.json
npm pkg set scripts.deploy="vite build && gh-pages -d dist"

# Deploy
npm run deploy
\`\`\`

**Hasilnya:**
- URL: `https://USERNAME.github.io/bozq-barbershop`

---

### 4. Manual Upload ke Shared Hosting

\`\`\`bash
# Build production
npm run build

# Upload folder dist/ ke hosting via FTP/cPanel
# Point domain ke folder dist/
\`\`\`

Hosting yang support:
- Hostinger
- Niagahoster  
- IDCloudHost
- cPanel hosting lainnya

---

## 📋 Pre-Deployment Checklist

✅ **Sudah Dilakukan:**
- [x] Build berhasil tanpa error
- [x] Semua component sudah dibuat
- [x] Data harga sesuai daftar resmi
- [x] Foto galeri sudah diupload
- [x] Responsive design sudah ditest
- [x] Git repository sudah initialized
- [x] README.md lengkap

⚠️ **Yang Perlu Diganti (Optional):**
- [ ] Nomor WhatsApp di `Contact.tsx` (sekarang placeholder)
- [ ] Link Google Maps kalau berbeda
- [ ] Logo/favicon custom (sekarang pakai default Vite)
- [ ] Link social media Instagram/Facebook

---

## 🔧 Update Konten Setelah Deploy

### Update Nomor WhatsApp

Edit file `src/components/Contact.tsx`:

\`\`\`tsx
// Cari baris ini (line 44 & 84):
href="tel:+628123456789"  // Ganti dengan nomor asli
href="https://wa.me/628123456789"  // Ganti dengan nomor asli
\`\`\`

### Update Harga

Edit file `src/components/Services.tsx`:

\`\`\`tsx
// Edit array services mulai line 5
const services = [
  {
    title: 'Cukur Dewasa & Remaja',
    price: 'Rp. 18.000',  // Ganti harga disini
    // ...
  },
  // ...
]
\`\`\`

### Tambah Foto Galeri

1. Taruh foto baru di folder `public/gallery/`
2. Edit `src/components/Gallery.tsx`:

\`\`\`tsx
const images = [
  '/gallery/haircut-1.jpg',
  '/gallery/haircut-2.jpg',
  '/gallery/your-new-photo.jpg',  // Tambah disini
  // ...
]
\`\`\`

3. Rebuild dan deploy ulang

---

## 🌐 Custom Domain (Optional)

### Vercel
1. Buka project di Vercel Dashboard
2. Settings → Domains
3. Add domain (e.g., `www.bozqbarbershop.com`)
4. Update DNS records sesuai instruksi

### Netlify
Similar dengan Vercel, lewat dashboard

---

## 📊 Analytics (Optional)

### Google Analytics

Tambah di `index.html` sebelum `</head>`:

\`\`\`html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
\`\`\`

---

## 🔄 Update & Re-deploy

Setelah deploy, untuk update:

\`\`\`bash
# Edit files
# Commit changes
git add .
git commit -m "Update prices"
git push origin main

# Vercel/Netlify akan auto-deploy!
\`\`\`

---

## 🆘 Troubleshooting

### Build Error
\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
\`\`\`

### Blank Page After Deploy
- Check browser console for errors
- Pastikan `vercel.json` ada di root
- Pastikan base path di `vite.config.ts` sesuai

### Images Not Loading
- Pastikan foto ada di `public/gallery/`
- Path harus `/gallery/nama-file.jpg` (slash di depan)

---

## 📞 Butuh Bantuan?

Jika ada masalah deployment:
1. Check dokumentasi Vercel: https://vercel.com/docs
2. Check dokumentasi Vite: https://vitejs.dev/guide/
3. Contact developer via WhatsApp

---

**Status:** ✅ Ready to Deploy!

Pilih salah satu metode di atas dan deploy! 🚀
