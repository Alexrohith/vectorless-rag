def clean_chunk_text(text):
    words = text.split()

    # Remove bad starting words
    if words and (words[0].isdigit() or len(words[0]) < 3):
        words = words[5:]  # skip junk start

    return " ".join(words)


def build_context(chunks, max_tokens=1500):
    context = ""
    total_tokens = 0

    for ch in chunks:
        content = clean_chunk_text(ch["content"].strip())

        if ch["score"] < 0.12:
            continue

        if "doi:" in content.lower():
            continue

        words = content.split()

        if total_tokens + len(words) > max_tokens:
            break

        context += content + "\n\n"
        total_tokens += len(words)

    return context.strip()