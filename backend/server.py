from fastapi import FastAPI, APIRouter, Depends, HTTPException, UploadFile, File
from fastapi.staticfiles import StaticFiles
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
import os
import logging
from pathlib import Path
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import bcrypt
import jwt
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

DATABASE_URL = os.environ['DATABASE_URL']
JWT_SECRET = os.environ['JWT_SECRET']
UPLOAD_DIR = ROOT_DIR / 'uploads'
UPLOAD_DIR.mkdir(exist_ok=True)

# Database setup
engine = create_engine(DATABASE_URL, echo=False)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

app = FastAPI()
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# --- SQLAlchemy Models ---
class AdminUser(Base):
    __tablename__ = "admin_users"
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, index=True)
    password = Column(String(255))
    created_at = Column(DateTime, default=datetime.now(timezone.utc))

class SchoolProfileDB(Base):
    __tablename__ = "school_profile"
    id = Column(Integer, primary_key=True, index=True)
    visi = Column(Text, default="")
    misi = Column(Text, default="")
    sejarah = Column(Text, default="")
    sambutan_kepsek = Column(Text, default="")
    nama_kepsek = Column(String(255), default="")
    foto_kepsek = Column(String(500), default="")

class Facility(Base):
    __tablename__ = "facilities"
    id = Column(Integer, primary_key=True, index=True)
    uuid = Column(String(36), unique=True)
    nama = Column(String(255))
    deskripsi = Column(Text)
    image_url = Column(String(500), default="")
    created_at = Column(DateTime, default=datetime.now(timezone.utc))

class Staff(Base):
    __tablename__ = "staff"
    id = Column(Integer, primary_key=True, index=True)
    uuid = Column(String(36), unique=True)
    nama = Column(String(255))
    jabatan = Column(String(255))
    image_url = Column(String(500), default="")
    deskripsi = Column(Text, default="")
    created_at = Column(DateTime, default=datetime.now(timezone.utc))

class Gallery(Base):
    __tablename__ = "gallery"
    id = Column(Integer, primary_key=True, index=True)
    uuid = Column(String(36), unique=True)
    judul = Column(String(255))
    image_url = Column(String(500))
    kategori = Column(String(100), default="umum")
    created_at = Column(DateTime, default=datetime.now(timezone.utc))

class Activity(Base):
    __tablename__ = "activities"
    id = Column(Integer, primary_key=True, index=True)
    uuid = Column(String(36), unique=True)
    judul = Column(String(255))
    konten = Column(Text)
    tanggal = Column(String(50), default="")
    image_url = Column(String(500), default="")
    created_at = Column(DateTime, default=datetime.now(timezone.utc))

# Create tables
Base.metadata.create_all(bind=engine)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- Pydantic Models ---
class LoginRequest(BaseModel):
    username: str
    password: str

class SchoolProfile(BaseModel):
    visi: str = ""
    misi: str = ""
    sejarah: str = ""
    sambutan_kepsek: str = ""
    nama_kepsek: str = ""
    foto_kepsek: str = ""

class FacilityCreate(BaseModel):
    nama: str
    deskripsi: str
    image_url: str = ""

class StaffCreate(BaseModel):
    nama: str
    jabatan: str
    image_url: str = ""
    deskripsi: str = ""

class GalleryCreate(BaseModel):
    judul: str
    image_url: str
    kategori: str = "umum"

class ActivityCreate(BaseModel):
    judul: str
    konten: str
    tanggal: str = ""
    image_url: str = ""

# --- Auth Helpers ---
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode(), hashed.encode())

def create_token(data: dict) -> str:
    return jwt.encode(data, JWT_SECRET, algorithm="HS256")

def decode_token(token: str) -> dict:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Token tidak valid")

def get_current_admin(db: Session = Depends(get_db), credentials: HTTPAuthorizationCredentials = Depends(security)):
    if not credentials:
        raise HTTPException(status_code=401, detail="Token diperlukan")
    payload = decode_token(credentials.credentials)
    user = db.query(AdminUser).filter(AdminUser.username == payload.get("username")).first()
    if not user:
        raise HTTPException(status_code=401, detail="Admin tidak ditemukan")
    return user

# --- Auth Routes ---
@api_router.post("/auth/login")
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(AdminUser).filter(AdminUser.username == req.username).first()
    if not user or not verify_password(req.password, user.password):
        raise HTTPException(status_code=401, detail="Username atau password salah")
    token = create_token({"username": user.username})
    return {"token": token, "username": user.username}

@api_router.get("/auth/verify")
def verify_auth(admin: AdminUser = Depends(get_current_admin)):
    return {"valid": True, "username": admin.username}

@api_router.post("/auth/seed")
def seed_admin(db: Session = Depends(get_db)):
    existing = db.query(AdminUser).filter(AdminUser.username == "admin").first()
    if existing:
        return {"message": "Admin sudah ada"}
    new_admin = AdminUser(username="admin", password=hash_password("admin123"))
    db.add(new_admin)
    db.commit()
    return {"message": "Admin berhasil dibuat", "username": "admin", "password": "admin123"}

# --- Upload Route ---
@api_router.post("/upload")
def upload_image(file: UploadFile = File(...), admin: AdminUser = Depends(get_current_admin)):
    try:
        ext = file.filename.rsplit(".", 1)[-1] if "." in file.filename else "jpg"
        filename = f"{uuid.uuid4()}.{ext}"
        filepath = UPLOAD_DIR / filename
        
        with open(filepath, "wb") as buffer:
            for chunk in iter(lambda: file.file.read(1024 * 1024), b""):
                buffer.write(chunk)
                
        return {"url": f"http://127.0.0.1:8000/api/uploads/{filename}", "filename": filename}
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Upload gagal: {str(e)}")

# --- School Profile Routes ---
@api_router.get("/profile")
def get_profile(db: Session = Depends(get_db)):
    profile = db.query(SchoolProfileDB).first()
    if not profile:
        default_profile = SchoolProfileDB(
            visi="Menjadi institusi pendidikan dasar yang laksana anggrek mekar: mengedepankan ketekunan untuk meraih kemuliaan, memupuk cinta ilmu yang tulus, serta membentuk karakter siswa yang berakar pada keseimbangan alam, intelektualitas, dan kebijaksanaan budi pekerti.",
            misi="1. Mengembangkan tiga pilar pendidikan yang kokoh: sinergi antara teladan guru, semangat siswa, dan asrinya lingkungan belajar.n2. Membuka gerbang pengetahuan selebar-lebarnya laksana buku terbuka, mendorong pikiran kritis dan kerendahan hati dalam belajar.n3. Memberikan gizi pencerahan dan merajut pelindung karakter (Sesuai perlambang Padi dan Kapas) agar siswa tumbuh luhur, berintegritas, dan bermoral tinggi.n4. Menyelenggarakan pembelajaran yang mendalam dan reflektif, memandu siswa dari ketidaktahuan menuju cahaya pemahaman sejati.n5. Menciptakan suasana belajar yang riang dan membumi laksana bentangan sawah, menanamkan kesederhanaan, ketekunan, dan kecintaan tulus pada lingkungan sekitar.",
            sejarah="SDN Sumber Kejayan 03 didirikan sebagai kawah candradimuka pendidikan dasar yang dinaungi semangat luhur mencerdaskan generasi bangsa. Dikelilingi hamparan sawah yang riang dan asri, sekolah ini tumbuh laksana tanaman yang menghargai akar dan menjangkau langit. Filosofi pendidikan kami tidak sekadar mentransfer ilmu, melainkan merajut karakter mulia layaknya nilai luhur padi dan kapas dalam Pancasila.",
            sambutan_kepsek="Selamat datang di website resmi SDN Sumber Kejayan 03. Kami berkomitmen memberikan pendidikan terbaik yang mendalam, laksana warna biru malam, untuk putra-putri bangsa agar tumbuh dengan pemahaman yang tak tergoyahkan.",
            nama_kepsek="Kepala Sekolah SDN Sumber Kejayan 03",
            foto_kepsek=""
        )
        db.add(default_profile)
        db.commit()
        db.refresh(default_profile)
        profile = default_profile
    
    return {
        "visi": profile.visi,
        "misi": profile.misi,
        "sejarah": profile.sejarah,
        "sambutan_kepsek": profile.sambutan_kepsek,
        "nama_kepsek": profile.nama_kepsek,
        "foto_kepsek": profile.foto_kepsek
    }

@api_router.put("/profile")
def update_profile(data: SchoolProfile, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    profile = db.query(SchoolProfileDB).first()
    if not profile:
        profile = SchoolProfileDB()
        db.add(profile)
    
    profile.visi = data.visi
    profile.misi = data.misi
    profile.sejarah = data.sejarah
    profile.sambutan_kepsek = data.sambutan_kepsek
    profile.nama_kepsek = data.nama_kepsek
    profile.foto_kepsek = data.foto_kepsek
    
    db.commit()
    return {"message": "Profil berhasil diperbarui", **data.model_dump()}

# --- Facilities Routes ---
@api_router.get("/facilities")
def get_facilities(db: Session = Depends(get_db)):
    items = db.query(Facility).all()
    return [{"id": item.uuid, "nama": item.nama, "deskripsi": item.deskripsi, "image_url": item.image_url} for item in items]

@api_router.post("/facilities")
def create_facility(data: FacilityCreate, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    new_item = Facility(uuid=str(uuid.uuid4()), **data.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return {"id": new_item.uuid, "nama": new_item.nama, "deskripsi": new_item.deskripsi, "image_url": new_item.image_url}

@api_router.put("/facilities/{facility_id}")
def update_facility(facility_id: str, data: FacilityCreate, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    item = db.query(Facility).filter(Facility.uuid == facility_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Fasilitas tidak ditemukan")
    item.nama = data.nama
    item.deskripsi = data.deskripsi
    item.image_url = data.image_url
    db.commit()
    return {"message": "Fasilitas diperbarui", "id": facility_id}

@api_router.delete("/facilities/{facility_id}")
def delete_facility(facility_id: str, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    item = db.query(Facility).filter(Facility.uuid == facility_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Fasilitas tidak ditemukan")
    db.delete(item)
    db.commit()
    return {"message": "Fasilitas dihapus"}

# --- Staff Routes ---
@api_router.get("/staff")
def get_staff(db: Session = Depends(get_db)):
    items = db.query(Staff).all()
    return [{"id": item.uuid, "nama": item.nama, "jabatan": item.jabatan, "image_url": item.image_url, "deskripsi": item.deskripsi} for item in items]

@api_router.post("/staff")
def create_staff(data: StaffCreate, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    new_item = Staff(uuid=str(uuid.uuid4()), **data.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return {"id": new_item.uuid, "nama": new_item.nama, "jabatan": new_item.jabatan, "image_url": new_item.image_url, "deskripsi": new_item.deskripsi}

@api_router.put("/staff/{staff_id}")
def update_staff(staff_id: str, data: StaffCreate, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    item = db.query(Staff).filter(Staff.uuid == staff_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Staf tidak ditemukan")
    item.nama = data.nama
    item.jabatan = data.jabatan
    item.image_url = data.image_url
    item.deskripsi = data.deskripsi
    db.commit()
    return {"message": "Staf diperbarui", "id": staff_id}

@api_router.delete("/staff/{staff_id}")
def delete_staff(staff_id: str, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    item = db.query(Staff).filter(Staff.uuid == staff_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Staf tidak ditemukan")
    db.delete(item)
    db.commit()
    return {"message": "Staf dihapus"}

# --- Gallery Routes ---
@api_router.get("/gallery")
def get_gallery(db: Session = Depends(get_db)):
    items = db.query(Gallery).all()
    return [{"id": item.uuid, "judul": item.judul, "image_url": item.image_url, "kategori": item.kategori} for item in items]

@api_router.post("/gallery")
def create_gallery(data: GalleryCreate, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    new_item = Gallery(uuid=str(uuid.uuid4()), **data.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return {"id": new_item.uuid, "judul": new_item.judul, "image_url": new_item.image_url, "kategori": new_item.kategori}

@api_router.delete("/gallery/{gallery_id}")
def delete_gallery(gallery_id: str, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    item = db.query(Gallery).filter(Gallery.uuid == gallery_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item galeri tidak ditemukan")
    db.delete(item)
    db.commit()
    return {"message": "Item galeri dihapus"}

# --- Activities Routes ---
@api_router.get("/activities")
def get_activities(db: Session = Depends(get_db)):
    items = db.query(Activity).all()
    return [{"id": item.uuid, "judul": item.judul, "konten": item.konten, "tanggal": item.tanggal, "image_url": item.image_url} for item in items]

@api_router.post("/activities")
def create_activity(data: ActivityCreate, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    new_item = Activity(uuid=str(uuid.uuid4()), **data.model_dump())
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return {"id": new_item.uuid, "judul": new_item.judul, "konten": new_item.konten, "tanggal": new_item.tanggal, "image_url": new_item.image_url}

@api_router.put("/activities/{activity_id}")
def update_activity(activity_id: str, data: ActivityCreate, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    item = db.query(Activity).filter(Activity.uuid == activity_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Kegiatan tidak ditemukan")
    item.judul = data.judul
    item.konten = data.konten
    item.tanggal = data.tanggal
    item.image_url = data.image_url
    db.commit()
    return {"message": "Kegiatan diperbarui", "id": activity_id}

@api_router.delete("/activities/{activity_id}")
def delete_activity(activity_id: str, db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    item = db.query(Activity).filter(Activity.uuid == activity_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Kegiatan tidak ditemukan")
    db.delete(item)
    db.commit()
    return {"message": "Kegiatan dihapus"}

# --- Stats Route ---
@api_router.get("/stats")
def get_stats(db: Session = Depends(get_db), admin: AdminUser = Depends(get_current_admin)):
    return {
        "facilities": db.query(Facility).count(),
        "staff": db.query(Staff).count(),
        "gallery": db.query(Gallery).count(),
        "activities": db.query(Activity).count()
    }

# --- Seed Data ---
@api_router.post("/seed")
def seed_data(db: Session = Depends(get_db)):
    # Seed admin
    existing = db.query(AdminUser).filter(AdminUser.username == "admin").first()
    if not existing:
        new_admin = AdminUser(username="admin", password=hash_password("admin123"))
        db.add(new_admin)
        db.commit()

    # Seed school profile
    profile = db.query(SchoolProfileDB).first()
    if not profile:
        profile = SchoolProfileDB(
            visi="Menjadi institusi pendidikan dasar yang laksana anggrek mekar: mengedepankan ketekunan untuk meraih kemuliaan, memupuk cinta ilmu yang tulus, serta membentuk karakter siswa yang berakar pada keseimbangan alam, intelektualitas, dan kebijaksanaan budi pekerti.",
            misi="1. Mengembangkan tiga pilar pendidikan yang kokoh: sinergi antara teladan guru, semangat siswa, dan asrinya lingkungan belajar.n2. Membuka gerbang pengetahuan selebar-lebarnya laksana buku terbuka, mendorong pikiran kritis dan kerendahan hati dalam belajar.n3. Memberikan gizi pencerahan dan merajut pelindung karakter (Sesuai perlambang Padi dan Kapas) agar siswa tumbuh luhur, berintegritas, dan bermoral tinggi.n4. Menyelenggarakan pembelajaran yang mendalam dan reflektif, memandu siswa dari ketidaktahuan menuju cahaya pemahaman sejati.n5. Menciptakan suasana belajar yang riang dan membumi laksana bentangan sawah, menanamkan kesederhanaan, ketekunan, dan kecintaan tulus pada lingkungan sekitar.",
            sejarah="SDN Sumber Kejayan 03 didirikan sebagai kawah candradimuka pendidikan dasar yang dinaungi semangat luhur mencerdaskan generasi bangsa. Dikelilingi hamparan sawah yang riang dan asri, sekolah ini tumbuh laksana tanaman yang menghargai akar dan menjangkau langit. Filosofi pendidikan kami tidak sekadar mentransfer ilmu, melainkan merajut karakter mulia layaknya nilai luhur padi dan kapas dalam Pancasila.",
            sambutan_kepsek="Selamat datang di website resmi SDN Sumber Kejayan 03. Kami berkomitmen memberikan pendidikan terbaik yang mendalam, laksana warna biru malam, untuk putra-putri bangsa agar tumbuh dengan pemahaman yang tak tergoyahkan.",
            nama_kepsek="Kepala Sekolah SDN Sumber Kejayan 03",
            foto_kepsek=""
        )
        db.add(profile)
        db.commit()

    # Seed facilities
    if db.query(Facility).count() == 0:
        facilities = [
            Facility(uuid=str(uuid.uuid4()), nama="Ruang Kelas", deskripsi="12 ruang kelas yang nyaman dengan ventilasi baik dan dilengkapi media pembelajaran modern.", image_url="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600"),
            Facility(uuid=str(uuid.uuid4()), nama="Perpustakaan", deskripsi="Perpustakaan lengkap dengan koleksi buku pelajaran, cerita anak, dan ensiklopedia.", image_url="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600"),
            Facility(uuid=str(uuid.uuid4()), nama="Lapangan Olahraga", deskripsi="Lapangan serbaguna untuk kegiatan olahraga dan upacara bendera.", image_url="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600"),
            Facility(uuid=str(uuid.uuid4()), nama="Mushola", deskripsi="Tempat ibadah yang bersih dan nyaman untuk seluruh warga sekolah.", image_url="https://images.unsplash.com/photo-1585036156171-384164a8c675?w=600"),
            Facility(uuid=str(uuid.uuid4()), nama="Laboratorium Komputer", deskripsi="Lab komputer dengan perangkat modern untuk menunjang pembelajaran teknologi.", image_url="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"),
            Facility(uuid=str(uuid.uuid4()), nama="Taman Sekolah", deskripsi="Taman hijau yang asri sebagai area belajar di luar ruangan dan bermain siswa.", image_url="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600"),
        ]
        db.add_all(facilities)
        db.commit()

    # Seed staff
    if db.query(Staff).count() == 0:
        staff_members = [
            Staff(uuid=str(uuid.uuid4()), nama="Bapak Ahmad Sudrajat, S.Pd", jabatan="Kepala Sekolah", image_url="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300", deskripsi="Memimpin SDN Sumber Kejayan 03 dengan dedikasi tinggi sejak 2018."),
            Staff(uuid=str(uuid.uuid4()), nama="Ibu Siti Nurhaliza, S.Pd", jabatan="Guru Kelas 6", image_url="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300", deskripsi="Berpengalaman mengajar selama 15 tahun dengan spesialisasi Matematika."),
            Staff(uuid=str(uuid.uuid4()), nama="Bapak Dedi Kurniawan, S.Pd", jabatan="Guru Olahraga", image_url="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300", deskripsi="Pelatih olahraga berprestasi yang telah membawa siswa meraih juara tingkat kecamatan."),
            Staff(uuid=str(uuid.uuid4()), nama="Ibu Ratna Dewi, S.Pd", jabatan="Guru Kelas 4", image_url="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300", deskripsi="Guru kreatif yang mengintegrasikan teknologi dalam pembelajaran."),
        ]
        db.add_all(staff_members)
        db.commit()

    # Seed gallery
    if db.query(Gallery).count() == 0:
        gallery_items = [
            Gallery(uuid=str(uuid.uuid4()), judul="Upacara Bendera", image_url="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600", kategori="kegiatan"),
            Gallery(uuid=str(uuid.uuid4()), judul="Lomba Cerdas Cermat", image_url="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600", kategori="prestasi"),
            Gallery(uuid=str(uuid.uuid4()), judul="Kegiatan Pramuka", image_url="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=600", kategori="kegiatan"),
            Gallery(uuid=str(uuid.uuid4()), judul="Penanaman Pohon", image_url="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600", kategori="lingkungan"),
            Gallery(uuid=str(uuid.uuid4()), judul="Perpustakaan Sekolah", image_url="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600", kategori="fasilitas"),
            Gallery(uuid=str(uuid.uuid4()), judul="Kegiatan Belajar Mengajar", image_url="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600", kategori="kegiatan"),
        ]
        db.add_all(gallery_items)
        db.commit()

    # Seed activities
    if db.query(Activity).count() == 0:
        activities = [
            Activity(uuid=str(uuid.uuid4()), judul="Peringatan Hari Pendidikan Nasional", konten="Serangkaian kegiatan memperingati Hari Pendidikan Nasional dengan lomba-lomba dan pentas seni.", tanggal="2025-05-02", image_url="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600"),
            Activity(uuid=str(uuid.uuid4()), judul="Lomba Mewarnai Tingkat Kecamatan", konten="Siswa SDN Sumber Kejayan 03 berpartisipasi dalam lomba mewarnai dan meraih juara 2.", tanggal="2025-03-15", image_url="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600"),
            Activity(uuid=str(uuid.uuid4()), judul="Kegiatan Jum'at Bersih", konten="Program rutin kebersihan lingkungan sekolah setiap hari Jumat.", tanggal="2025-01-10", image_url="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600"),
        ]
        db.add_all(activities)
        db.commit()

    return {"message": "Data seed berhasil dibuat"}

# Mount uploads
app.mount("/api/uploads", StaticFiles(directory=str(UPLOAD_DIR)), name="uploads")

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="0.0.0.0", port=8000, reload=True)
