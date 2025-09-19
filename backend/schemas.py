# schemas.py
from pydantic import BaseModel, ConfigDict

# user authentication
class UserCreate(BaseModel):
    username: str
    password: str

class UserOut(BaseModel):
    id: int
    username: str
    model_config = ConfigDict(from_attributes=True)  # Pydantic v2 way

class LoginIn(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str

#  Dashboard
class DashboardOut(BaseModel):
    message: str
