Vectorless-RAG
A Hybrid Retrieval-Augmented Generation System Using BM25 + PostgreSQL Full-Text Search + Local LLMs












Overview

Vectorless-RAG is a full-stack Retrieval-Augmented Generation (RAG) system that retrieves information from PDF documents using traditional Information Retrieval techniques instead of relying solely on vector embeddings.

The project combines

PostgreSQL Full-Text Search
BM25 Ranking
Hybrid Retrieval
Local LLM (Ollama)

to generate grounded answers with complete source attribution while minimizing hallucinations.

Unlike embedding-only RAG pipelines, this system demonstrates that classical information retrieval techniques can provide highly accurate retrieval with lower computational cost.

Features
Upload PDF documents
Automatic text extraction
Intelligent document chunking
PostgreSQL Full Text Search
BM25 Ranking
Hybrid Retrieval Pipeline
Local LLM using Ollama
Source Attribution
Modern Glassmorphism UI
Evaluation Framework
Docker Support
Demo

Add screenshots here

Home Page

Upload Documents

Chat Interface

Retrieved Sources

Comparison Results
Architecture
                +----------------------+
                |      React UI        |
                +----------+-----------+
                           |
                    REST API (Axios)
                           |
                +----------v-----------+
                |      FastAPI         |
                +----------+-----------+
                           |
        +------------------+------------------+
        |                                     |
 PDF Upload                           User Query
        |                                     |
        v                                     v
 Text Extraction                      Hybrid Retrieval
(pdfplumber)                   +-------------------------+
                               | PostgreSQL FTS          |
                               | BM25 Ranking            |
                               | Hybrid Scoring          |
                               +-------------------------+
                                              |
                                              v
                                    Context Builder
                                              |
                                              v
                                      Ollama LLM
                                              |
                                              v
                                       Final Response
Project Structure
vectorless-rag
│
├── backend
│   ├── app
│   │   ├── api
│   │   ├── services
│   │   ├── db
│   │   ├── models
│   │   ├── schemas
│   │   └── core
│   │
│   ├── evaluation
│   └── requirements.txt
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── hooks
│   │   └── services
│   │
│   └── package.json
│
├── docker-compose.yml
└── README.md
Tech Stack
Category	Technology
Frontend	React 19, Vite
Backend	FastAPI
Database	PostgreSQL
Search Engine	PostgreSQL FTS
Ranking	BM25
LLM	Ollama
PDF Processing	pdfplumber
ORM	SQLAlchemy
Deployment	Docker Compose
Retrieval Pipeline
PDF
 │
 ▼
Extract Text
 │
 ▼
Clean Text
 │
 ▼
Chunking
 │
 ▼
Store in PostgreSQL
 │
 ▼
User Query
 │
 ├──────────────► Full Text Search
 │
 ├──────────────► BM25
 │
 ▼
Hybrid Ranking
 │
 ▼
Top-k Chunks
 │
 ▼
Context Builder
 │
 ▼
Ollama
 │
 ▼
Generated Answer
Installation

Clone the repository

git clone https://github.com/Alexrohith/vectorless-rag.git

cd vectorless-rag

Backend

cd backend

python -m venv venv

source venv/bin/activate

Windows

venv\Scripts\activate

Install dependencies

pip install -r requirements.txt

Run backend

uvicorn app.main:app --reload

Frontend

cd frontend

npm install

npm run dev
Docker
docker compose up --build
API Endpoints
Method	Endpoint	Description
POST	/upload	Upload PDF
POST	/query	Ask questions
POST	/compare	Compare retrieval methods
Evaluation

The repository contains an evaluation module to benchmark retrieval quality using different retrieval strategies.

Metrics include

Retrieval Accuracy
Ranking Quality
Context Relevance
Response Groundedness
Future Improvements
FAISS Integration
Hybrid Dense + Sparse Retrieval
Cross Encoder Re-ranking
Multi-document QA
Streaming Responses
Multi-modal Retrieval
User Authentication
Contributors

Alex Rohith

AI & Data Science Student

St. Joseph's Institute of Technology

License

MIT License

⭐ My recommendation

Since this is going to be your first flagship GitHub project, I'd make it look like a polished open-source repository. Add:

A professional banner image at the top (e.g., "Vectorless-RAG" with a retrieval pipeline illustration).
Architecture and retrieval pipeline diagrams.
Screenshots of the UI (Upload page, Chat page, Source viewer, Compare page).
GIFs showing document upload and question answering.
A "Why Vectorless-RAG?" section comparing it with embedding-based RAG systems.
GitHub badges (stars, license, Python, React, FastAPI, PostgreSQL, Docker).

A polished README like this can make a much stronger impression during project reviews and AI engineering interviews.
