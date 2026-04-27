import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Target, BookOpen, Users, Building2, ArrowRight, Leaf, Award, Camera, Calendar, User, Lightbulb, Zap } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { OrchidAnimation, FloatingOrchidPetals } from '../components/custom/OrchidAnimation';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/custom/AnimatedSection';
import { profileAPI, facilitiesAPI, activitiesAPI, staffAPI, galleryAPI } from '../lib/api';

const pillars = [
  { icon: Users, title: 'Guru', desc: 'Pendidik berdedikasi tinggi', color: '#1B4F72' },
  { icon: BookOpen, title: 'Siswa', desc: 'Pembelajar aktif dan kreatif', color: '#27AE60' },
  { icon: Leaf, title: 'Lingkungan', desc: 'Suasana belajar yang asri', color: '#F1C40F' },
];

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [facilities, setFacilities] = useState([]);
  const [activities, setActivities] = useState([]);
  const [staff, setStaff] = useState([]);
  const [gallery, setGallery] = useState([]);

  const dummyFacilities = [
    { id: 1, nama: 'Ruang Kelas Modern', deskripsi: 'Ruang kelas ber-AC dengan papan tulis digital', image_url: 'https://images.unsplash.com/photo-1579783902614-e3fb1be7fc81?w=400&h=300&fit=crop', kategori: 'Pembelajaran' },
    { id: 2, nama: 'Perpustakaan Digital', deskripsi: 'Perpustakaan dengan koleksi 5000+ buku', image_url: 'https://images.unsplash.com/photo-150784272343-583f20270319?w=400&h=300&fit=crop', kategori: 'Pembelajaran' },
    { id: 3, nama: 'Laboratorium Sains', deskripsi: 'Lab lengkap dengan peralatan modern', image_url: 'https://images.unsplash.com/photo-1530046339160-ce3e7fd45610?w=400&h=300&fit=crop', kategori: 'Pembelajaran' }
  ];

  const dummyStaff = [
    { id: 1, nama: 'Ibu Sri Hartini, S.Pd', jabatan: 'Kepala Sekolah', deskripsi: '25 tahun pengalaman di bidang pendidikan', image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop', bidang: 'Kepemimpinan' },
    { id: 2, nama: 'Bapak Ahmad Mulyana, S.Pd', jabatan: 'Guru Kelas IV', deskripsi: 'Metode pembelajaran inovatif dan interaktif', image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', bidang: 'Pendidikan' },
    { id: 3, nama: 'Ibu Dina Kusumawati, S.Pd', jabatan: 'Guru Bahasa Indonesia', deskripsi: 'Spesialis bahasa dengan pendekatan kreatif', image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop', bidang: 'Bahasa' },
    { id: 4, nama: 'Bapak Rinto Sulaiman, S.Pd', jabatan: 'Guru Matematika', deskripsi: 'Ahli matematika yang berpengalaman', image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop', bidang: 'Sains' }
  ];

  const dummyGallery = [
    { id: 1, judul: 'Upacara Bendera', image_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop', kategori: 'Kegiatan Rutin' },
    { id: 2, judul: 'Pembelajaran di Kelas', image_url: 'https://images.unsplash.com/photo-1427504494785-cdba58338d6e?w=500&h=400&fit=crop', kategori: 'Akademik' },
    { id: 3, judul: 'Ekstrakurikuler Olahraga', image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=400&fit=crop', kategori: 'Olahraga' }
  ];

  const dummyActivities = [
    { id: 1, judul: 'Upacara Bendera Rutin', tanggal: '04 Februari 2025', konten: 'Upacara bendera untuk menanamkan nilai nasionalisme', image_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop', kategori: 'Kegiatan Rutin' },
    { id: 2, judul: 'Program Literasi Digital', tanggal: '11 Februari 2025', konten: 'Program literasi digital untuk era modern', image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop', kategori: 'Teknologi' },
    { id: 3, judul: 'Kompetisi Olahraga', tanggal: '18 Februari 2025', konten: 'Kompetisi olahraga antar kelas', image_url: 'https://images.unsplash.com/photo-1517836357463-d25ddfcb53ef?w=600&h=400&fit=crop', kategori: 'Olahraga' }
  ];

  const coreValues = [
    { icon: Users, title: 'Integritas', desc: 'Jujur dan konsisten', color: '#1B4F72' },
    { icon: Leaf, title: 'Keberlanjutan', desc: 'Peduli lingkungan', color: '#27AE60' },
    { icon: Award, title: 'Keunggulan', desc: 'Kualitas terbaik', color: '#F1C40F' },
    { icon: Lightbulb, title: 'Inovasi', desc: 'Berpikir kreatif', color: '#E74C3C' }
  ];

  useEffect(() => {
    profileAPI.get().then(r => setProfile(r.data)).catch(() => { });
    facilitiesAPI.list().then(r => setFacilities(r.data.length > 0 ? r.data : dummyFacilities)).catch(() => setFacilities(dummyFacilities));
    activitiesAPI.list().then(r => setActivities(r.data.length > 0 ? r.data : dummyActivities)).catch(() => setActivities(dummyActivities));
    staffAPI.list().then(r => setStaff(r.data.length > 0 ? r.data : dummyStaff)).catch(() => setStaff(dummyStaff));
    galleryAPI.list().then(r => setGallery(r.data.length > 0 ? r.data : dummyGallery)).catch(() => setGallery(dummyGallery));
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section data-testid="hero-section" className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F5E9]">
        <FloatingOrchidPetals />
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4F72]/5 text-[#1B4F72] text-xs font-semibold mb-6">
                  <Leaf className="w-3 h-3" /> UPTD Satuan Pendidikan
                </span>
                <h1 className="font-['Nunito'] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B4F72] leading-tight mb-6">
                  SDN Sumber<br />
                  <span className="text-[#27AE60]">Kejayan</span>{' '}
                  <span className="text-[#F1C40F]">03</span>
                </h1 >
                <p className="text-base md:text-lg text-[#475569] max-w-lg leading-relaxed mb-8">
                  Mendidik generasi beriman, cerdas, dan berakhlak mulia.Seperti bunga anggrek yang mekar dengan ketekunan, kami membimbing setiap siswa menuju kemuliaan ilmu.
                </p >
                <div className="flex flex-wrap gap-4">
                  <Link to="/tentang">
                    <Button data-testid="hero-about-btn" className="rounded-full bg-[#1B4F72] hover:bg-[#2E86C1] px-6 py-3 text-white btn-hover">
                      Kenali Kami <ArrowRight className="w-4 h-4 ml-2" />
                    </Button >
                  </Link >
                  <Link to="/galeri">
                    <Button data-testid="hero-gallery-btn" variant="outline" className="rounded-full border-[#27AE60] text-[#27AE60] hover:bg-[#27AE60] hover:text-white px-6 py-3">
                      Lihat Galeri
                    </Button >
                  </Link >
                </div >
              </motion.div >
            </div >
            <div className="lg:col-span-5 flex justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative"
              >
                <div className="w-64 h-64 md:w-80 md:h-80">
                  <OrchidAnimation className="w-full h-full" />
                </div >
                <div className="absolute -bottom-4 -right-4 w-20 h-20 rounded-full bg-[#F1C40F]/10 animate-pulse" />
                <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-[#27AE60]/10 animate-pulse" style={{ animationDelay: '1s' }} />
              </motion.div >
            </div >
          </div >
        </div >
        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" className="w-full" preserveAspectRatio="none">
            <path fill="#F8FAFC" d="M0,20 C360,60 720,0 1080,40 C1260,55 1380,15 1440,30 L1440,60 L0,60 Z" />
          </svg >
        </div >
      </section >

      {/* Three Pillars */}
      <section data-testid="pillars-section" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#27AE60] text-sm font-semibold uppercase tracking-wider">Tiga Pilar Pendidikan</span>
            <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72] mt-3">
              Guru, Siswa, dan Lingkungan Belajar
            </h2 >
            <p className="text-[#475569] mt-3 max-w-xl mx-auto text-sm md:text-base">
              Tiga kelopak bunga anggrek melambangkan tiga pilar utama pendidikan yang saling melengkapi.
            </p >
          </AnimatedSection >
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {
              pillars.map((p, i) => (
                <StaggerItem key={i}>
                  <Card className="card-hover organic-radius border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden group bg-white">
                    <CardContent className="p-8">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5" style={{ backgroundColor: `${p.color}10` }}>
                        <p.icon className="w-7 h-7" style={{ color: p.color }} />
                      </div>
                      <h3 className="font-['Nunito'] text-xl font-bold text-[#1E293B] mb-2">{p.title}</h3>
                      <p className="text-[#475569] text-sm">{p.desc}</p>
                      <div className="w-12 h-1 rounded-full mt-5 transition-all duration-300 group-hover:w-full" style={{ backgroundColor: p.color }} />
                    </CardContent >
                  </Card >
                </StaggerItem >
              ))
            }
          </StaggerContainer >
        </div >
      </section >

      {/* Vision & Mission */}
      {
        profile && (
          <section data-testid="visi-misi-section" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 relative bg-[#F8FAFC] overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1B4F72]/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#27AE60]/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[#1B4F72] text-sm font-semibold uppercase tracking-wider">Arah & Tujuan</span>
                <h2 className="font-['Nunito'] text-3xl md:text-5xl font-extrabold text-[#1B4F72] mt-3">Visi & Misi Kami</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                <AnimatedSection>
                  <Card className="h-full border-0 shadow-[0_20px_60px_rgb(27,79,114,0.05)] rounded-[2rem] bg-white/60 backdrop-blur-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#1B4F72]/10 to-transparent rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
                    <CardContent className="p-8 md:p-10 relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1B4F72] to-[#2E86C1] flex items-center justify-center mb-8 shadow-lg shadow-[#1B4F72]/20">
                        <Eye className="w-8 h-8 text-white" />
                      </div >
                      <h3 className="font-['Nunito'] text-2xl font-bold text-[#1E293B] mb-6">Visi</h3>
                      <p className="text-[#475569] leading-relaxed text-base md:text-lg italic font-medium">"{profile.visi}"</p>
                    </CardContent>
                  </Card>
                </AnimatedSection >
                <AnimatedSection delay={0.2}>
                  <Card className="h-full border-0 shadow-[0_20px_60px_rgb(39,174,96,0.05)] rounded-[2rem] bg-white/60 backdrop-blur-xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#27AE60]/10 to-transparent rounded-br-full opacity-50 group-hover:scale-110 transition-transform duration-500 pointer-events-none" />
                    <CardContent className="p-8 md:p-10 relative z-10">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#27AE60] to-[#58D68D] flex items-center justify-center mb-8 shadow-lg shadow-[#27AE60]/20">
                        <Target className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-['Nunito'] text-2xl font-bold text-[#1E293B] mb-6">Misi</h3>
                      <div className="space-y-5">
                        {
                          profile.misi?.split('n').map((m, i) => (
                            <div key={i} className="flex items-start gap-4">
                              <div className="w-8 h-8 rounded-full bg-[#27AE60]/10 flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#27AE60]/20">
                                <span className="text-[#27AE60] text-sm font-bold">{i + 1}</span>
                              </div >
                              <p className="text-[#475569] text-base leading-relaxed">{m.replace(/^d+.s*/, '')}</p>
                            </div >
                          ))
                        }
                      </div >
                    </CardContent>
                  </Card>
                </AnimatedSection >
              </div >
            </div >
          </section >
        )
      }

      {/* Facilities Preview */}
      {
        facilities.length > 0 && (
          <section data-testid="facilities-preview" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto">
              <AnimatedSection className="flex items-end justify-between mb-12">
                <div >
                  <span className="text-[#27AE60] text-sm font-semibold uppercase tracking-wider">Fasilitas</span>
                  <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72] mt-2">Sarana & Prasarana</h2>
                </div >
                <Link to="/fasilitas">
                  <Button variant="ghost" className="text-[#1B4F72] hover:text-[#2E86C1]" data-testid="see-all-facilities-btn">
                    Lihat Semua <ArrowRight className="w-4 h-4 ml-1" />
                  </Button >
                </Link >
              </AnimatedSection >
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {
                  facilities.map((f) => (
                    <StaggerItem key={f.id}>
                      <Card className="card-hover overflow-hidden border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl bg-white">
                        <div className="h-48 bg-slate-100 overflow-hidden">
                          <img src={f.image_url} alt={f.nama} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" loading="lazy" />
                        </div>
                        <CardContent className="p-6">
                          <h3 className="font-['Nunito'] text-lg font-bold text-[#1E293B] mb-2">{f.nama}</h3>
                          <p className="text-[#475569] text-sm line-clamp-2">{f.deskripsi}</p>
                        </CardContent >
                      </Card >
                    </StaggerItem >
                  ))
                }
              </StaggerContainer >
            </div >
          </section >
        )
      }

      {/* Activities Preview */}
      {
        activities.length > 0 && (
          <section data-testid="activities-preview" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
            <div className="max-w-7xl mx-auto">
              <AnimatedSection className="text-center mb-12">
                <span className="text-[#F1C40F] text-sm font-semibold uppercase tracking-wider">Kegiatan Terbaru</span>
                <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72] mt-2">Aktivitas Sekolah</h2>
              </AnimatedSection >
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {
                  activities.map((a) => (
                    <StaggerItem key={a.id}>
                      <Card className="card-hover border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl overflow-hidden bg-white">
                        {a.image_url && (
                          <div className="h-44 overflow-hidden">
                            <img src={a.image_url} alt={a.judul} className="w-full h-full object-cover" loading="lazy" />
                          </div>
                        )}
                        <CardContent className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <Award className="w-4 h-4 text-[#F1C40F]" />
                            <span className="text-xs text-[#94A3B8]">{a.tanggal}</span>
                          </div >
                          <h3 className="font-['Nunito'] text-lg font-bold text-[#1E293B] mb-2">{a.judul}</h3>
                          <p className="text-[#475569] text-sm line-clamp-2">{a.konten}</p>
                        </CardContent >
                      </Card >
                    </StaggerItem >
                  ))
                }
              </StaggerContainer >
              <AnimatedSection className="text-center mt-10">
                <Link to="/kegiatan">
                  <Button data-testid="see-all-activities-btn" className="rounded-full bg-[#1B4F72] hover:bg-[#2E86C1] text-white btn-hover">
                    Semua Kegiatan <ArrowRight className="w-4 h-4 ml-2" />
                  </Button >
                </Link >
              </AnimatedSection >
            </div >
          </section >
        )}

      {/* Guru & Staf Section */}
      {staff.length > 0 && (
        <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection className="text-center mb-16">
              <span className="text-[#27AE60] text-sm font-semibold uppercase tracking-wider">Tim Profesional</span>
              <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72] mt-3">Guru & Staf Kami</h2>
              <p className="text-[#475569] mt-3 max-w-xl mx-auto text-sm md:text-base">
                Tim berdedikasi tinggi dalam membentuk masa depan generasi penerus bangsa
              </p>
            </AnimatedSection>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {staff.slice(0, 4).map((s) => (
                <StaggerItem key={s.id}>
                  <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl overflow-hidden card-hover text-center bg-white h-full">
                    <div className="pt-8 pb-4 flex justify-center">
                      <div className="w-28 h-28 rounded-full overflow-hidden bg-slate-200 border-4 border-[#F8FAFC] shadow-lg">
                        {s.image_url ? (
                          <img src={s.image_url} alt={s.nama} className="w-full h-full object-cover" />
                        ) : (
                          <div className="flex items-center justify-center w-full h-full text-slate-400 bg-slate-100">
                            <User className="w-10 h-10" />
                          </div>
                        )}
                      </div>
                    </div>
                    <CardContent className="px-6 pb-8">
                      {s.bidang && (
                        <span className="inline-block px-2 py-1 bg-[#27AE60]/10 text-[#27AE60] text-xs font-semibold rounded-full mb-2">
                          {s.bidang}
                        </span>
                      )}
                      <h3 className="font-bold text-[#1B4F72] mb-1 text-sm">{s.nama}</h3>
                      <p className="text-[#27AE60] text-xs font-semibold mb-3">{s.jabatan}</p>
                      <p className="text-[#475569] text-xs leading-relaxed">{s.deskripsi}</p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Galeri Section */}
      {gallery.length > 0 && (
        <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection className="text-center mb-16">
              <span className="text-[#27AE60] text-sm font-semibold uppercase tracking-wider">Dokumentasi</span>
              <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72] mt-3">Galeri Sekolah</h2>
              <p className="text-[#475569] mt-3 max-w-xl mx-auto text-sm md:text-base">
                Momen dan kenangan berharga dari berbagai kegiatan sekolah
              </p>
            </AnimatedSection>
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.slice(0, 6).map((img) => (
                <StaggerItem key={img.id}>
                  <Card className="overflow-hidden border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl group cursor-pointer bg-white">
                    <div className="h-56 relative overflow-hidden bg-slate-100">
                      {img.image_url ? (
                        <img src={img.image_url} alt={img.judul} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full text-slate-300">
                          <Camera className="w-12 h-12" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <h3 className="text-white font-bold text-sm">{img.judul}</h3>
                      </div>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
      )}

      {/* Core Values Section */}
      <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="text-[#27AE60] text-sm font-semibold uppercase tracking-wider">Nilai Inti Kami</span>
            <h2 className="font-['Nunito'] text-2xl md:text-3xl font-bold text-[#1B4F72] mt-3">Empat Pilar Nilai Fundamental</h2>
            <p className="text-[#475569] mt-3 max-w-xl mx-auto text-sm md:text-base">
              Nilai-nilai yang membentuk identitas dan budaya organisasi kami
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => {
              const IconComponent = value.icon;
              return (
                <StaggerItem key={idx}>
                  <motion.div whileHover={{ translateY: -8 }} className="h-full">
                    <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl h-full bg-white text-center card-hover">
                      <CardContent className="p-8">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 mx-auto"
                          style={{ backgroundColor: `${value.color}15` }}
                        >
                          <IconComponent className="w-7 h-7" style={{ color: value.color }} />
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

      {/* CTA */}
      <section data-testid="cta-section" className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#1B4F72] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {
            [...Array(8)].map((_, i) => (
              <div key={i} className="absolute rice-sway" style={{ left: `${i * 13}%`, bottom: 0 }}>
                <svg width="30" height="100" viewBox="0 0 30 100">
                  <path d="M15 100 Q15 50 12 25 Q10 10 15 0" stroke="#F1C40F" strokeWidth="2" fill="none" />
                  <ellipse cx="10" cy="20" rx="5" ry="10" fill="#F1C40F" opacity="0.4" />
                </svg >
              </div >
            ))
          }
        </div >
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <AnimatedSection >
            <h2 className="font-['Nunito'] text-3xl md:text-4xl font-bold text-white mb-6">
              Bersama Mewujudkan Pendidikan Terbaik
            </h2 >
            <p className="text-white/70 mb-8 text-sm md:text-base">
              Seperti padi yang semakin berisi semakin merunduk, pendidikan yang baik membentuk karakter yang rendah hati dan bijaksana.
            </p >
            <Link to="/tentang">
              <Button data-testid="cta-about-btn" className="rounded-full bg-[#F1C40F] text-[#1B4F72] hover:bg-[#F9E154] font-bold px-8 py-3 btn-hover">
                Pelajari Lebih Lanjut
              </Button >
            </Link >
          </AnimatedSection >
        </div >
      </section >
    </div >
  );
}

