import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../lib/auth';
import { Button } from '../ui/button';
import {
  LayoutDashboard, FileText, Image, Building2, Users, Calendar,
  LogOut, Menu, X, Flower2, ChevronRight
} from 'lucide-react';

const sidebarLinks = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/profil', label: 'Profil Sekolah', icon: FileText },
  { path: '/admin/fasilitas', label: 'Fasilitas', icon: Building2 },
  { path: '/admin/staf', label: 'Guru & Staf', icon: Users },
  { path: '/admin/galeri', label: 'Galeri', icon: Image },
  { path: '/admin/kegiatan', label: 'Kegiatan', icon: Calendar },
];

export const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex">
      {/* Sidebar */}
      <aside
        data-testid="admin-sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-slate-200 transform transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="p-5 border-b border-slate-100">
          <Link to="/" className="flex items-center gap-2" data-testid="admin-logo">
            <div className="w-9 h-9 rounded-full bg-[#1B4F72] flex items-center justify-center">
              <Flower2 className="w-4 h-4 text-[#F1C40F]" />
            </div>
            <div>
              <p className="font-bold text-sm text-[#1B4F72] font-['Nunito']">Admin Panel</p>
              <p className="text-[10px] text-slate-400">SDN Sumber Kejayan 03</p>
            </div>
          </Link>
        </div>
        <nav className="p-3 space-y-1 flex-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                data-testid={`admin-nav-${link.label.toLowerCase().replace(/s/g, '-')}`}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 ${active ? 'bg-[#1B4F72] text-white' : 'text-slate-600 hover:bg-slate-50'
                  }`}
              >
                <Icon className="w-4 h-4" />
                {link.label}
                {active && <ChevronRight className="w-3 h-3 ml-auto" />}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-slate-100">
          <Button
            variant="ghost"
            data-testid="admin-logout-btn"
            onClick={handleLogout}
            className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" /> Keluar
          </Button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/20 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              data-testid="admin-menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-50"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h1 className="text-lg font-bold text-[#1B4F72] font-['Nunito']">
              {sidebarLinks.find(l => l.path === location.pathname)?.label || 'Admin'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500">Halo, <strong className="text-[#1B4F72]">{admin?.username}</strong></span>
          </div>
        </header>
        <main className="p-6 md:p-8">{children}</main>
      </div>
    </div>
  );
};
