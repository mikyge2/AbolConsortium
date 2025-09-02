from pydantic import BaseModel, Field, EmailStr, GetJsonSchemaHandler
from pydantic.json_schema import JsonSchemaValue
from pydantic_core import core_schema
from typing import List, Optional, Dict, Any
from datetime import datetime
from bson import ObjectId
import uuid

# Custom ObjectId type for Pydantic v2
from pydantic import GetJsonSchemaHandler
from pydantic.json_schema import JsonSchemaValue
from pydantic_core import core_schema

class PyObjectId(ObjectId):
    @classmethod
    def __get_pydantic_core_schema__(
        cls, source_type: Any,  handler: GetJsonSchemaHandler
    ) -> core_schema.CoreSchema:
        return core_schema.json_or_python_schema(
            json_schema=core_schema.str_schema(),
            python_schema=core_schema.union_schema([
                core_schema.is_instance_schema(ObjectId),
                core_schema.chain_schema([
                    core_schema.str_schema(),
                    core_schema.no_info_plain_validator_function(cls.validate),
                ])
            ]),
            serialization=core_schema.plain_serializer_function_ser_schema(
                lambda x: str(x)
            ),
        )

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid objectid")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(
        cls, _core_schema: core_schema.CoreSchema, handler: GetJsonSchemaHandler
    ) -> JsonSchemaValue:
        return {"type": "string"}

# Blog Post Models
class BlogComment(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    author: str
    date: datetime = Field(default_factory=datetime.utcnow)
    content: str
    approved: bool = True

class BlogPost(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    title: str
    excerpt: str
    content: str
    author: str
    date: datetime = Field(default_factory=datetime.utcnow)
    category: str
    tags: List[str] = []
    image: str
    published: bool = True
    comments: List[BlogComment] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class BlogPostCreate(BaseModel):
    title: str
    excerpt: str
    content: str
    author: str
    category: str
    tags: List[str] = []
    image: str
    published: bool = True

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    author: Optional[str] = None
    category: Optional[str] = None
    tags: Optional[List[str]] = None
    image: Optional[str] = None
    published: Optional[bool] = None

class CommentCreate(BaseModel):
    author: str
    content: str

# Contact Models
class ContactSubmission(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    firstName: str = Field(alias="first_name")
    lastName: str = Field(alias="last_name")
    email: EmailStr
    message: str
    status: str = "new"  # new, read
    email_sent: bool = False
    email_error: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class ContactSubmissionCreate(BaseModel):
    firstName: str
    lastName: str
    email: EmailStr
    message: str

# Team Member Models
class TeamMember(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    name: str
    position: str
    image: str
    bio: str
    expertise: List[str] = []
    education: str
    order: int = 0
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class TeamMemberCreate(BaseModel):
    name: str
    position: str
    image: str
    bio: str
    expertise: List[str] = []
    education: str
    order: int = 0

# Service Models
class Service(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    title: str
    description: str
    features: List[str] = []
    icon: str
    order: int = 0
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class ServiceCreate(BaseModel):
    title: str
    description: str
    features: List[str] = []
    icon: str
    order: int = 0

# Admin User Models
class AdminUser(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    username: str
    email: EmailStr
    name: str
    password_hash: str
    role: str = "admin"
    is_active: bool = True
    last_login: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class AdminUserCreate(BaseModel):
    username: str
    email: EmailStr
    name: str
    password: str

class AdminUserLogin(BaseModel):
    username: str
    password: str

class AdminUserResponse(BaseModel):
    id: str
    username: str
    email: str
    name: str
    role: str
    is_active: bool
    last_login: Optional[datetime] = None

# Token Models
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# Dashboard Stats
class DashboardStats(BaseModel):
    total_blog_posts: int
    new_messages: int
    total_messages: int
    blog_comments: int

# API Response Models
class BlogPostResponse(BaseModel):
    id: str
    title: str
    excerpt: str
    content: str
    author: str
    date: str
    category: str
    tags: List[str]
    image: str
    published: bool
    comments: List[Dict[str, Any]]

class ContactResponse(BaseModel):
    id: str
    firstName: str
    lastName: str
    email: str
    message: str
    status: str
    date: str

class TeamMemberResponse(BaseModel):
    id: str
    name: str
    position: str
    image: str
    bio: str
    expertise: List[str]
    education: str

class ServiceResponse(BaseModel):
    id: str
    title: str
    description: str
    features: List[str]
    icon: str