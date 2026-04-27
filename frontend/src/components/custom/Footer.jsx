import { Flower2, BookOpen, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const RiceStalks = () => (
  <div className="absolute bottom-0 left-0 right-0 h-24 overflow-hidden pointer-events-none opacity-20">
    {[...Array(12)].map((_, i) => (
      <div
        key={i}
        className={`absolute bottom-0 ${i % 2 === 0 ? 'rice-sway' : 'rice-sway-slow'}`}
        style={{ left: `${i * 8.5}%` }}
      >
        <svg width="20" height="80" viewBox="0 0 20 80">
          <path d="M10 80 Q10 40 8 20 Q7 10 10 0" stroke="#27AE60" strokeWidth="2" fill="none" />
          <ellipse cx="7" cy="15" rx="4" ry="8" fill="#27AE60" opacity="0.6" transform="rotate(-20 7 15)" />
          <ellipse cx="13" cy="25" rx="3" ry="6" fill="#27AE60" opacity="0.5" transform="rotate(15 13 25)" />
        </svg>
      </div>
    ))}
  </div>
);

export const Footer = () => (
  <footer data-testid="main-footer" className="relative bg-[#1B4F72] text-white overflow-hidden">
    <RiceStalks />
    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-16 md:py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <Flower2 className="w-6 h-6 text-[#F1C40F]" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-['Nunito']">SDN Sumber Kejayan 03</h3>
              <p className="text-white/60 text-xs">UPTD Satuan Pendidikan</p>
            </div>
          </div>
          <p className="text-white/70 text-sm leading-relaxed">
            Mendidik generasi yang beriman, cerdas, dan berakhlak mulia dengan cinta ilmu yang tulus.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider text-[#F1C40F] mb-5 font-['Nunito']">Navigasi</h4>
          <div className="space-y-3">
            {[
              { path: '/tentang', label: 'Tentang Kami', icon: BookOpen },
              { path: '/fasilitas', label: 'Fasilitas', icon: BookOpen },
              { path: '/galeri', label: 'Galeri', icon: BookOpen },
              { path: '/guru', label: 'Guru & Staf', icon: BookOpen },
            ].map((link) => (
              <Link key={link.path} to={link.path} className="block text-white/70 hover:text-[#F1C40F] text-sm transition-colors duration-200">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider text-[#F1C40F] mb-5 font-['Nunito']">Kontak</h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#F1C40F] mt-0.5 flex-shrink-0" />
              <p className="text-white/70 text-sm">Desa Sumber Kejayan, Kecamatan Mayang, Kabupaten Jember, Jawa Timur</p>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#F1C40F] flex-shrink-0" />
              <p className="text-white/70 text-sm">(0331) 123-4567</p>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#F1C40F] flex-shrink-0" />
              <p className="text-white/70 text-sm">sdnsumberkejayan03@gmail.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-white/10 text-center">
        <p className="text-white/50 text-xs">&copy; {new Date().getFullYear()} SDN Sumber Kejayan 03. Seluruh hak cipta dilindungi.</p>
      </div>
    </div>
  </footer>
);
