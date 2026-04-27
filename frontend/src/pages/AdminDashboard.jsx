import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI, statsAPI, profileAPI, facilitiesAPI, staffAPI, galleryAPI, activitiesAPI, uploadAPI } from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Building2, Users, Camera, Calendar, Save, Trash2, Plus, Edit2, X, Upload } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ facilities: 0, staff: 0, gallery: 0, activities: 0 });
    const [activeTab, setActiveTab] = useState('overview');
    const [profile, setProfile] = useState(null);
    const [facilities, setFacilities] = useState([]);
    const [staff, setStaff] = useState([]);
    const [gallery, setGallery] = useState([]);
    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(false);

    // Form states
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({});

    const navigate = useNavigate();

    useEffect(() => {
        authAPI.verify().catch(() => navigate('/admin/login'));
        fetchData();
    }, [navigate, activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [s, p] = await Promise.all([statsAPI.get(), profileAPI.get()]);
            setStats(s.data);
            setProfile(p.data);

            if (activeTab === 'fasilitas') facilitiesAPI.list().then(r => setFacilities(r.data));
            if (activeTab === 'staff') staffAPI.list().then(r => setStaff(r.data));
            if (activeTab === 'galeri') galleryAPI.list().then(r => setGallery(r.data));
            if (activeTab === 'kegiatan') activitiesAPI.list().then(r => setActivities(r.data));
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    const handleProfileSave = async (e) => {
        e.preventDefault();
        try {
            await profileAPI.update(profile);
            alert('Profil berhasil disimpan');
        } catch (err) {
            alert('Gagal menyimpan profil');
        }
    };

    const handleAction = async (e) => {
        e.preventDefault();
        try {
            if (activeTab === 'fasilitas') {
                if (editingItem) await facilitiesAPI.update(editingItem.id, formData);
                else await facilitiesAPI.create(formData);
            } else if (activeTab === 'staff') {
                if (editingItem) await staffAPI.update(editingItem.id, formData);
                else await staffAPI.create(formData);
            } else if (activeTab === 'kegiatan') {
                if (editingItem) await activitiesAPI.update(editingItem.id, formData);
                else await activitiesAPI.create(formData);
            } else if (activeTab === 'galeri') {
                await galleryAPI.create(formData);
            }
            setShowForm(false);
            setEditingItem(null);
            setFormData({});
            fetchData();
        } catch (err) {
            alert('Gagal memproses data');
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Yakin ingin menghapus data ini?')) return;
        try {
            if (activeTab === 'fasilitas') await facilitiesAPI.delete(id);
            if (activeTab === 'staff') await staffAPI.delete(id);
            if (activeTab === 'kegiatan') await activitiesAPI.delete(id);
            if (activeTab === 'galeri') await galleryAPI.delete(id);
            fetchData();
        } catch (err) {
            alert('Gagal menghapus data');
        }
    };

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const uploadData = new FormData();
        uploadData.append('file', file);
        try {
            const res = await uploadAPI.upload(uploadData);
            setFormData({ ...formData, image_url: res.data.url });
        } catch (err) {
            alert('Gagal upload gambar');
        }
    };

    const openCreate = () => {
        setEditingItem(null);
        setFormData({});
        setShowForm(true);
    };

    const openEdit = (item) => {
        setEditingItem(item);
        setFormData(item);
        setShowForm(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/admin/login');
    };

    return (
        <div className="flex min-h-screen bg-slate-50 pt-20">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-100 p-6 hidden md:block">
                <h2 className="text-xl font-bold text-[#1B4F72] mb-8">Admin Panel</h2>
                <nav className="space-y-2">
                    {[
                        { id: 'overview', label: 'Overview', icon: Building2 },
                        { id: 'profil', label: 'Profil Sekolah', icon: Save },
                        { id: 'fasilitas', label: 'Fasilitas', icon: Building2 },
                        { id: 'staff', label: 'Guru & Staf', icon: Users },
                        { id: 'galeri', label: 'Galeri Foto', icon: Camera },
                        { id: 'kegiatan', label: 'Kegiatan', icon: Calendar },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors flex items-center gap-3 ${activeTab === tab.id ? 'bg-[#1B4F72] text-white' : 'text-[#475569] hover:bg-slate-50'
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                    <button onClick={handleLogout} className="w-full text-left px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 mt-8 flex items-center gap-3">
                        <X className="w-4 h-4" />
                        Logout
                    </button>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-6 md:p-10">
                <h1 className="text-3xl font-bold text-[#1B4F72] mb-8 capitalize">{activeTab}</h1>

                {activeTab === 'overview' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Fasilitas", count: stats.facilities, icon: Building2, color: "#1B4F72" },
                            { title: "Guru & Staf", count: stats.staff, icon: Users, color: "#27AE60" },
                            { title: "Galeri Foto", count: stats.gallery, icon: Camera, color: "#F1C40F" },
                            { title: "Kegiatan", count: stats.activities, icon: Calendar, color: "#2E86C1" },
                        ].map((item, i) => (
                            <Card key={i} className="border-0 shadow-sm rounded-2xl bg-white">
                                <CardContent className="p-6 flex items-center justify-between">
                                    <div>
                                        <p className="text-[#475569] text-sm font-medium mb-1">{item.title}</p>
                                        <h3 className="text-3xl font-bold text-[#1E293B]">{item.count}</h3>
                                    </div>
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                                        <item.icon className="w-6 h-6" style={{ color: item.color }} />
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}

                {activeTab === 'profil' && profile && (
                    <Card className="border-0 shadow-sm rounded-2xl">
                        <CardHeader>
                            <CardTitle>Profil Sekolah</CardTitle>
                            <CardDescription>Ubah visi, misi, dan teks sejarah sekolah</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleProfileSave} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Visi Sekolah</label>
                                    <textarea
                                        className="w-full border rounded-lg p-3 min-h-[100px]"
                                        value={profile.visi}
                                        onChange={e => setProfile({ ...profile, visi: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Misi Sekolah</label>
                                    <textarea
                                        className="w-full border rounded-lg p-3 min-h-[150px]"
                                        value={profile.misi}
                                        onChange={e => setProfile({ ...profile, misi: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Sejarah Singkat</label>
                                    <textarea
                                        className="w-full border rounded-lg p-3 min-h-[150px]"
                                        value={profile.sejarah}
                                        onChange={e => setProfile({ ...profile, sejarah: e.target.value })}
                                    />
                                </div>
                                <Button type="submit" className="bg-[#1B4F72] text-white"><Save className="w-4 h-4 mr-2" /> Simpan Profil</Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {(activeTab === 'fasilitas' || activeTab === 'staff' || activeTab === 'galeri' || activeTab === 'kegiatan') && (
                    <Card className="border-0 shadow-sm rounded-2xl">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Manajemen {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</CardTitle>
                                <CardDescription>Kelola data {activeTab} sekolah</CardDescription>
                            </div>
                            {!showForm && <Button className="bg-[#27AE60] text-white" onClick={openCreate}><Plus className="w-4 h-4 mr-2" /> Tambah</Button>}
                        </CardHeader>
                        <CardContent>
                            {showForm ? (
                                <form onSubmit={handleAction} className="bg-slate-50 p-6 rounded-2xl mb-8 space-y-4">
                                    <h4 className="font-bold text-[#1B4F72] flex items-center gap-2">
                                        {editingItem ? 'Edit Data' : 'Tambah Data Baru'}
                                        <Button variant="ghost" size="sm" onClick={() => setShowForm(false)} className="ml-auto text-slate-400"><X className="w-4 h-4" /></Button>
                                    </h4>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium">Nama/Judul</label>
                                            <input
                                                className="w-full border rounded-lg p-2"
                                                value={activeTab === 'staff' ? formData.nama : formData.nama || formData.judul || ''}
                                                onChange={e => setFormData({ ...formData, [activeTab === 'staff' || activeTab === 'fasilitas' ? 'nama' : 'judul']: e.target.value })}
                                                required
                                            />
                                        </div>
                                        {activeTab === 'staff' && (
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium">Jabatan</label>
                                                <input className="w-full border rounded-lg p-2" value={formData.jabatan || ''} onChange={e => setFormData({ ...formData, jabatan: e.target.value })} required />
                                            </div>
                                        )}
                                        {activeTab !== 'galeri' && (
                                            <div className="space-y-2 md:col-span-2">
                                                <label className="text-sm font-medium">Deskripsi / Konten</label>
                                                <textarea
                                                    className="w-full border rounded-lg p-2 min-h-[100px]"
                                                    value={formData.deskripsi || formData.konten || ''}
                                                    onChange={e => setFormData({ ...formData, [activeTab === 'kegiatan' ? 'konten' : 'deskripsi']: e.target.value })}
                                                    required
                                                />
                                            </div>
                                        )}
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-medium">Gambar (URL atau Upload)</label>
                                            <div className="flex gap-2">
                                                <input className="flex-1 border rounded-lg p-2" value={formData.image_url || ''} onChange={e => setFormData({ ...formData, image_url: e.target.value })} placeholder="https://..." />
                                                <div className="relative">
                                                    <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileUpload} />
                                                    <Button type="button" variant="outline"><Upload className="w-4 h-4 mr-2" /> Upload</Button>
                                                </div>
                                            </div>
                                            {formData.image_url && <img src={formData.image_url} alt="Preview" className="w-32 h-20 object-cover mt-2 rounded-lg border" />}
                                        </div>
                                    </div>

                                    <div className="flex gap-2 pt-2">
                                        <Button type="submit" className="bg-[#1B4F72] text-white">Simpan</Button>
                                        <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Batal</Button>
                                    </div>
                                </form>
                            ) : (
                                <div className="divide-y">
                                    {(activeTab === 'fasilitas' ? facilities : activeTab === 'staff' ? staff : activeTab === 'galeri' ? gallery : activities).map(item => (
                                        <div key={item.id} className="py-4 flex justify-between items-center group">
                                            <div className="flex items-center gap-4">
                                                {item.image_url && <img src={item.image_url} alt="" className="w-12 h-12 rounded-lg object-cover" />}
                                                <div>
                                                    <h4 className="font-bold text-[#1E293B]">{item.nama || item.judul}</h4>
                                                    <p className="text-sm text-[#475569]">{item.jabatan || (item.deskripsi || item.konten || '').substring(0, 100)}...</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {activeTab !== 'galeri' && (
                                                    <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50" onClick={() => openEdit(item)}>
                                                        <Edit2 className="w-4 h-4" />
                                                    </Button>
                                                )}
                                                <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50" onClick={() => handleDelete(item.id)}>
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                    {(
                                        activeTab === 'fasilitas' ? facilities :
                                            activeTab === 'staff' ? staff :
                                                activeTab === 'galeri' ? gallery :
                                                    activities
                                    ).length === 0 && <p className="text-[#475569] text-center py-8">Belum ada data {activeTab}</p>}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}
            </main>
        </div>
    );
}
