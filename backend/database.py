from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
DB_NAME = "resumeiq_db"

class Database:
    client: AsyncIOMotorClient = None
    db = None

db_config = Database()

async def connect_to_mongo():
    db_config.client = AsyncIOMotorClient(MONGODB_URI)
    db_config.db = db_config.client[DB_NAME]
    print("Connected to MongoDB!")

async def close_mongo_connection():
    db_config.client.close()
    print("Closed MongoDB connection.")
