from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# existing routes
from app.api import upload, query

# 🔥 NEW ROUTES
from app.api import compare  # if you created it

app = FastAPI()

# -------------------------
# CORS (frontend support)
# -------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------
# ROUTES
# -------------------------
app.include_router(upload.router)
app.include_router(query.router)

# 🔥 NEW
app.include_router(compare.router)
 # optional