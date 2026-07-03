import pdfplumber
import re

def extract_text(file):
    text = ""
    with pdfplumber.open(file) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    return text


def clean_text(text: str) -> str:
    # Remove multiple spaces/newlines
    text = re.sub(r'\s+', ' ', text)

    # Remove weird reversed text patterns
    text = re.sub(r'\b[a-zA-Z]{2,}\b(?=\s+\b[a-zA-Z]{2,}\b)', lambda m: m.group(0), text)

    # Remove junk IEEE headers/footers
    text = re.sub(r'IEEE.*?Restrictions apply\.', '', text)

    # Remove non-ascii
    text = text.encode('ascii', 'ignore').decode()

    return text.strip()