from fastapi import APIRouter, UploadFile
from app.services.pdf_parser import extract_text, clean_text
from app.services.chunking import chunk_text
from app.db.session import SessionLocal
from app.models.document import Document
from app.models.chunk import Chunk

# 🔥 VECTOR IMPORTS
from app.services.vector.embedding import embed_texts
from app.services.vector.store import vectordb

router = APIRouter()


@router.post("/upload")
async def upload(file: UploadFile):
    db = SessionLocal()

    # -------------------------
    # TEXT PROCESSING
    # -------------------------
    raw_text = extract_text(file.file)
    text = clean_text(raw_text)

    chunks = chunk_text(text)

    # -------------------------
    # STORE IN POSTGRES
    # -------------------------
    doc = Document(name=file.filename)
    db.add(doc)
    db.commit()
    db.refresh(doc)

    for ch in chunks:
        db.add(Chunk(
            document_id=doc.id,
            content=ch,
            token_count=len(ch.split())
        ))

    db.commit()

    # -------------------------
    # STORE IN VECTOR DB
    # -------------------------
    if chunks:
        embeddings = embed_texts(chunks)
        vectordb.add(embeddings, chunks)

    print("🔥 VECTOR DB SIZE:", len(vectordb.texts))  # DEBUG

    return {
        "message": "uploaded",
        "chunks": len(chunks),
        "vector_indexed": len(chunks)
    }