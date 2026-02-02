import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    PROJECT_NAME: str = os.getenv("PROJECT_NAME", "DomainSpecificChatbot")
    VERSION: str = os.getenv("VERSION", "0.1.0")
    OPENAI_API_KEY: str = os.getenv("OPENAI_API_KEY")
    
    # Paths
    BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    DATA_DIR = os.path.join(BASE_DIR, "app", "data")
    UPLOAD_DIR = os.path.join(DATA_DIR, "uploads")
    VECTOR_DB_DIR = os.path.join(DATA_DIR, "faiss_index")

    def __init__(self):
        os.makedirs(self.UPLOAD_DIR, exist_ok=True)
        os.makedirs(self.VECTOR_DB_DIR, exist_ok=True)

settings = Settings()
