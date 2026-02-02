import os
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from app.core.config import settings

# Use a local model. It downloads once and runs on CPU.
embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

def get_vector_store():
    index_path = os.path.join(settings.VECTOR_DB_DIR, "index.faiss")
    if os.path.exists(index_path):
        return FAISS.load_local(settings.VECTOR_DB_DIR, embeddings, allow_dangerous_deserialization=True)
    return None

def create_or_update_vector_store(documents):
    vector_store = get_vector_store()
    
    if vector_store:
        vector_store.add_documents(documents)
    else:
        vector_store = FAISS.from_documents(documents, embeddings)
        
    vector_store.save_local(settings.VECTOR_DB_DIR)
    return vector_store
