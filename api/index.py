import sys
import os

# Add backend directory to sys.path so 'app' module can be imported
sys.path.append(os.path.join(os.path.dirname(__file__), '../backend'))

from app.main import app

# Vercel exposes the app at /api, so we need to tell FastAPI about it
app.root_path = "/api"
