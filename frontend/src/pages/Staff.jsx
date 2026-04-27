import { useEffect, useState } from 'react';
import { staffAPI } from '../lib/api';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/custom/AnimatedSection';
import { Card, CardContent } from '../components/ui/card';
import { User, Users, Award, Flower2 } from 'lucide-react';
import { FloatingOrchidPetals } from '../components/custom/OrchidAnimation';
import { motion } from 'framer-motion';

const dummyStaff = [
    {
        id: 1,
        nama: 'Ibu Sri Hartini, S.Pd',
        jabatan: 'Kepala Sekolah',
        deskripsi: 'Memiliki pengalaman 25 tahun di bidang pendidikan dan kepemimpinan sekolah.',
        image_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
        bidang: 'Kepemimpinan'
    },
    {
        id: 2,
        nama: 'Bapak Ahmad Mulyana, S.Pd',
        jabatan: 'Guru Kelas IV (Wali Kelas)',
        deskripsi: 'Pengajar berpengalaman dengan metode pembelajaran inovatif dan interaktif.',
        image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        bidang: 'Pendidikan'
    },
    {
        id: 3,
        nama: 'Ibu Dina Kusumawati, S.Pd',
        jabatan: 'Guru Bahasa Indonesia',
        deskripsi: 'Spesialis bahasa dengan pendekatan sastra yang kreatif dan menarik.',
        image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
        bidang: 'Bahasa'
    },
    {
        id: 4,
        nama: 'Bapak Rinto Sulaiman, S.Pd',
        jabatan: 'Guru Matematika',
        deskripsi: 'Ahli matematika yang mampu membuat konsep kompleks menjadi mudah dipahami.',
        image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        bidang: 'Sains'
    },
    {
        id: 5,
        nama: 'Ibu Sita Priyanti, S.Pd',
        jabatan: 'Guru Pendidikan Olahraga',
        deskripsi: 'Pelatih olahraga bersertifikat internasional dengan passion tinggi.',
        image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        bidang: 'Olahraga'
    },
    {
        id: 6,
        nama: 'Bapak Wahyu Pratama, S.Kom',
        jabatan: 'Guru Teknologi Informasi',
        deskripsi: 'Expert dalam mengajar programming dan literasi digital untuk generasi muda.',
        image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        bidang: 'Teknologi'
    },
    {
        id: 7,
        nama: 'Ibu Rini Widiastuti, S.Pd',
        jabatan: 'Guru Seni dan Budaya',
        deskripsi: 'Pendidik seni yang mencintai warisan budaya lokal dan ekspresi kreatif.',
        image_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
        bidang: 'Seni'
    },
    {
        id: 8,
        nama: 'Bapak Subagyo, S.Pd',
        jabatan: 'Guru Pendidikan Jasmani',
        deskripsi: 'Pelatih yang fokus pada pengembangan karakter melalui olahraga.',
        image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
        bidang: 'Olahraga'
    }
];

export default function Staff() {
    const [staff, setStaff] = useState([]);

    useEffect(() => {
        staffAPI.list()
            .then(r => setStaff(r.data.length > 0 ? r.data : dummyStaff))
            .catch(() => setStaff(dummyStaff));
    }, []);

    const categories = ['Semua', 'Kepemimpinan', 'Pendidikan', 'Bahasa', 'Sains', 'Olahraga', 'Seni', 'Teknologi'];

    return (
        <div>
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-br from-[#F8FAFC] via-white to-[#E8F5E9] overflow-hidden">
                <FloatingOrchidPetals />
                <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                    <AnimatedSection className="text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1B4F72]/5 text-[#1B4F72] text-xs font-semibold mb-6">
                            <Users className="w-3 h-3" /> Tim Profesional
                        </span>
                        <h1 className="font-['Nunito'] text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B4F72] mb-6">
                            Guru & <span className="text-[#27AE60]">Staf</span>
                        </h1>
                        <p className="text-[#475569] max-w-2xl mx-auto text-base md:text-lg">
                            Tim profesional yang berdedikasi tinggi dalam membentuk masa depan generasi penerus bangsa melalui pendidikan berkualitas.
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            { icon: '👨‍🏫', label: 'Guru Profesional', value: dummyStaff.length },
                            { icon: '🎓', label: 'Rata-rata Pengalaman', value: '15+ Tahun' },
                            { icon: '🏅', label: 'Sertifikasi', value: '100%' },
                            { icon: '💪', label: 'Dedikasi', value: 'Maksimal' }
                        ].map((stat, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="text-center p-4 rounded-2xl bg-[#F8FAFC]"
                            >
                                <div className="text-3xl mb-2">{stat.icon}</div>
                                <p className="text-[#475569] text-xs font-semibold mb-1">{stat.label}</p>
                                <p className="text-[#1B4F72] font-bold text-lg">{stat.value}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Staff Grid */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#F8FAFC]">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-16">
                        <h2 className="font-['Nunito'] text-2xl md:text-4xl font-bold text-[#1B4F72] mb-4">
                            Tim Pendidik Kami
                        </h2>
                        <p className="text-[#475569] max-w-2xl mx-auto">
                            Profesional berpengalaman yang siap membimbing dan mendampingi perjalanan belajar siswa
                        </p>
                    </AnimatedSection>

                    <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {staff.map((s) => (
                            <StaggerItem key={s.id}>
                                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl overflow-hidden card-hover text-center bg-white h-full flex flex-col">
                                    <div className="pt-8 pb-4 flex justify-center">
                                        <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-200 border-4 border-[#F8FAFC] shadow-lg">
                                            {s.image_url ? (
                                                <img src={s.image_url} alt={s.nama} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="flex items-center justify-center w-full h-full text-slate-400 bg-slate-100">
                                                    <User className="w-12 h-12" />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <CardContent className="px-6 pb-8 flex-1 flex flex-col justify-between">
                                        <div>
                                            {s.bidang && (
                                                <span className="inline-block px-2 py-1 bg-[#27AE60]/10 text-[#27AE60] text-xs font-semibold rounded-full mb-2">
                                                    {s.bidang}
                                                </span>
                                            )}
                                            <h3 className="font-bold text-[#1B4F72] mb-1 text-sm">{s.nama}</h3>
                                            <p className="text-[#27AE60] text-xs font-semibold mb-3">{s.jabatan}</p>
                                            <p className="text-[#475569] text-xs leading-relaxed">{s.deskripsi}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </div>
            </section>

            {/* Qualities Section */}
            <section className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
                <div className="max-w-7xl mx-auto">
                    <AnimatedSection className="text-center mb-16">
                        <h2 className="font-['Nunito'] text-2xl md:text-4xl font-bold text-[#1B4F72] mb-4">
                            Kualitas Guru Kami
                        </h2>
                        <p className="text-[#475569] max-w-2xl mx-auto">
                            Standar profesional yang kami junjung tinggi
                        </p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: '🎓', title: 'Terbukti Bersertifikat', desc: 'Semua guru memiliki sertifikat pendidik resmi' },
                            { icon: '📚', title: 'Pembelajaran Berkelanjutan', desc: 'Mengikuti pelatihan dan workshop setiap tahun' },
                            { icon: '💡', title: 'Inovatif & Kreatif', desc: 'Mengembangkan metode pembelajaran yang modern' },
                            { icon: '❤️', title: 'Peduli Siswa', desc: 'Memperhatikan pengembangan holistik setiap anak' },
                            { icon: '🤝', title: 'Kolaboratif', desc: 'Bekerja sama dengan sesama guru dan orang tua' },
                            { icon: '🌟', title: 'Motivator Inspiratif', desc: 'Menginspirasi siswa untuk mencapai impian terbaik' }
                        ].map((quality, idx) => (
                            <AnimatedSection key={idx} delay={idx * 0.1}>
                                <Card className="border-0 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-3xl bg-[#F8FAFC]">
                                    <CardContent className="p-8">
                                        <div className="text-4xl mb-4">{quality.icon}</div>
                                        <h3 className="font-bold text-[#1B4F72] text-lg mb-2">{quality.title}</h3>
                                        <p className="text-[#475569] text-sm">{quality.desc}</p>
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
