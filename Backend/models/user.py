from pydantic import BaseModel, EmailStr, Field
from typing import Optional

# Signup ke time frontend se kya aayega
class UserSignup(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=6)

# Login ke time frontend se kya aayega
class UserLogin(BaseModel):
    email: EmailStr
    password: str

# Database se data nikal kar frontend ko kya bhejna hai (without password)
class UserResponse(BaseModel):
    id: str
    username: str
    email: str