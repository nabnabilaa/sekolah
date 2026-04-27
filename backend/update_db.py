import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv('c:/laragon/www/sekolah/app/backend/.env')

async def update_profile():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    
    visi = "Menjadi institusi pendidikan dasar yang laksana anggrek mekar: mengedepankan ketekunan untuk meraih kemuliaan, memupuk cinta ilmu yang tulus, serta membentuk karakter siswa yang berakar pada keseimbangan alam, intelektualitas, dan kebijaksanaan budi pekerti."
    misi = "1. Mengembangkan tiga pilar pendidikan yang kokoh: sinergi antara teladan guru, semangat siswa, dan asrinya lingkungan belajar.n2. Membuka gerbang pengetahuan selebar-lebarnya laksana buku terbuka, mendorong pikiran kritis dan kerendahan hati dalam belajar.n3. Memberikan gizi pencerahan dan merajut pelindung karakter (Sesuai perlambang Padi dan Kapas) agar siswa tumbuh luhur, berintegritas, dan bermoral tinggi.n4. Menyelenggarakan pembelajaran yang mendalam dan reflektif, memandu siswa dari ketidaktahuan menuju cahaya pemahaman sejati.n5. Menciptakan suasana belajar yang riang dan membumi laksana bentangan sawah, menanamkan kesederhanaan, ketekunan, dan kecintaan tulus pada lingkungan sekitar."
    sejarah = "SDN Sumber Kejayan 03 didirikan sebagai kawah candradimuka pendidikan dasar yang dinaungi semangat luhur mencerdaskan generasi bangsa. Dikelilingi hamparan sawah yang riang dan asri, sekolah ini tumbuh laksana tanaman yang menghargai akar dan menjangkau langit. Filosofi pendidikan kami tidak sekadar mentransfer ilmu, melainkan merajut karakter mulia layaknya nilai luhur padi dan kapas."

    await db.school_profile.update_many(
        {},
        {"$set": {
            "visi": visi,
            "misi": misi,
            "sejarah": sejarah
        }}
    )
    print("Profile updated successfully")

if __name__ == '__main__':
    asyncio.run(update_profile())
