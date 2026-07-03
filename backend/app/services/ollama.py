import requests

OLLAMA_URL = "http://localhost:11434/api/generate"

def generate(prompt):
    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": "llama3",
                "prompt": prompt,
                "stream": False
            },
            timeout=60
        )

        data = response.json()

        # 🔥 SAFE HANDLING
        if "response" in data:
            return data["response"]

        elif "error" in data:
            return f"Ollama Error: {data['error']}"

        else:
            return f"Ollama returned unexpected response: {data}"

    except Exception as e:
        return f"Ollama request failed: {str(e)}"