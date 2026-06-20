import os
import json
from google import genai
from dotenv import load_dotenv

load_dotenv()

# Google GenAI client setup
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

async def analyze_footprint_with_gemini(target_url: str, raw_text: str):
    """Scraped data ko Gemini 2.5 Flash me bhej kar JSON format me wapas lana"""
    try:
        prompt = f"""
        You are an expert Privacy Intelligence AI. Analyze the following public digital footprint data scraped for target '{target_url}':
        "{raw_text}"

        Respond STRICTLY in valid JSON format. Do not use markdown blocks. Structure exact format:
        {{
          "radarData": [
            {{"subject": "Identity", "A": <1-100>, "fullMark": 100}},
            {{"subject": "Contact", "A": <1-100>, "fullMark": 100}},
            {{"subject": "Location", "A": <1-100>, "fullMark": 100}},
            {{"subject": "Professional", "A": <1-100>, "fullMark": 100}},
            {{"subject": "Social", "A": <1-100>, "fullMark": 100}}
          ],
          "cloneRisk": {{
            "level": "<Low Risk | Medium Risk | High Risk | Critical Risk>",
            "percentage": <1-100>
          }},
          "reputation": {{
            "tags": ["tag1", "tag2", "tag3"],
            "summary": "<1-2 sentence summary>"
          }},
          "oversharingCount": <number>
        }}
        """
        
        response = client.models.generate_content(
            model='gemini-2.5-flash',
            contents=prompt,
        )
        
        # ```json aur backticks hata kar clean dict banana
        clean_json = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(clean_json)
        
    except Exception as e:
        print(f"🚨 Gemini AI processing fail: {str(e)}")
        return None