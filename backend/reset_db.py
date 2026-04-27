from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv('c:/laragon/www/sekolah/app/backend/.env')

client = MongoClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]

db.school_profile.drop()
print("Collection dropped!")
