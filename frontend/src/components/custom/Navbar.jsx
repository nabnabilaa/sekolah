import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, BookOpen, Flower2 } from 'lucide-react';
import { Button } from '../ui/button';

const navLinks = [
    { path: '/', label: 'Beranda' },
    { path: '/tentang', label: 'Tentang' },
    { path: '/visi-misi', label: 'Visi Misi' },
    { path: '/fasilitas', label: 'Fasilitas' },
    { path: '/galeri', label: 'Galeri' },
    { path: '/guru', label: 'Guru & Staf' },
    { path: '/kegiatan', label: 'Kegiatan' },
];

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => setMobileOpen(false), [location]);

    return (
        <nav
            data-testid="main-navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav shadow-md' : 'bg-transparent'
                }`
            }
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
                <div className="flex items-center justify-between h-16 md:h-20">
                    <Link to="/" className="flex items-center gap-2 group" data-testid="nav-logo">
                        <div className="w-10 h-10 rounded-full bg-[#1B4F72] flex items-center justify-center">
                            <Flower2 className="w-5 h-5 text-[#F1C40F]" />
                        </div >
                        <div className="hidden sm:block">
                            <span className="font-bold text-[#1B4F72] text-sm leading-tight block font-['Nunito']">SDN Sumber Kejayan 03</span>
                            <span className="text-[10px] text-[#475569] leading-tight block">UPTD Satuan Pendidikan</span>
                        </div >
                    </Link >

                    <div className="hidden lg:flex items-center gap-1">
                        {
                            navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    data-testid={`nav-${link.label.toLowerCase().replace(/s/g, '-')}`}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${location.pathname === link.path
                                        ? 'bg-[#1B4F72] text-white'
                                        : 'text-[#475569] hover:text-[#1B4F72] hover:bg-[#1B4F72]/5'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))
                        }
                    </div >

                    <div className="flex items-center gap-3">
                        <Link to="/admin/login" data-testid="nav-admin-btn">
                            <Button variant="outline" size="sm" className="hidden md:flex rounded-full border-[#1B4F72]/20 text-[#1B4F72] hover:bg-[#1B4F72] hover:text-white">
                                <BookOpen className="w-4 h-4 mr-1" /> Admin
                            </Button >
                        </Link >
                        <button
                            data-testid="mobile-menu-toggle"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="lg:hidden p-2 rounded-lg text-[#1B4F72]"
                        >
                            {
                                mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div >
                </div >
            </div >

            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white/95 backdrop-blur-md border-t border-slate-100"
                    >
                        <div className="px-6 py-4 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    data-testid={`mobile-nav-${link.label.toLowerCase().replace(/s/g, '-')}`}
                                    className={`block px-4 py-3 rounded-xl text-sm font-medium ${location.pathname === link.path
                                        ? 'bg-[#1B4F72] text-white'
                                        : 'text-[#475569] hover:bg-slate-50'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <Link to="/admin/login" className="block px-4 py-3 text-sm font-medium text-[#1B4F72]">
                                Admin Panel
                            </Link>
                        </div >
                    </motion.div >
                )}
            </AnimatePresence >
        </nav >
    );
};

