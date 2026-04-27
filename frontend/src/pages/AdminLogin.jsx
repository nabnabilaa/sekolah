import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Lock } from 'lucide-react';

export default function AdminLogin() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await authAPI.login({ username, password });
            localStorage.setItem('admin_token', res.data.token);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'Login gagal.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 pt-24">
            <Card className="w-full max-w-sm rounded-3xl shadow-sm border-0">
                <CardHeader className="text-center pb-2">
                    <div className="w-12 h-12 bg-[#1B4F72]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Lock className="w-6 h-6 text-[#1B4F72]" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-[#1B4F72]">Admin Login</CardTitle>
                    <CardDescription>Masuk untuk mengelola konten website</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleLogin} className="space-y-4">
                        {error && <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm text-center">{error}</div>}
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-[#475569]">Username</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B4F72] transition-all"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-[#475569]">Password</label>
                            <input
                                type="password"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#1B4F72] transition-all"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full rounded-lg bg-[#1B4F72] hover:bg-[#2E86C1] text-white py-2 font-semibold">
                            Masuk
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
