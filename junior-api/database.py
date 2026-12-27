from pymongo import MongoClient
import os
from dotenv import load_dotenv
load_dotenv()
db_url=os.getenv("MONGODB_URI")          # the same URI your Node server uses
client=MongoClient(db_url)
database=client.get_default_database(default="test")   # same default as mongoose
database.junior_students.create_index("username",unique=True)

def get_db():
   yield database
