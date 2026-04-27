import { useEffect, useState } from 'react';
import { facilitiesAPI } from '../lib/api';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/custom/AnimatedSection';
import { Card, CardContent } from '../components/ui/card';
import { Building2, Flower2, CheckCircle } from 'lucide-react';
import { FloatingOrchidPetals } from '../components/custom/OrchidAnimation';
import { motion } from 'framer-motion';

const dummyFacilities = [
    {
        id: 1,
        nama: 'Ruang Kelas Modern',
        deskripsi: 'Ruang kelas ber-AC dengan papan tulis digital, meja dan kursi ergonomis untuk kenyamanan belajar.',
        image_url: 'https://images.unsplash.com/photo-1579783902614-e3fb1be7fc81?w=400&h=300&fit=crop',
        kategori: 'Pembelajaran'
    },
    {
        id: 2,
        nama: 'Perpustakaan Digital',
        deskripsi: 'Perpustakaan dengan koleksi 5000+ buku dan akses digital ke ribuan jurnal pendidikan.',
        image_url: 'https://images.unsplash.com/photo-150784272343-583f20270319?w=400&h=300&fit=crop',
        kategori: 'Pembelajaran'
    },
    {
        id: 3,
        nama: 'Laboratorium Sains',
        deskripsi: 'Lab lengkap dengan peralatan modern untuk praktik fisika, kimia, dan biologi.',
        image_url: 'https://images.unsplash.com/photo-1530046339160-ce3e7fd45610?w=400&h=300&fit=crop',
        kategori: 'Pembelajaran'
    },
    {
        id: 4,
        nama: 'Ruang Kesenian',
        deskripsi: 'Studio seni dengan berbagai alat untuk melukis, patung, dan kegiatan seni kreatif lainnya.',
        image_url: 'https://images.unsplash.com/photo-1577720643272-265bc3f97a21?w=400&h=300&fit=crop',
        kategori: 'Pengembangan Bakat'
    },
    {
        id: 5,
        nama: 'Lapangan Olahraga',
        deskripsi: 'Lapangan multifungsi untuk sepak bola, voli, bulu tangkis, dan berbagai cabang olahraga lainnya.',
        image_url: 'https://images.unsplash.com/photo-1517836357463-d25ddfcb53ef?w=400&h=300&fit=crop',
        kategori: 'Olahraga'
    },
    {
        id: 6,
        nama: 'Ruang Komputer',
        deskripsi: 'Laboratorium komputer dengan 30+ unit workstation dan internet berkecepatan tinggi.',
        image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop',
        kategori: 'Teknologi'
    }
];

export default function Facilities() {
    const [facilities, setFacilities] = useState([]);

    useEffect(() => {
        facilitiesAPI.list()
            .then(r => setFacilities(r.data.length > 0 ? r.data : dummyFacilities))
            .catch(() => setFacilities(dummyFacilities));
    }, []);

    const benefits = [
        { icon: '🏫', text: 'Infrastruktur Modern' },
        { icon: '💻', text: 'Teknologi Terkini' },
        { icon: '🌱', text: 'Lingkungan Ramah' },
        { icon: '⚽', text: 'Fasilitas Olahraga' }
    ];

    return (
        <div>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F5E9] overflow-hidden">
                <FloatingOrchidPetals />
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <AnimatedSection className="text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4F72]/5 text-[#1B4F72] text-xs font-semibold mb-6">
                            <Building2 className="w-3 h-3" /> Sarana & Prasarana
                        </span>
                        <h1 className="font-['Nunito'] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B4F72] mb-6">
                            Fasilitas <span className="text-[#27AE60]">Lengkap</span>
                        </h1>
                        <p className="text-[#475569] max-w-2xl mx-auto text-base md:text-lg">
                            Kami menyediakan fasilitas modern dan lengkap untuk mendukung proses pembelajaran yang optimal dan mengembangkan potensi setiap siswa.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {benefits.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-center"
                            >
                                <div className="text-4xl mb-3">{benefit.icon}</div>
                                <p className="text-[#475569] font-semibold text-sm">{benefit.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Facilities Grid */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-16">
                        <h2 className="font-['Nunito'] text-2xl md:text-4xl font-bold text-[#1B4F72] mb-4">
                            Semua Fasilitas Kami
                        </h2>
                        <p className="text-[#475569] max-w-2xl mx-auto">
                            Berbagai sarana lengkap untuk menunjang proses pembelajaran yang berkualitas
                        </p>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {facilities.map((f) => (
                            <StaggerItem key={f.id}>
                                <Card className="overflow-hidden card-hover rounded-3xl border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] bg-white h-full">
                                    <div className="h-48 overflow-hidden bg-slate-100 relative">
                                        {f.image_url ? (
                                            <img src={f.image_url} alt={f.nama} className="w-full h-full object-cover transition-transform hover:scale-105" />
                                        ) : (
                                            <div className="flex items-center justify-center w-full h-full text-slate-300 bg-slate-200">
                                                <Building2 className="w-12 h-12" />
                                            </div>
                                        )}
                                    </div>
                                    <CardContent className="p-6">
                                        {f.kategori && (
                                            <span className="inline-block px-3 py-1 bg-[#27AE60]/10 text-[#27AE60] text-xs font-semibold rounded-full mb-3">
                                                {f.kategori}
                                            </span>
                                        )}
                                        <h3 className="font-bold text-lg text-[#1B4F72] mb-2">{f.nama}</h3>
                                        <p className="text-[#475569] text-sm">{f.deskripsi}</p>
                                    </CardContent>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <AnimatedSection>
                            <h2 className="font-['Nunito'] text-3xl md:text-4xl font-bold text-[#1B4F72] mb-6">
                                Komitmen pada Kualitas
                            </h2>
                            <div className="space-y-4">
                                {[
                                    'Pemeliharaan rutin untuk menjaga kebersihan dan keamanan fasilitas',
                                    'Upgrade teknologi dan peralatan sesuai standar pendidikan terkini',
                                    'Akses terbuka untuk semua siswa dalam menggunakan fasilitas sekolah',
                                    'Pelatihan staf untuk memaksimalkan penggunaan setiap fasilitas',
                                    'Keberlanjutan lingkungan melalui penggunaan energi terbarukan'
                                ].map((item, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-4"
                                    >
                                        <CheckCircle className="w-6 h-6 text-[#27AE60] flex-shrink-0 mt-0.5" />
                                        <p className="text-[#475569]">{item}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <div className="relative rounded-3xl overflow-hidden h-96">
                                <img
                                    src="https://images.unsplash.com/photo-1427504494785-cdba58338d6e?w=500&h=400&fit=crop"
                                    alt="Fasilitas Sekolah"
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1B4F72]/20 to-transparent" />
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
        </div>
    );
}
