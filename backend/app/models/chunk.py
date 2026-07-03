from sqlalchemy import Column, Integer, String, ForeignKey, Text
from app.db.base import Base

class Chunk(Base):
    __tablename__ = "chunks"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey("documents.id"))
    content = Column(Text)
    title = Column(String, nullable=True)
    section = Column(String, nullable=True)
    token_count = Column(Integer)