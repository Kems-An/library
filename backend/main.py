
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import Base, engine, get_db
from models import User
from schemas import UserCreate, UserOut, LoginIn, Token, DashboardOut
from auth import get_password_hash, verify_password, create_access_token, get_current_user

app = FastAPI(title="Auth + Dashboard API")

# CORS for your React app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)

#  PUBLIC ROUTES 

@app.post("/signup", response_model=UserOut, tags=["auth"])
def signup(user_in: UserCreate, db: Session = Depends(get_db)):
    """Create a new user. Fails with 400 if username already exists."""
    new_user = User(
        username=user_in.username.strip(),
        hashed_password=get_password_hash(user_in.password),
    )
    db.add(new_user)
    try:
        db.commit()
        db.refresh(new_user)
        return new_user
    except IntegrityError:
        db.rollback()

        # Unique constraint violation
        raise HTTPException(status_code=400, detail="Username already exists")

@app.post("/login", response_model=Token, tags=["auth"])
def login(credentials: LoginIn, db: Session = Depends(get_db)):
   
    user = db.query(User).filter(User.username == credentials.username.strip()).first()
    if not user or not verify_password(credentials.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Invalid username or password")

    token = create_access_token({"sub": user.username})
    return {"access_token": token, "token_type": "bearer"}

# PROTECTED ROUTES 

@app.get("/me", response_model=UserOut, tags=["users"])
def me(current_user: User = Depends(get_current_user)):
    """Get the currently authenticated user."""
    return current_user

@app.get("/dashboard", response_model=DashboardOut, tags=["dashboard"])
def dashboard(current_user: User = Depends(get_current_user)):
    """Simple protected dashboard payload."""
    return {"message": f"Welcome to your dashboard, {current_user.username}!"}
