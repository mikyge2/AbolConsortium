from datetime import datetime, timedelta
from typing import Optional
import bcrypt
from jose import JWTError, jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import os
from motor.motor_asyncio import AsyncIOMotorDatabase
from .models import AdminUser, TokenData

# Security
security = HTTPBearer()

# Configuration
SECRET_KEY = os.getenv("JWT_SECRET", "fallback-secret-key")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24

def hash_password(password: str) -> str:
    """Hash a password using bcrypt"""
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed.decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash"""
    return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password.encode('utf-8'))

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    """Create JWT access token"""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_user_by_username(db: AsyncIOMotorDatabase, username: str) -> Optional[AdminUser]:
    """Get user from database by username"""
    user_data = await db.admin_users.find_one({"username": username})
    if user_data:
        return AdminUser(**user_data)
    return None

async def authenticate_user(db: AsyncIOMotorDatabase, username: str, password: str) -> Optional[AdminUser]:
    """Authenticate user credentials"""
    user = await get_user_by_username(db, username)
    if not user:
        return None
    if not verify_password(password, user.password_hash):
        return None
    return user

async def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security),
    db: AsyncIOMotorDatabase = None
) -> AdminUser:
    """Get current authenticated user from JWT token"""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
        token_data = TokenData(username=username)
    except JWTError:
        raise credentials_exception
    
    user = await get_user_by_username(db, username=token_data.username)
    if user is None:
        raise credentials_exception
    return user

async def create_default_admin(db: AsyncIOMotorDatabase):
    """Create default admin user if none exists"""
    existing_admin = await db.admin_users.find_one({"username": "admin"})
    if not existing_admin:
        default_username = os.getenv("DEFAULT_ADMIN_USERNAME", "admin")
        default_password = os.getenv("DEFAULT_ADMIN_PASSWORD", "admin123")
        
        admin_user = AdminUser(
            username=default_username,
            email="admin@abolconsortium.com",
            name="Admin User",
            password_hash=hash_password(default_password),
            role="admin",
            is_active=True
        )
        
        await db.admin_users.insert_one(admin_user.dict(by_alias=True, exclude={"id"}))
        print(f"✅ Default admin user created: {default_username}")

def get_db_dependency():
    """Dependency to inject database into auth functions"""
    def _get_db(db: AsyncIOMotorDatabase):
        async def _get_current_user_with_db(credentials: HTTPAuthorizationCredentials = Depends(security)):
            return await get_current_user(credentials, db)
        return _get_current_user_with_db
    return _get_db