import { Scissors } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center">
                <Scissors className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black text-white">BOZQ</span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Barbershop profesional di Banyumas dengan layanan berkualitas tinggi dan harga terjangkau.
              Duduk Anteng, Pulang Ganteng, Pulang Kilnis!
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Layanan</h3>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li>Cukur Dewasa & Remaja</li>
              <li>Cukur Balita & Anak</li>
              <li>Cukur & Keramas</li>
              <li>Semir & Bleaching</li>
              <li>Kumis & Jenggot</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Kontak</h3>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li>Jl. Raya Kedungrandu, Patikraja</li>
              <li>Banyumas, Jawa Tengah 53171</li>
              <li>
                <a href="tel:+628123456789" className="hover:text-amber-400 transition-colors">
                  +62 812-3456-789
                </a>
              </li>
              <li>Buka Setiap Hari: 09.00 - 21.00 WIB</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8 text-center">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} BOZQ Barbershop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
