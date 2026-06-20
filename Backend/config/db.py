import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv

# .env file ko load karne ke liye
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
DB_NAME = os.getenv("DB_NAME", "digital_exposure_db")

# MongoDB Asynchronous Client
client = AsyncIOMotorClient(MONGO_URI)
db = client[DB_NAME]

async def check_db_connection():
    try:
        # Ping karke check kar rahe hain connection
        await db.command("ping")
        print("🚀 MongoDB Atlas Connected Successfully! Code Crafters Ready.")
    except Exception as e:
        print(f"🚨 Database connection failed : {str(e)}")