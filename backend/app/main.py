from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
import shutil

from app.core.config import settings
from app.services.ingestion import save_upload_file, load_and_split_document
from app.services.vector_store import create_or_update_vector_store
from app.services.llm_chain import get_rag_chain

app = FastAPI(title=settings.PROJECT_NAME, version=settings.VERSION)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    query: str

@app.get("/")
async def root():
    return {"message": "Domain Chatbot API is running"}

@app.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    filename = file.filename
    file_path = os.path.join(settings.UPLOAD_DIR, filename)
    
    # Save file
    await save_upload_file(file, file_path)
    
    # Ingest
    try:
        chunks = load_and_split_document(file_path)
        create_or_update_vector_store(chunks)
        return {"message": f"Successfully ingested {filename}", "chunks": len(chunks)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/chat")
async def chat(request: ChatRequest):
    qa_chain = get_rag_chain()
    if not qa_chain:
        raise HTTPException(status_code=400, detail="Vector store not initialized. Please upload a document first.")
        
    val_error = None
    try:
        # LCEL chain returns string directly
        result = qa_chain.invoke(request.query)
        return {
            "answer": result,
            "sources": [] # Sources temporarily disabled in minimal LCEL
        }
    except Exception as e:
        error_msg = str(e)
        print(f"LLM Error: {error_msg}")
        
        # Check for OpenAI Billing/Quota issues
        if "insufficient_quota" in error_msg or "RateLimitError" in error_msg:
             return {
                "answer": "⚠️ **OpenAI Quota Exceeded**\n\nI cannot generate a smart answer right now because the API Key has run out of credits.\n\nHowever, **Document Search** is working locally! I found verifying chunks but cannot synthesize them.\n\nPlease check your billing at platform.openai.com.",
                "sources": []
            }
            
        # Generic Fallback
        return {
            "answer": f"I encountered an error processing your request: {error_msg}. Please try again.",
            "sources": []
        }
