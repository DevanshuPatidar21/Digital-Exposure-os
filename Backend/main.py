import os
import re
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import json
from dotenv import load_dotenv

# 🔒 Load environment variables
load_dotenv()

app = FastAPI()

# 🔑 Fetch API Key securely
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
else:
    print("⚠️ WARNING: GEMINI_API_KEY not found in .env file!")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ScanRequest(BaseModel):
    target: str

@app.post("/api/scan")
async def run_scan(request: ScanRequest):
    target = request.target
    print(f"🔥 Deploying Gemini Engine v2.5 for: {target}")

    if not GEMINI_API_KEY:
        print("❌ No API Key. Sending fallback data.")
        return send_fallback_data(target)

    prompt = f"""
    You are an advanced cybersecurity OS engine. Analyze the digital footprint risk for the target: {target}.
    Return ONLY a valid JSON object (no markdown, no extra text) with this strict structure:
    {{
        "cloneRisk": <random integer between 20 and 95 based on target type>,
        "flags": <random integer between 2 and 15>,
        "radarData": [
            {{ "subject": "Identity", "score": <int 10-100>, "fullMark": 100 }},
            {{ "subject": "Contact", "score": <int 10-100>, "fullMark": 100 }},
            {{ "subject": "Location", "score": <int 10-100>, "fullMark": 100 }},
            {{ "subject": "Professional", "score": <int 10-100>, "fullMark": 100 }},
            {{ "subject": "Social", "score": <int 10-100>, "fullMark": 100 }}
        ]
    }}
    """

    try:
        # 🚀 Model Updated to Gemini 2.5 Flash
        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(prompt)
        text = response.text.strip()
        
        # 🧠 Smart JSON Extractor
        json_match = re.search(r'\{.*\}', text, re.DOTALL)
        if json_match:
            ai_data = json.loads(json_match.group())
            return {
                "status": "success",
                "target": target,
                "cloneRisk": ai_data.get("cloneRisk", 50),
                "flags": ai_data.get("flags", 5),
                "radarData": ai_data.get("radarData", [])
            }
        else:
            raise ValueError("No valid JSON found in Gemini response.")
            
    except Exception as e:
        print(f"❌ Gemini Process Failed: {e}")
        return send_fallback_data(target)

def send_fallback_data(target):
    return {
        "status": "error",
        "target": target,
        "cloneRisk": 42,
        "flags": 6,
        "radarData": [
            { "subject": "Identity", "score": 40, "fullMark": 100 },
            { "subject": "Contact", "score": 50, "fullMark": 100 },
            { "subject": "Location", "score": 30, "fullMark": 100 },
            { "subject": "Professional", "score": 60, "fullMark": 100 },
            { "subject": "Social", "score": 45, "fullMark": 100 }
        ]
    }

@app.get("/")
def read_root():
    return {"message": "Digital Exposure OS Backend is Online"}