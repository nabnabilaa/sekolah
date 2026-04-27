import { useEffect, useState } from 'react';
import { activitiesAPI } from '../lib/api';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/custom/AnimatedSection';
import { Card, CardContent } from '../components/ui/card';
import { Calendar, Image as ImageIcon, Flower2, Zap } from 'lucide-react';
import { FloatingOrchidPetals } from '../components/custom/OrchidAnimation';
import { motion } from 'framer-motion';

const dummyActivities = [
    {
        id: 1,
        judul: 'Upacara Bendera Rutin Setiap Hari Senin',
        tanggal: '04 Februari 2025',
        konten: 'Upacara bendera adalah kegiatan wajib yang dilakukan setiap hari Senin pagi untuk menanamkan nilai nasionalisme dan disiplin kepada semua siswa-siswi kami. Melalui kegiatan ini, kami membangun rasa cinta tanah air dan menghormati Pancasila.',
        image_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
        kategori: 'Kegiatan Rutin'
    },
    {
        id: 2,
        judul: 'Program Literasi Digital dan Coding untuk Siswa',
        tanggal: '11 Februari 2025',
        konten: 'Kami meluncurkan program literasi digital untuk mempersiapkan generasi muda menghadapi era digital. Siswa-siswi belajar basic programming, literasi cyber, dan penggunaan teknologi yang baik dan benar.',
        image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
        kategori: 'Teknologi'
    },
    {
        id: 3,
        judul: 'Kegiatan Olahraga dan Kompetisi Antar Kelas',
        tanggal: '18 Februari 2025',
        konten: 'Kompetisi olahraga antar kelas diadakan untuk menumbuhkan semangat sportivitas, kerjasama tim, dan gaya hidup sehat. Cabang olahraga yang dipertandingkan meliputi sepak bola, voli, bulu tangkis, dan lari cepat.',
        image_url: 'https://images.unsplash.com/photo-1517836357463-d25ddfcb53ef?w=600&h=400&fit=crop',
        kategori: 'Olahraga'
    },
    {
        id: 4,
        judul: 'Workshop Seni dan Budaya Tradisional',
        tanggal: '25 Februari 2025',
        konten: 'Workshop mengajarkan anak-anak tentang seni tradisional Indonesia seperti wayang kulit, batik, gamelan, dan tarian daerah. Program ini bertujuan melestarikan budaya lokal sambil mengembangkan kreativitas siswa.',
        image_url: 'https://images.unsplash.com/photo-1577720643272-265bc3f97a21?w=600&h=400&fit=crop',
        kategori: 'Seni dan Budaya'
    },
    {
        id: 5,
        judul: 'Program Penghijauan dan Edukasi Lingkungan',
        tanggal: '03 Maret 2025',
        konten: 'Siswa-siswi bersama guru menanam pohon dan tanaman hijau di lingkungan sekolah. Kegiatan ini dipadukan dengan edukasi tentang pentingnya menjaga lingkungan, daur ulang, dan keberlanjutan ekosistem.',
        image_url: 'https://images.unsplash.com/photo-1560028565-d3c6d3c9b5c8?w=600&h=400&fit=crop',
        kategori: 'Lingkungan'
    },
    {
        id: 6,
        judul: 'Kunjungan Edukatif ke Museum Nasional',
        tanggal: '10 Maret 2025',
        konten: 'Siswa kelas IV-VI melakukan kunjungan edukatif ke Museum Nasional untuk mempelajari sejarah, budaya, dan keragaman Indonesia secara langsung. Kegiatan ini memperkaya pengetahuan dan pengalaman belajar siswa.',
        image_url: 'https://images.unsplash.com/photo-1564307592515-20ee7e001e3c?w=600&h=400&fit=crop',
        kategori: 'Studi Lapangan'
    }
];

export default function Activities() {
    const [activities, setActivities] = useState([]);

    useEffect(() => {
        activitiesAPI.list()
            .then(r => setActivities(r.data.length > 0 ? r.data : dummyActivities))
            .catch(() => setActivities(dummyActivities));
    }, []);

    const categories = ['Semua', ...new Set(dummyActivities.map(a => a.kategori))];
    const [selectedCategory, setSelectedCategory] = useState('Semua');
    const filtered = selectedCategory === 'Semua' ? activities : activities.filter(a => a.kategori === selectedCategory);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F5E9] overflow-hidden">
                <FloatingOrchidPetals />
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <AnimatedSection className="text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4F72]/5 text-[#1B4F72] text-xs font-semibold mb-6">
                            <Zap className="w-3 h-3" /> Program & Kegiatan
                        </span>
                        <h1 className="font-['Nunito'] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B4F72] mb-6">
                            Kegiatan <span className="text-[#27AE60]">Sekolah</span>
                        </h1>
                        <p className="text-[#475569] max-w-2xl mx-auto text-base md:text-lg">
                            Berbagai kegiatan dan program unggulan yang dirancang untuk mengembangkan potensi akademik, karakter, dan keterampilan siswa-siswi kami secara menyeluruh.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Filter Section */}
            <section className="py-12 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <motion.button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                whileHover={{ scale: 1.05 }}
                                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                                    selectedCategory === cat
                                        ? 'bg-[#1B4F72] text-white shadow-lg'
                                        : 'bg-[#F8FAFC] text-[#475569] hover:bg-[#F1F5F9]'
                                }`}
                            >
                                {cat}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Activities List */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto">
                    <StaggerContainer className="space-y-8">
                        {filtered.map((a) => (
                            <StaggerItem key={a.id}>
                                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl overflow-hidden bg-white card-hover">
                                    <div className="grid grid-cols-1 md:grid-cols-3">
                                        <div className="h-64 md:h-full bg-slate-100 relative overflow-hidden">
                                            {a.image_url ? (
                                                <img src={a.image_url} alt={a.judul} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                                            ) : (
                                                <div className="flex items-center justify-center w-full h-full text-slate-300">
                                                    <ImageIcon className="w-12 h-12" />
                                                </div>
                                            )}
                                        </div>
                                        <CardContent className="p-8 md:col-span-2 flex flex-col justify-center">
                                            <div className="flex items-center gap-2 mb-4 text-[#27AE60] bg-[#27AE60]/10 px-4 py-2 rounded-full w-fit text-sm font-semibold">
                                                <Calendar className="w-4 h-4" />
                                                {a.tanggal}
                                            </div>
                                            {a.kategori && (
                                                <span className="inline-block px-3 py-1 bg-[#1B4F72]/10 text-[#1B4F72] text-xs font-semibold rounded-full mb-3 w-fit">
                                                    {a.kategori}
                                                </span>
                                            )}
                                            <h3 className="font-bold text-2xl text-[#1B4F72] mb-3">{a.judul}</h3>
                                            <p className="text-[#475569] leading-relaxed text-base">{a.konten}</p>
                                        </CardContent>
                                    </div>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>

                    {filtered.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-[#475569] text-lg">Tidak ada kegiatan untuk kategori ini</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-16">
                        <h2 className="font-['Nunito'] text-2xl md:text-4xl font-bold text-[#1B4F72] mb-4">
                            Manfaat Kegiatan Ekstrakurikuler
                        </h2>
                        <p className="text-[#475569] max-w-2xl mx-auto">
                            Program-program yang dirancang untuk pengembangan holistik siswa
                        </p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: '🧠', title: 'Pengembangan Akademik', desc: 'Memperdalam pengetahuan dan keterampilan di berbagai bidang' },
                            { icon: '🌟', title: 'Penemuan Bakat', desc: 'Mengidentifikasi dan mengembangkan potensi unik setiap siswa' },
                            { icon: '🤝', title: 'Keterampilan Sosial', desc: 'Belajar bekerja sama, komunikasi, dan kepemimpinan' },
                            { icon: '💪', title: 'Karakter & Kepribadian', desc: 'Membangun disiplin, tanggung jawab, dan integritas' },
                            { icon: '🎯', title: 'Persiapan Karir', desc: 'Mengeksplorasi berbagai jalur dan pilihan karir' },
                            { icon: '😊', title: 'Kesejahteraan Mental', desc: 'Meningkatkan kepercayaan diri dan kesehatan mental' }
                        ].map((benefit, idx) => (
                            <AnimatedSection key={idx} delay={idx * 0.1}>
                                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl bg-[#F8FAFC]">
                                    <CardContent className="p-8 text-center">
                                        <div className="text-4xl mb-4">{benefit.icon}</div>
                                        <h3 className="font-bold text-[#1B4F72] text-lg mb-2">{benefit.title}</h3>
                                        <p className="text-[#475569] text-sm">{benefit.desc}</p>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
