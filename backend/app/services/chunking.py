import re

def is_valid_chunk(text):
    words = text.split()

    # ❌ Too small
    if len(words) < 40:
        return False

    # ❌ Starts badly (like numbers or junk)
    if words[0].isdigit() or len(words[0]) < 3:
        return False

    # ❌ Too many numbers (IEEE junk)
    num_ratio = sum(c.isdigit() for c in text) / len(text)
    if num_ratio > 0.15:
        return False

    # ❌ References / citations
    if "REFERENCES" in text or "doi:" in text.lower():
        return False

    # ❌ Broken formatting
    if "2025" in text[:20] and "from" in text[:30]:
        return False

    return True


def chunk_text(text, chunk_size=400, overlap=50):
    sentences = re.split(r'(?<=[.!?]) +', text)

    chunks = []
    current_chunk = []
    current_length = 0

    for sentence in sentences:
        words = sentence.split()
        current_chunk.append(sentence)
        current_length += len(words)

        if current_length >= chunk_size:
            chunk = " ".join(current_chunk)

            if is_valid_chunk(chunk):
                chunks.append(chunk)

            # overlap (keep last 2 sentences)
            current_chunk = current_chunk[-2:]
            current_length = sum(len(s.split()) for s in current_chunk)

    if current_chunk:
        chunk = " ".join(current_chunk)
        if is_valid_chunk(chunk):
            chunks.append(chunk)

    return chunks