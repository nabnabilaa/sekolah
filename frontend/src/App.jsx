import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/custom/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import VisionMission from './pages/VisionMission';
import Facilities from './pages/Facilities';
import Gallery from './pages/Gallery';
import Staff from './pages/Staff';
import Activities from './pages/Activities';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-white">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/tentang" element={<About />} />
                        <Route path="/visi-misi" element={<VisionMission />} />
                        <Route path="/fasilitas" element={<Facilities />} />
                        <Route path="/galeri" element={<Gallery />} />
                        <Route path="/guru" element={<Staff />} />
                        <Route path="/kegiatan" element={<Activities />} />
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
