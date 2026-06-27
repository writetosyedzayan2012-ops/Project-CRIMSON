from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai
import os

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")

app = FastAPI(
    title="CRIMSON AI Core",
    version="0.2.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str


@app.get("/")
def root():
    return {
        "status": "online",
        "name": "CRIMSON",
        "version": "0.2.0"
    }


@app.post("/chat")
def chat(req: ChatRequest):
    try:
        response = model.generate_content(req.message)

        return {
            "reply": response.text
        }

    except Exception as e:
        return {
            "reply": f"Gemini Error: {str(e)}"
        }