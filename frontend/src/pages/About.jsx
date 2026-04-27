import { useEffect, useState } from 'react';
import { Eye, Target, BookOpen, History, Flower2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/custom/AnimatedSection';
import { FloatingOrchidPetals } from '../components/custom/OrchidAnimation';
import { profileAPI } from '../lib/api';

export default function About() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    profileAPI.get().then(r => setProfile(r.data)).catch(() => { });
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-gradient-to-br from-[#F8FAFC] to-[#E8F5E9] overflow-hidden">
        <FloatingOrchidPetals />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4F72]/5 text-[#1B4F72] text-xs font-semibold mb-4">
              <Flower2 className="w-3 h-3" /> Tentang Kami
            </span>
            <h1 data-testid="about-title" className="font-['Nunito'] text-4xl sm:text-5xl font-extrabold text-[#1B4F72] mb-4">
              Tentang Sekolah Kami
            </h1>
            <p className="text-[#475569] max-w-2xl text-base md:text-lg">
              Mengenal lebih dekat SDN Sumber Kejayan 03, sekolah yang tumbuh bersama alam dan membentuk karakter generasi penerus bangsa.
            </p >
          </AnimatedSection >
        </div >
      </section >

      {/* Sejarah */}
      {
        profile && (
          <section data-testid="history-section" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <AnimatedSection className="lg:col-span-5">
                  <div className="relative rounded-3xl overflow-hidden h-80">
                    <img
                      src="https://images.unsplash.com/photo-1600792170156-7fdc12ed6733?w=600"
                      alt="Siswa SDN Sumber Kejayan 03"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1B4F72]/30 to-transparent" />
                  </div >
                </AnimatedSection >
                <AnimatedSection className="lg:col-span-7" delay={0.2}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#1B4F72]/10 flex items-center justify-center">
                      <History className="w-6 h-6 text-[#1B4F72]" />
                    </div >
                    <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72]">Sejarah Sekolah</h2>
                  </div >
                  <p className="text-[#475569] leading-relaxed whitespace-pre-line text-sm md:text-base">
                    {profile.sejarah}
                  </p >
                </AnimatedSection >
              </div >
            </div >
          </section >
        )
      }

      {/* Visi & Misi */}
      {
        profile && (
          <section data-testid="visi-misi-detail" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto">
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <StaggerItem >
                  <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl h-full bg-white">
                    <CardContent className="p-8 md:p-10">
                      <div className="w-14 h-14 rounded-2xl bg-[#1B4F72]/10 flex items-center justify-center mb-6">
                        <Eye className="w-7 h-7 text-[#1B4F72]" />
                      </div >
                      <h2 className="font-['Nunito'] text-2xl font-bold text-[#1B4F72] mb-4">Visi</h2>
                      <p data-testid="visi-text" className="text-[#475569] leading-relaxed">{profile.visi}</p>
                    </CardContent >
                  </Card >
                </StaggerItem >
                <StaggerItem>
                  <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl h-full bg-white">
                    <CardContent className="p-8 md:p-10">
                      <div className="w-14 h-14 rounded-2xl bg-[#27AE60]/10 flex items-center justify-center mb-6">
                        <Target className="w-7 h-7 text-[#27AE60]" />
                      </div>
                      <h2 className="font-['Nunito'] text-2xl font-bold text-[#1B4F72] mb-4">Misi</h2>
                      <div className="space-y-4" data-testid="misi-text">
                        {
                          profile.misi?.split('n').map((m, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <div className="w-7 h-7 rounded-full bg-[#27AE60] flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-xs font-bold">{i + 1}</span>
                              </div >
                              <p className="text-[#475569] text-sm">{m.replace(/^d+.s*/, '')}</p>
                            </div >
                          ))
                        }
                      </div >
                    </CardContent >
                  </Card >
                </StaggerItem >
              </StaggerContainer >
            </div >
          </section >
        )
      }

      {/* Sambutan Kepala Sekolah */}
      {
        profile?.sambutan_kepsek && (
          <section data-testid="kepsek-section" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
            <div className="max-w-4xl mx-auto text-center">
              <AnimatedSection >
                <div className="w-16 h-16 rounded-full bg-[#F1C40F]/10 flex items-center justify-center mx-auto mb-6">
                  <BookOpen className="w-8 h-8 text-[#F1C40F]" />
                </div >
                <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72] mb-6">Sambutan Kepala Sekolah</h2>
                <blockquote className="text-[#475569] text-base md:text-lg leading-relaxed italic mb-6">
                  "{profile.sambutan_kepsek}"
                </blockquote >
                <p className="font-semibold text-[#1B4F72]">{profile.nama_kepsek}</p>
                <p className="text-[#94A3B8] text-sm">Kepala Sekolah SDN Sumber Kejayan 03</p>
              </AnimatedSection >
            </div >
          </section >
        )
      }

      {/* Logo Symbolism */}
      <section data-testid="logo-meaning-section" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 relative bg-[#1B4F72] overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#27AE60] opacity-10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#2E86C1] opacity-20 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-[#F1C40F] text-xs font-semibold mb-6 border border-white/20">
              <Flower2 className="w-4 h-4" /> Filosofi & Identitas
            </span>
            <h2 className="font-['Nunito'] text-3xl md:text-5xl font-extrabold text-white mb-4">Makna Logo Kami</h2>
            <p className="text-white/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Setiap guratan dan elemen dalam logo sekolah kami disadur dari filosofi alam dan Pancasila. Identitas yang mendidik anak-anak menuju pencerahan dan moral kokoh.
            </p>
          </AnimatedSection >
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {
              [
                { title: 'Bunga Anggrek', desc: 'Mengajarkan ketekunan perlahan yang membuahkan kemuliaan, serta keindahan batin yang memancar dari cinta tulus terhadap ilmu pengetahuan.', color: '#F1C40F', icon: '🌸' },
                { title: 'Tiga Kelopak', desc: 'Tiga pilar: Guru, Siswa, dan Lingkungan. Simbol perlindungan potensi, transisi pemahaman, dan pertumbuhan menuju inspirasi sejati.', color: '#27AE60', icon: '🌱' },
                { title: 'Warna Biru Tua', desc: 'Melambangkan pendidikan mendalam. Mengajarkan perenungan esensi dari nurani untuk pemahaman dan makna yang tak tergoyahkan.', color: '#3498DB', icon: '🌌' },
                { title: 'Buku Terbuka', desc: 'Hati dan pikiran yang siap menampung harta karun ilmu. Keterbukaan pikiran adalah kunci merajut pengalaman menjadi pemahaman hidup.', color: '#9B59B6', icon: '📖' },
                { title: 'Padi', desc: 'Sumber gizi kebijaksanaan bagi jiwa. Seperti padi yang merajut harapan, pendidikan merajut masa depan cerah melalui pencerahan budi.', color: '#F1C40F', icon: '🌾' },
                { title: 'Kapas', desc: 'Pendidikan sebagai kain pelindung. Serat kapas merajut moral dan prinsip, melindungi jiwa generasi muda laksana kain di tubuh.', color: '#27AE60', icon: '☁️' },
                { title: 'Hamparan Sawah', desc: 'Sekolah yang dikelilingi alam asri. Sawah mengajarkan kesederhanaan, ketekunan, membumi, keseimbangan, serta penghargaan terhadap kelestarian.', color: '#2ECC71', icon: '🏞️' },
              ].map((item, i) => (
                <StaggerItem key={i}>
                  <div className="group relative bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_8px_30px_rgb(255,255,255,0.05)]">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
                    <div className="text-3xl mb-4 opacity-90">{item.icon}</div>
                    <h3 className="font-['Nunito'] text-xl font-bold text-white mb-3 flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color, boxShadow: `0 0 10px ${item.color}` }} />
                      {item.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">{item.desc}</p>
                  </div >
                </StaggerItem >
              ))
            }
          </StaggerContainer >
        </div >
      </section >
    </div >
  );
}

