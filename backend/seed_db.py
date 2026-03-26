import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]


portfolio_data = [
    {
        "id": "1",
        "title": "E-commerce Platform",
        "category": "Web Development",
        "description": "Full-featured online store with payment integration, inventory management, and analytics dashboard.",
        "outcome": "Processed $250K in first 3 months",
        "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        "tech": ["React", "Node.js", "Stripe", "MongoDB"]
    },
    {
        "id": "2",
        "title": "Fitness Tracking App",
        "category": "App Development",
        "description": "Cross-platform mobile app for workout tracking, meal planning, and progress analytics.",
        "outcome": "15K+ active users, 4.8★ rating",
        "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
        "tech": ["React Native", "Firebase", "Python"]
    },
    {
        "id": "3",
        "title": "Customer Support Bot",
        "category": "Telegram Bot",
        "description": "Automated support system handling FAQs, payments, and ticket routing for SaaS company.",
        "outcome": "Reduced support costs by 60%",
        "image": "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&q=80",
        "tech": ["Python", "Telegram API", "AI/ML"]
    },
    {
        "id": "4",
        "title": "Real Estate Portal",
        "category": "Web Development",
        "description": "Property listing platform with advanced search, virtual tours, and agent dashboard.",
        "outcome": "200+ properties sold in first year",
        "image": "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
        "tech": ["Next.js", "PostgreSQL", "AWS"]
    },
    {
        "id": "5",
        "title": "Crypto Portfolio Tracker",
        "category": "App Development",
        "description": "Real-time portfolio tracking with alerts, news, and advanced charting capabilities.",
        "outcome": "50K+ downloads, featured by Product Hunt",
        "image": "https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=800&q=80",
        "tech": ["Flutter", "WebSocket", "Redis"]
    },
    {
        "id": "6",
        "title": "Marketing Automation Bot",
        "category": "Telegram Bot",
        "description": "Lead generation and nurturing system with CRM integration and analytics.",
        "outcome": "Generated 500+ qualified leads/month",
        "image": "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80",
        "tech": ["Node.js", "Telegram API", "HubSpot"]
    }
]

products_data = [
    {
        "id": "1",
        "title": "SaaS Starter Kit",
        "description": "Complete SaaS boilerplate with authentication, payments, admin dashboard, and email system.",
        "problem": "Building SaaS infrastructure from scratch takes 3-6 months",
        "solution": "Launch-ready foundation in 1 day",
        "monetization": "Subscription-based business model included",
        "price": 299,
        "tech": ["React", "Node.js", "Stripe", "PostgreSQL"],
        "popular": True
    },
    {
        "id": "2",
        "title": "E-commerce Template",
        "description": "Modern online store with product management, cart, checkout, and order tracking.",
        "problem": "Custom e-commerce development costs $10K-50K",
        "solution": "Professional store for a fraction of the cost",
        "monetization": "Sell products immediately, integrated payments",
        "price": 199,
        "tech": ["Next.js", "MongoDB", "Stripe"],
        "popular": False
    },
    {
        "id": "3",
        "title": "Telegram Business Bot",
        "description": "White-label bot for customer support, bookings, and payments. Fully customizable.",
        "problem": "Hiring developers for bot development costs $2K-5K",
        "solution": "Deploy your bot in hours, not weeks",
        "monetization": "Automate sales and support, reduce costs",
        "price": 149,
        "tech": ["Python", "Telegram API", "SQLite"],
        "popular": True
    },
    {
        "id": "4",
        "title": "AI Content Generator",
        "description": "Web app for generating marketing copy, blog posts, and social media content using AI.",
        "problem": "Content creation is time-consuming and expensive",
        "solution": "Generate professional content in seconds",
        "monetization": "Subscription or credit-based pricing model",
        "price": 249,
        "tech": ["React", "OpenAI API", "FastAPI"],
        "popular": False
    },
    {
        "id": "5",
        "title": "Booking System",
        "description": "Complete booking and scheduling platform for service businesses with calendar and reminders.",
        "problem": "Service businesses lose clients due to booking friction",
        "solution": "Seamless booking experience increases conversions",
        "monetization": "Charge per booking or monthly subscription",
        "price": 179,
        "tech": ["Vue.js", "Node.js", "Calendar API"],
        "popular": False
    },
    {
        "id": "6",
        "title": "Portfolio Website Template",
        "description": "Premium portfolio template for developers, designers, and creators. Dark theme, animations included.",
        "problem": "Freelancers need professional web presence",
        "solution": "Deploy your portfolio in 30 minutes",
        "monetization": "Attract high-paying clients with premium look",
        "price": 79,
        "tech": ["React", "Tailwind CSS", "Framer Motion"],
        "popular": True
    }
]


async def seed_database():
    """Seed database with initial data"""
    try:
        # Check if already seeded
        portfolio_count = await db.portfolio.count_documents({})
        products_count = await db.products.count_documents({})
        
        if portfolio_count == 0:
            print("Seeding portfolio data...")
            await db.portfolio.insert_many(portfolio_data)
            print(f"✓ Inserted {len(portfolio_data)} portfolio items")
        else:
            print(f"Portfolio already seeded ({portfolio_count} items)")
        
        if products_count == 0:
            print("Seeding products data...")
            await db.products.insert_many(products_data)
            print(f"✓ Inserted {len(products_data)} products")
        else:
            print(f"Products already seeded ({products_count} items)")
        
        print("\n✓ Database seeding complete!")
        
    except Exception as e:
        print(f"✗ Error seeding database: {str(e)}")
    finally:
        client.close()


if __name__ == "__main__":
    asyncio.run(seed_database())