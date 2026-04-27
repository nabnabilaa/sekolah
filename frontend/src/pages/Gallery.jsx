import { useEffect, useState } from 'react';
import { galleryAPI } from '../lib/api';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/custom/AnimatedSection';
import { Card, CardContent } from '../components/ui/card';
import { Camera, Flower2 } from 'lucide-react';
import { FloatingOrchidPetals } from '../components/custom/OrchidAnimation';
import { motion } from 'framer-motion';

const dummyGallery = [
    {
        id: 1,
        judul: 'Upacara Bendera Pagi',
        image_url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
        kategori: 'Kegiatan Rutin'
    },
    {
        id: 2,
        judul: 'Pembelajaran di Kelas',
        image_url: 'https://images.unsplash.com/photo-1427504494785-cdba58338d6e?w=500&h=400&fit=crop',
        kategori: 'Akademik'
    },
    {
        id: 3,
        judul: 'Ekstrakurikuler Bulu Tangkis',
        image_url: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&h=400&fit=crop',
        kategori: 'Olahraga'
    },
    {
        id: 4,
        judul: 'Perayaan Hari Kemerdekaan',
        image_url: 'https://images.unsplash.com/photo-1516627145497-ae6968895b2e?w=500&h=400&fit=crop',
        kategori: 'Perayaan'
    },
    {
        id: 5,
        judul: 'Kegiatan Seni dan Budaya',
        image_url: 'https://images.unsplash.com/photo-1577720643272-265bc3f97a21?w=500&h=400&fit=crop',
        kategori: 'Seni'
    },
    {
        id: 6,
        judul: 'Program Penghijauan',
        image_url: 'https://images.unsplash.com/photo-1560028565-d3c6d3c9b5c8?w=500&h=400&fit=crop',
        kategori: 'Lingkungan'
    },
    {
        id: 7,
        judul: 'Kunjungan Edukatif ke Museum',
        image_url: 'https://images.unsplash.com/photo-1564307592515-20ee7e001e3c?w=500&h=400&fit=crop',
        kategori: 'Studi Lapangan'
    },
    {
        id: 8,
        judul: 'Festival Pelajar Berprestasi',
        image_url: 'https://images.unsplash.com/photo-1540575467063-178f50902556?w=500&h=400&fit=crop',
        kategori: 'Penghargaan'
    },
    {
        id: 9,
        judul: 'Program Literasi Digital',
        image_url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=400&fit=crop',
        kategori: 'Teknologi'
    }
];

export default function Gallery() {
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('Semua');

    useEffect(() => {
        galleryAPI.list()
            .then(r => setItems(r.data.length > 0 ? r.data : dummyGallery))
            .catch(() => setItems(dummyGallery));
    }, []);

    const categories = ['Semua', ...new Set(dummyGallery.map(item => item.kategori))];
    const filtered = filter === 'Semua' ? items : items.filter(item => item.kategori === filter);

    return (
        <div>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F5E9] overflow-hidden">
                <FloatingOrchidPetals />
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <AnimatedSection className="text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4F72]/5 text-[#1B4F72] text-xs font-semibold mb-6">
                            <Camera className="w-3 h-3" /> Momen Berharga
                        </span>
                        <h1 className="font-['Nunito'] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B4F72] mb-6">
                            Galeri <span className="text-[#27AE60]">Sekolah</span>
                        </h1>
                        <p className="text-[#475569] max-w-2xl mx-auto text-base md:text-lg">
                            Kenang-kenangan indah dari setiap momen berharga di SDN Sumber Kejayan 03. Dari pembelajaran, kegiatan, hingga prestasi siswa-siswi kami.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Filter */}
            <section className="py-12 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-3">
                        {categories.map((cat) => (
                            <motion.button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                whileHover={{ scale: 1.05 }}
                                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                                    filter === cat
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

            {/* Gallery Grid */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto">
                    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((img) => (
                            <StaggerItem key={img.id}>
                                <Card className="overflow-hidden border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl group cursor-pointer bg-white h-full">
                                    <div className="h-64 relative overflow-hidden bg-slate-100">
                                        {img.image_url ? (
                                            <img src={img.image_url} alt={img.judul} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                        ) : (
                                            <div className="flex items-center justify-center w-full h-full text-slate-300">
                                                <Camera className="w-12 h-12" />
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-end justify-end p-4">
                                            <h3 className="text-white font-bold text-sm text-right">{img.judul}</h3>
                                            {img.kategori && (
                                                <span className="text-white/80 text-xs mt-2">{img.kategori}</span>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>

                    {filtered.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-[#475569] text-lg">Tidak ada galeri untuk kategori ini</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Info Section */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: '📸',
                                title: 'Momen Belajar',
                                desc: 'Dokumentasi aktivitas pembelajaran yang interaktif dan menyenangkan'
                            },
                            {
                                icon: '🏆',
                                title: 'Prestasi Siswa',
                                desc: 'Koleksi penghargaan dan pencapaian para siswa-siswi berprestasi'
                            },
                            {
                                icon: '🎉',
                                title: 'Kegiatan Spesial',
                                desc: 'Perayaan, festival, dan acara-acara istimewa di sekolah'
                            }
                        ].map((item, idx) => (
                            <AnimatedSection key={idx} delay={idx * 0.2}>
                                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl bg-[#F8FAFC]">
                                    <CardContent className="p-8 text-center">
                                        <div className="text-4xl mb-4">{item.icon}</div>
                                        <h3 className="font-bold text-[#1B4F72] text-lg mb-2">{item.title}</h3>
                                        <p className="text-[#475569] text-sm">{item.desc}</p>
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
