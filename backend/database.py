from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from .models import *
from .auth import create_default_admin
import os
import logging

logger = logging.getLogger(__name__)

class Database:
    client: AsyncIOMotorClient = None
    database: AsyncIOMotorDatabase = None

db = Database()

async def connect_to_mongo():
    """Create database connection"""
    try:
        mongo_url = os.environ['MONGO_URL']
        db_name = os.environ['DB_NAME']
        
        db.client = AsyncIOMotorClient(mongo_url)
        db.database = db.client[db_name]
        
        # Test connection
        await db.database.command("ping")
        logger.info(f"✅ Connected to MongoDB: {db_name}")
        
        # Create indexes
        await create_indexes()
        
        # Initialize default data
        await initialize_default_data()
        
    except Exception as e:
        logger.error(f"❌ Failed to connect to MongoDB: {e}")
        raise

async def close_mongo_connection():
    """Close database connection"""
    if db.client:
        db.client.close()
        logger.info("✅ MongoDB connection closed")

async def create_indexes():
    """Create database indexes for better performance"""
    try:
        # Blog posts indexes
        await db.database.blog_posts.create_index("title")
        await db.database.blog_posts.create_index("category")
        await db.database.blog_posts.create_index("published")
        await db.database.blog_posts.create_index("date")
        
        # Contact submissions indexes
        await db.database.contact_submissions.create_index("status")
        await db.database.contact_submissions.create_index("created_at")
        await db.database.contact_submissions.create_index("email")
        
        # Admin users indexes
        await db.database.admin_users.create_index("username", unique=True)
        await db.database.admin_users.create_index("email", unique=True)
        
        # Team members indexes
        await db.database.team_members.create_index("order")
        await db.database.team_members.create_index("is_active")
        
        # Services indexes
        await db.database.services.create_index("order")
        await db.database.services.create_index("is_active")
        
        logger.info("✅ Database indexes created")
        
    except Exception as e:
        logger.error(f"❌ Failed to create indexes: {e}")

async def initialize_default_data():
    """Initialize database with default data"""
    try:
        # Create default admin user
        await create_default_admin(db.database)
        
        # Check if we need to seed initial data
        blog_count = await db.database.blog_posts.count_documents({})
        team_count = await db.database.team_members.count_documents({})
        service_count = await db.database.services.count_documents({})
        
        if blog_count == 0:
            await seed_blog_posts()
        
        if team_count == 0:
            await seed_team_members()
            
        if service_count == 0:
            await seed_services()
        
        logger.info("✅ Default data initialized")
        
    except Exception as e:
        logger.error(f"❌ Failed to initialize default data: {e}")

async def seed_blog_posts():
    """Seed initial blog posts"""
    blog_posts = [
        {
            "title": "Transforming Manufacturing Efficiency in Ethiopia",
            "excerpt": "How ABOL Consortium helped a textile company increase productivity by 40% through strategic operational improvements.",
            "content": "Manufacturing businesses in Ethiopia face unique challenges, from supply chain disruptions to operational inefficiencies. Our recent case study with a leading textile manufacturer demonstrates the power of systematic approach to business transformation. Through comprehensive gap analysis and process optimization, we identified key bottlenecks that were limiting productivity. Our team implemented targeted solutions including workflow restructuring, quality management systems, and employee training programs. The results were remarkable - a 40% increase in productivity within six months, improved product quality, and significant cost savings. This transformation not only improved the bottom line but also secured jobs for hundreds of employees and their families.",
            "author": "Engineer Getu Kebede",
            "date": datetime(2024, 1, 15),
            "category": "Manufacturing",
            "tags": ["Operations", "Efficiency", "Case Study"],
            "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=400&fit=crop",
            "published": True,
            "comments": [
                {
                    "id": "1",
                    "author": "Meseret Haile",
                    "date": datetime(2024, 1, 16),
                    "content": "Great insights! This really helped our small manufacturing business.",
                    "approved": True
                }
            ]
        },
        {
            "title": "Leadership Development in African Business Context",
            "excerpt": "Understanding the unique leadership challenges and opportunities in Ethiopian business environment.",
            "content": "Leadership in the African context requires understanding cultural nuances, traditional business practices, and modern management techniques. Ethiopian businesses face unique challenges that require culturally sensitive leadership approaches. Our leadership development programs focus on building authentic leaders who can navigate both traditional and modern business environments. We emphasize servant leadership, community impact, and sustainable business practices that benefit not just the organization but the entire community.",
            "author": "Dr. Almaz Tesfaye",
            "date": datetime(2024, 1, 10),
            "category": "Leadership",
            "tags": ["Leadership", "Training", "Culture"],
            "image": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
            "published": True,
            "comments": []
        },
        {
            "title": "Financial Management for Growing Businesses",
            "excerpt": "Essential financial strategies every Ethiopian business owner should know to ensure sustainable growth.",
            "content": "Cash flow management remains one of the biggest challenges for growing businesses in Ethiopia. Our comprehensive approach to financial management includes cash flow forecasting, cost optimization, pricing strategies, and investment planning. We help businesses build robust financial systems that support sustainable growth while managing risks effectively. Our clients have seen significant improvements in profitability and financial stability through our proven methodologies.",
            "author": "CPA Dawit Mulugeta",
            "date": datetime(2024, 1, 5),
            "category": "Finance",
            "tags": ["Finance", "Cash Flow", "Growth"],
            "image": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop",
            "published": True,
            "comments": [
                {
                    "id": "2",
                    "author": "Bethlehem Girma",
                    "date": datetime(2024, 1, 6),
                    "content": "This article saved our business from cash flow crisis. Thank you!",
                    "approved": True
                }
            ]
        }
    ]
    
    await db.database.blog_posts.insert_many(blog_posts)
    logger.info("✅ Blog posts seeded")

async def seed_team_members():
    """Seed initial team members"""
    team_members = [
        {
            "name": "Engineer Getu Kebede",
            "position": "Founder & CEO",
            "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop",
            "bio": "Engineer Getu Kebede is the visionary founder of ABOL Consortium. With over 20 years of experience in manufacturing and business operations, he has dedicated his career to healing ailing businesses across Ethiopia. His philosophy of 'saving families through business healing' drives every initiative at ABOL.",
            "expertise": ["Business Strategy", "Operations Management", "Leadership Development"],
            "education": "MSc in Industrial Engineering, BSc in Mechanical Engineering",
            "order": 1,
            "is_active": True
        },
        {
            "name": "Dr. Almaz Tesfaye",
            "position": "Head of Training & Development",
            "image": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop",
            "bio": "Dr. Almaz brings a wealth of knowledge in organizational psychology and leadership development. She specializes in creating culturally relevant training programs that resonate with Ethiopian business leaders.",
            "expertise": ["Leadership Training", "Organizational Development", "Mini-MBA Programs"],
            "education": "PhD in Organizational Psychology, MBA in Human Resources",
            "order": 2,
            "is_active": True
        },
        {
            "name": "CPA Dawit Mulugeta",
            "position": "Financial Advisory Director",
            "image": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop",
            "bio": "Dawit is a certified public accountant with extensive experience in financial restructuring and cost management. He has helped numerous businesses optimize their financial operations and achieve sustainable profitability.",
            "expertise": ["Financial Analysis", "Cost Management", "Investment Advisory"],
            "education": "CPA, MSc in Finance, BSc in Accounting",
            "order": 3,
            "is_active": True
        }
    ]
    
    await db.database.team_members.insert_many(team_members)
    logger.info("✅ Team members seeded")

async def seed_services():
    """Seed initial services"""
    services = [
        {
            "title": "Business Strategy & Operations Management",
            "description": "Comprehensive analysis and optimization of your business operations",
            "features": [
                "Gap analysis and process mapping",
                "Operational efficiency improvement",
                "Supply chain optimization",
                "Quality management systems",
                "Performance measurement frameworks"
            ],
            "icon": "TrendingUp",
            "order": 1,
            "is_active": True
        },
        {
            "title": "Financial & Cost Management",
            "description": "Strategic financial planning and cost optimization solutions",
            "features": [
                "Cash flow management",
                "Pricing strategy development",
                "Profitability analysis",
                "Budget planning and control",
                "Financial restructuring"
            ],
            "icon": "DollarSign",
            "order": 2,
            "is_active": True
        },
        {
            "title": "Executive Training & Leadership Development",
            "description": "Comprehensive leadership programs tailored for Ethiopian businesses",
            "features": [
                "Mini-MBA programs",
                "Leadership coaching",
                "Sales training workshops",
                "Team building exercises",
                "Change management training"
            ],
            "icon": "Users",
            "order": 3,
            "is_active": True
        },
        {
            "title": "Brand Building & Market Expansion",
            "description": "Strategic brand development and market penetration strategies",
            "features": [
                "Market research and analysis",
                "Brand positioning strategies",
                "Customer acquisition programs",
                "Digital marketing solutions",
                "Competitive analysis"
            ],
            "icon": "Target",
            "order": 4,
            "is_active": True
        },
        {
            "title": "Business Advisory & Investment Support",
            "description": "Expert guidance for business growth and investment opportunities",
            "features": [
                "Feasibility studies",
                "Investment structuring",
                "BPO services",
                "Business plan development",
                "Due diligence support"
            ],
            "icon": "Briefcase",
            "order": 5,
            "is_active": True
        }
    ]
    
    await db.database.services.insert_many(services)
    logger.info("✅ Services seeded")

def get_database() -> AsyncIOMotorDatabase:
    """Get database instance"""
    return db.database