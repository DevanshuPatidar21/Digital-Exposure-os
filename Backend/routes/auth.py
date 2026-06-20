from fastapi import APIRouter, HTTPException
from models.user import UserSignup, UserLogin
from utils.auth import hash_password, verify_password, create_access_token
from config.db import db

router = APIRouter(prefix="/api/auth", tags=["Authentication"])

@router.post("/signup")
async def register_user(user: UserSignup):
    # Check if email already exists
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email pehle se registered hai bhai!")

    # Password secure karo aur database me dalo
    user_dict = user.model_dump()
    user_dict["password"] = hash_password(user_dict["password"])
    
    new_user = await db.users.insert_one(user_dict)
    return {"message": "Account ekdum ready hai!", "user_id": str(new_user.inserted_id)}

@router.post("/login")
async def login_user(user: UserLogin):
    # Database se user nikalo
    db_user = await db.users.find_one({"email": user.email})
    
    # Password check karo
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Email ya password galat hai")

    # Success par session token do
    token = create_access_token({"sub": str(db_user["_id"])})
    
    return {
        "access_token": token, 
        "token_type": "bearer", 
        "user_id": str(db_user["_id"]),
        "username": db_user["username"]
    }