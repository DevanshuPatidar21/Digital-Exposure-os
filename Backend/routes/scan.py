from fastapi import APIRouter, HTTPException
from models.scan import ScanRequest
from services.gemini import analyze_footprint_with_gemini
from config.db import db
from datetime import datetime

router = APIRouter(prefix="/api/scan", tags=["Scanner"])

@router.post("/run")
async def run_deep_scan(request: ScanRequest, user_id: str):
    # FIXME: Yahan baad me real scraping script aayegi. Abhi ke liye mock data de rahe hain:
    mock_scraped_data = f"Public footprint data for {request.target_url}. Active tech contributions, email exposed on 2 platforms."
    
    # AI Engine ko call lagao
    result = await analyze_footprint_with_gemini(request.target_url, mock_scraped_data)
    
    if not result:
        raise HTTPException(status_code=500, detail="Gemini Engine crash ho gaya")

    # Result ko database me save karo
    scan_doc = {
        "user_id": user_id,
        "target_url": request.target_url,
        "timestamp": datetime.utcnow(),
        **result
    }
    
    inserted = await db.scans.insert_one(scan_doc)
    scan_doc["_id"] = str(inserted.inserted_id) # MongoDB ID ko string me convert kiya
    
    return scan_doc

@router.get("/history/{user_id}")
async def get_digital_timeline(user_id: str):
    # Ek user ke saare pichle scans nikal kar do (Latest sabse pehle)
    cursor = db.scans.find({"user_id": user_id}).sort("timestamp", -1)
    scans = await cursor.to_list(length=100)
    
    # MongoDB ObjectID JSON serializable nahi hota, isliye string me convert karna padta hai
    for s in scans:
        s["_id"] = str(s["_id"])
        
    return {"history": scans}