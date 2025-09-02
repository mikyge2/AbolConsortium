from fastapi import FastAPI, APIRouter, Depends, HTTPException, status, Query
from fastapi.security import HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from datetime import datetime, timedelta
import os
import logging
from pathlib import Path
from typing import List, Optional
from bson import ObjectId
import uuid

# Import our custom modules
from database import connect_to_mongo, close_mongo_connection, get_database
from models import *
from auth import (
    authenticate_user, 
    create_access_token, 
    get_current_user, 
    security,
    hash_password
)
from email_service import email_service

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app
app = FastAPI(title="ABOL Consortium API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Startup and shutdown events
@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

# Dependency to get current user with database
async def get_current_admin_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> AdminUser:
    db = get_database()
    return await get_current_user(credentials, db)

# Helper function to convert ObjectId to string
def convert_object_id(obj):
    if isinstance(obj, dict):
        for key, value in obj.items():
            if isinstance(value, ObjectId):
                obj[key] = str(value)
            elif isinstance(value, list):
                obj[key] = [convert_object_id(item) if isinstance(item, dict) else str(item) if isinstance(item, ObjectId) else item for item in value]
            elif isinstance(value, dict):
                obj[key] = convert_object_id(value)
    return obj

# ==================== AUTHENTICATION ROUTES ====================

@api_router.post("/auth/login", response_model=dict)
async def login(user_credentials: AdminUserLogin):
    """Admin login endpoint"""
    db = get_database()
    user = await authenticate_user(db, user_credentials.username, user_credentials.password)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Update last login
    await db.admin_users.update_one(
        {"_id": user.id},
        {"$set": {"last_login": datetime.utcnow(), "updated_at": datetime.utcnow()}}
    )
    
    access_token_expires = timedelta(hours=24)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": str(user.id),
            "username": user.username,
            "email": user.email,
            "name": user.name,
            "role": user.role
        }
    }

@api_router.get("/auth/verify")
async def verify_token(current_user: AdminUser = Depends(get_current_admin_user)):
    """Verify JWT token"""
    return {
        "valid": True,
        "user": {
            "id": str(current_user.id),
            "username": current_user.username,
            "email": current_user.email,
            "name": current_user.name,
            "role": current_user.role
        }
    }

# ==================== BLOG ROUTES ====================

@api_router.get("/blog", response_model=List[dict])
async def get_blog_posts(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    category: Optional[str] = None,
    search: Optional[str] = None,
    published: bool = True
):
    """Get blog posts with pagination, filtering, and search"""
    db = get_database()
    
    # Build query
    query = {"published": published} if published else {}
    
    if category and category != "all":
        query["category"] = category
    
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"excerpt": {"$regex": search, "$options": "i"}},
            {"tags": {"$in": [search]}}
        ]
    
    # Get posts with pagination
    cursor = db.blog_posts.find(query).sort("date", -1).skip(skip).limit(limit)
    posts = await cursor.to_list(length=limit)
    
    # Convert ObjectIds and format dates
    formatted_posts = []
    for post in posts:
        post = convert_object_id(post)
        post["id"] = post.pop("_id")
        post["date"] = post["date"].isoformat() if isinstance(post["date"], datetime) else post["date"]
        formatted_posts.append(post)
    
    return formatted_posts

@api_router.get("/blog/categories", response_model=List[str])
async def get_blog_categories():
    """Get all blog categories"""
    db = get_database()
    
    pipeline = [
        {"$group": {"_id": "$category"}},
        {"$sort": {"_id": 1}}
    ]
    
    result = await db.blog_posts.aggregate(pipeline).to_list(length=None)
    categories = [item["_id"] for item in result if item["_id"]]
    
    return categories

@api_router.get("/blog/{post_id}", response_model=dict)
async def get_blog_post(post_id: str):
    """Get single blog post by ID"""
    db = get_database()
    
    try:
        post = await db.blog_posts.find_one({"_id": ObjectId(post_id)})
        if not post:
            raise HTTPException(status_code=404, detail="Blog post not found")
        
        post = convert_object_id(post)
        post["id"] = post.pop("_id")
        post["date"] = post["date"].isoformat() if isinstance(post["date"], datetime) else post["date"]
        
        return post
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid post ID")

@api_router.post("/blog", response_model=dict)
async def create_blog_post(
    post_data: BlogPostCreate,
    current_user: AdminUser = Depends(get_current_admin_user)
):
    """Create new blog post (admin only)"""
    db = get_database()
    
    post_dict = post_data.dict()
    post_dict["created_at"] = datetime.utcnow()
    post_dict["updated_at"] = datetime.utcnow()
    post_dict["comments"] = []
    
    result = await db.blog_posts.insert_one(post_dict)
    
    # Return the created post
    created_post = await db.blog_posts.find_one({"_id": result.inserted_id})
    created_post = convert_object_id(created_post)
    created_post["id"] = created_post.pop("_id")
    
    return created_post

@api_router.post("/blog/{post_id}/comments", response_model=dict)
async def add_blog_comment(post_id: str, comment_data: CommentCreate):
    """Add comment to blog post"""
    db = get_database()
    
    try:
        # Check if post exists
        post = await db.blog_posts.find_one({"_id": ObjectId(post_id)})
        if not post:
            raise HTTPException(status_code=404, detail="Blog post not found")
        
        # Create comment
        comment = {
            "id": str(uuid.uuid4()),
            "author": comment_data.author,
            "content": comment_data.content,
            "date": datetime.utcnow(),
            "approved": True
        }
        
        # Add comment to post
        await db.blog_posts.update_one(
            {"_id": ObjectId(post_id)},
            {"$push": {"comments": comment}}
        )
        
        # Send email notification
        try:
            await email_service.send_blog_comment_notification(post["title"], comment)
        except Exception as e:
            logger.error(f"Failed to send comment notification: {e}")
        
        return {"message": "Comment added successfully", "comment": comment}
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid post ID")

# ==================== CONTACT ROUTES ====================

@api_router.post("/contact", response_model=dict)
async def submit_contact_form(contact_data: ContactSubmissionCreate):
    """Submit contact form"""
    db = get_database()
    
    # Create contact submission
    submission_dict = contact_data.dict()
    submission_dict["status"] = "new"
    submission_dict["email_sent"] = False
    submission_dict["created_at"] = datetime.utcnow()
    submission_dict["updated_at"] = datetime.utcnow()
    
    result = await db.contact_submissions.insert_one(submission_dict)
    
    # Send email notification
    try:
        success, message = await email_service.send_contact_notification(submission_dict)
        await db.contact_submissions.update_one(
            {"_id": result.inserted_id},
            {
                "$set": {
                    "email_sent": success,
                    "email_error": message if not success else None
                }
            }
        )
    except Exception as e:
        logger.error(f"Failed to send contact notification: {e}")
    
    return {"message": "Contact form submitted successfully"}

@api_router.get("/contact", response_model=List[dict])
async def get_contact_submissions(
    current_user: AdminUser = Depends(get_current_admin_user),
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100)
):
    """Get contact submissions (admin only)"""
    db = get_database()
    
    cursor = db.contact_submissions.find({}).sort("created_at", -1).skip(skip).limit(limit)
    submissions = await cursor.to_list(length=limit)
    
    # Format submissions
    formatted_submissions = []
    for submission in submissions:
        submission = convert_object_id(submission)
        submission["id"] = submission.pop("_id")
        submission["date"] = submission["created_at"].isoformat() if isinstance(submission["created_at"], datetime) else submission["created_at"]
        formatted_submissions.append(submission)
    
    return formatted_submissions

@api_router.put("/contact/{submission_id}/status", response_model=dict)
async def update_contact_status(
    submission_id: str,
    status: str,
    current_user: AdminUser = Depends(get_current_admin_user)
):
    """Update contact submission status (admin only)"""
    db = get_database()
    
    if status not in ["new", "read"]:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    try:
        result = await db.contact_submissions.update_one(
            {"_id": ObjectId(submission_id)},
            {"$set": {"status": status, "updated_at": datetime.utcnow()}}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Contact submission not found")
        
        return {"message": "Status updated successfully"}
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid submission ID")

# ==================== TEAM ROUTES ====================

@api_router.get("/team", response_model=List[dict])
async def get_team_members():
    """Get all team members"""
    db = get_database()
    
    cursor = db.team_members.find({"is_active": True}).sort("order", 1)
    members = await cursor.to_list(length=None)
    
    # Format members
    formatted_members = []
    for member in members:
        member = convert_object_id(member)
        member["id"] = member.pop("_id")
        formatted_members.append(member)
    
    return formatted_members

# ==================== SERVICES ROUTES ====================

@api_router.get("/services", response_model=List[dict])
async def get_services():
    """Get all services"""
    db = get_database()
    
    cursor = db.services.find({"is_active": True}).sort("order", 1)
    services = await cursor.to_list(length=None)
    
    # Format services
    formatted_services = []
    for service in services:
        service = convert_object_id(service)
        service["id"] = service.pop("_id")
        formatted_services.append(service)
    
    return formatted_services

# ==================== ADMIN DASHBOARD ROUTES ====================

@api_router.get("/admin/stats", response_model=dict)
async def get_dashboard_stats(current_user: AdminUser = Depends(get_current_admin_user)):
    """Get dashboard statistics (admin only)"""
    db = get_database()
    
    # Get counts
    total_blog_posts = await db.blog_posts.count_documents({})
    new_messages = await db.contact_submissions.count_documents({"status": "new"})
    total_messages = await db.contact_submissions.count_documents({})
    
    # Count blog comments
    pipeline = [
        {"$unwind": "$comments"},
        {"$count": "total_comments"}
    ]
    comment_result = await db.blog_posts.aggregate(pipeline).to_list(length=1)
    blog_comments = comment_result[0]["total_comments"] if comment_result else 0
    
    return {
        "total_blog_posts": total_blog_posts,
        "new_messages": new_messages,
        "total_messages": total_messages,
        "blog_comments": blog_comments
    }

@api_router.get("/admin/notifications", response_model=dict)
async def get_admin_notifications(current_user: AdminUser = Depends(get_current_admin_user)):
    """Get admin notifications count (admin only)"""
    db = get_database()
    
    new_messages = await db.contact_submissions.count_documents({"status": "new"})
    
    return {"new_messages": new_messages}

# ==================== ROOT ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "ABOL Consortium API", "version": "1.0.0", "status": "running"}

# Include the router in the main app
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
