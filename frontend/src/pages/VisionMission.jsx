import { useEffect, useState } from 'react';
import { Eye, Target, Lightbulb, Users, Leaf, Award } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/custom/AnimatedSection';
import { FloatingOrchidPetals } from '../components/custom/OrchidAnimation';
import { profileAPI } from '../lib/api';
import { motion } from 'framer-motion';

export default function VisionMission() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    profileAPI.get().then(r => setProfile(r.data)).catch(() => { });
  }, []);

  const coreValues = [
    {
      icon: Users,
      title: 'Integritas',
      desc: 'Jujur dan konsisten dalam setiap tindakan',
      color: '#1B4F72'
    },
    {
      icon: Leaf,
      title: 'Keberlanjutan',
      desc: 'Peduli lingkungan dan masa depan',
      color: '#27AE60'
    },
    {
      icon: Award,
      title: 'Keunggulan',
      desc: 'Komitmen terhadap kualitas pendidikan terbaik',
      color: '#F1C40F'
    },
    {
      icon: Lightbulb,
      title: 'Inovasi',
      desc: 'Terus berkembang dan berpikir kreatif',
      color: '#E74C3C'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F5E9] overflow-hidden">
        <FloatingOrchidPetals />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <AnimatedSection className="text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4F72]/5 text-[#1B4F72] text-xs font-semibold mb-6">
              <Lightbulb className="w-3 h-3" /> Nilai & Komitmen Kami
            </span>
            <h1 className="font-['Nunito'] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B4F72] mb-6">
              Visi & Misi
            </h1>
            <p className="text-[#475569] max-w-2xl mx-auto text-base md:text-lg">
              Panduan utama yang mengarahkan setiap keputusan dan tindakan kami dalam memberikan pendidikan berkualitas tinggi.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Visi & Misi Cards */}
      {profile && (
        <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
          <div className="max-w-7xl mx-auto">
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <StaggerItem>
                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl h-full bg-gradient-to-br from-white to-[#F8FAFC]">
                  <CardContent className="p-8 md:p-10">
                    <div className="w-16 h-16 rounded-2xl bg-[#1B4F72]/10 flex items-center justify-center mb-6">
                      <Eye className="w-8 h-8 text-[#1B4F72]" />
                    </div>
                    <h2 className="font-['Nunito'] text-3xl font-bold text-[#1B4F72] mb-4">Visi</h2>
                    <p className="text-[#475569] leading-relaxed text-lg">{profile.visi}</p>
                  </CardContent>
                </Card>
              </StaggerItem>

              <StaggerItem>
                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl h-full bg-gradient-to-br from-white to-[#E8F5E9]">
                  <CardContent className="p-8 md:p-10">
                    <div className="w-16 h-16 rounded-2xl bg-[#27AE60]/10 flex items-center justify-center mb-6">
                      <Target className="w-8 h-8 text-[#27AE60]" />
                    </div>
                    <h2 className="font-['Nunito'] text-3xl font-bold text-[#1B4F72] mb-4">Misi</h2>
                    <div className="space-y-3">
                      {profile.misi?.split('\n').map((m, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#27AE60] flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-white text-xs font-bold">{i + 1}</span>
                          </div>
                          <p className="text-[#475569] text-sm leading-relaxed">{m.replace(/^\d+\.\s*/, '')}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Core Values Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#27AE60] text-sm font-semibold uppercase tracking-wider">Nilai Inti Kami</span>
            <h2 className="font-['Nunito'] text-2xl md:text-4xl font-bold text-[#1B4F72] mt-3 mb-4">
              Empat Pilar Nilai Fundamental
            </h2>
            <p className="text-[#475569] max-w-2xl mx-auto">
              Nilai-nilai ini membentuk identitas dan budaya organisasi kami dalam menjalani misi pendidikan.
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <StaggerItem key={idx}>
                  <motion.div
                    whileHover={{ translateY: -8 }}
                    className="h-full"
                  >
                    <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl h-full bg-white text-center card-hover">
                      <CardContent className="p-8">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 mx-auto"
                          style={{ backgroundColor: `${value.color}15` }}
                        >
                          <Icon className="w-7 h-7" style={{ color: value.color }} />
                        </div>
                        <h3 className="font-['Nunito'] font-bold text-[#1B4F72] text-lg mb-2">{value.title}</h3>
                        <p className="text-[#475569] text-sm">{value.desc}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Komitmen Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-['Nunito'] text-2xl md:text-4xl font-bold text-[#1B4F72] mb-4">
              Komitmen Kami
            </h2>
            <p className="text-[#475569] max-w-2xl mx-auto">
              Janji kami kepada siswa, orang tua, dan masyarakat luas
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Kualitas Pendidikan',
                desc: 'Memberikan pembelajaran yang relevan, interaktif, dan mengembangkan potensi setiap siswa sesuai dengan kurikulum terkini.'
              },
              {
                title: 'Lingkungan Inklusif',
                desc: 'Menciptakan ruang yang aman, ramah, dan mendukung bagi semua siswa tanpa memandang latar belakang apapun.'
              },
              {
                title: 'Kemitraan Komunitas',
                desc: 'Bekerja sama dengan orang tua, masyarakat, dan stakeholder untuk mendukung pertumbuhan holistik siswa.'
              },
              {
                title: 'Inovasi Berkelanjutan',
                desc: 'Terus mengembangkan metode pembelajaran, teknologi, dan program untuk meningkatkan kualitas pendidikan.'
              },
              {
                title: 'Pembangunan Karakter',
                desc: 'Menanamkan nilai-nilai moral, etika, dan tanggung jawab sosial sejak dini kepada generasi muda.'
              },
              {
                title: 'Keberlanjutan Lingkungan',
                desc: 'Mengintegrasikan kesadaran lingkungan dan praktik berkelanjutan dalam seluruh aspek sekolah.'
              }
            ].map((commitment, idx) => (
              <StaggerItem key={idx}>
                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl bg-white card-hover">
                  <CardContent className="p-8">
                    <div className="w-12 h-12 rounded-full bg-[#27AE60]/20 flex items-center justify-center mb-4">
                      <Award className="w-6 h-6 text-[#27AE60]" />
                    </div>
                    <h3 className="font-bold text-[#1B4F72] mb-3 text-lg">{commitment.title}</h3>
                    <p className="text-[#475569] text-sm leading-relaxed">{commitment.desc}</p>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
