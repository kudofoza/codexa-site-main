from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
import os
import logging
from pathlib import Path
from models import (
    Portfolio, PortfolioCreate, PortfolioUpdate,
    Product, ProductCreate, ProductUpdate,
    ContactMessage, ContactMessageCreate,
    Admin, AdminCreate, AdminLogin, AdminResponse, Token
)
from auth import hash_password, verify_password, create_access_token, get_current_admin
from email_utils import send_contact_email
from typing import List

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Create API router
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# ===== CONTACT FORM ENDPOINT =====
@api_router.post("/contact", response_model=ContactMessage)
async def submit_contact_form(contact: ContactMessageCreate):
    """Submit contact form and send email notification"""
    try:
        # Create contact message object
        contact_dict = contact.dict()
        contact_obj = ContactMessage(**contact_dict)
        
        # Save to database
        await db.contacts.insert_one(contact_obj.dict())
        
        # Send email notification
        await send_contact_email(
            name=contact.name,
            email=contact.email,
            subject=contact.subject,
            message=contact.message
        )
        
        logger.info(f"Contact form submitted by {contact.name} ({contact.email})")
        return contact_obj
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")


# ===== PORTFOLIO ENDPOINTS =====
@api_router.get("/portfolio", response_model=List[Portfolio])
async def get_portfolio(category: str = None):
    """Get all portfolio items, optionally filtered by category"""
    try:
        query = {}
        if category and category != "All":
            query["category"] = category
        
        portfolio_items = await db.portfolio.find(query).sort("created_at", -1).to_list(100)
        return [Portfolio(**item) for item in portfolio_items]
    except Exception as e:
        logger.error(f"Error fetching portfolio: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch portfolio")


@api_router.post("/portfolio", response_model=Portfolio)
async def create_portfolio(portfolio: PortfolioCreate, admin_id: str = Depends(get_current_admin)):
    """Create new portfolio item (admin only)"""
    try:
        portfolio_dict = portfolio.dict()
        portfolio_obj = Portfolio(**portfolio_dict)
        await db.portfolio.insert_one(portfolio_obj.dict())
        logger.info(f"Portfolio item created: {portfolio.title}")
        return portfolio_obj
    except Exception as e:
        logger.error(f"Error creating portfolio: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to create portfolio item")


@api_router.put("/portfolio/{portfolio_id}", response_model=Portfolio)
async def update_portfolio(portfolio_id: str, portfolio: PortfolioUpdate, admin_id: str = Depends(get_current_admin)):
    """Update portfolio item (admin only)"""
    try:
        update_data = {k: v for k, v in portfolio.dict().items() if v is not None}
        if not update_data:
            raise HTTPException(status_code=400, detail="No update data provided")
        
        from datetime import datetime
        update_data["updated_at"] = datetime.utcnow()
        
        result = await db.portfolio.update_one(
            {"id": portfolio_id},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Portfolio item not found")
        
        updated_item = await db.portfolio.find_one({"id": portfolio_id})
        logger.info(f"Portfolio item updated: {portfolio_id}")
        return Portfolio(**updated_item)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating portfolio: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to update portfolio item")


@api_router.delete("/portfolio/{portfolio_id}")
async def delete_portfolio(portfolio_id: str, admin_id: str = Depends(get_current_admin)):
    """Delete portfolio item (admin only)"""
    try:
        result = await db.portfolio.delete_one({"id": portfolio_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Portfolio item not found")
        logger.info(f"Portfolio item deleted: {portfolio_id}")
        return {"message": "Portfolio item deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting portfolio: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to delete portfolio item")


# ===== PRODUCTS ENDPOINTS =====
@api_router.get("/products", response_model=List[Product])
async def get_products():
    """Get all products"""
    try:
        products = await db.products.find().sort("created_at", -1).to_list(100)
        return [Product(**product) for product in products]
    except Exception as e:
        logger.error(f"Error fetching products: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch products")


@api_router.post("/products", response_model=Product)
async def create_product(product: ProductCreate, admin_id: str = Depends(get_current_admin)):
    """Create new product (admin only)"""
    try:
        product_dict = product.dict()
        product_obj = Product(**product_dict)
        await db.products.insert_one(product_obj.dict())
        logger.info(f"Product created: {product.title}")
        return product_obj
    except Exception as e:
        logger.error(f"Error creating product: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to create product")


@api_router.put("/products/{product_id}", response_model=Product)
async def update_product(product_id: str, product: ProductUpdate, admin_id: str = Depends(get_current_admin)):
    """Update product (admin only)"""
    try:
        update_data = {k: v for k, v in product.dict().items() if v is not None}
        if not update_data:
            raise HTTPException(status_code=400, detail="No update data provided")
        
        from datetime import datetime
        update_data["updated_at"] = datetime.utcnow()
        
        result = await db.products.update_one(
            {"id": product_id},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            raise HTTPException(status_code=404, detail="Product not found")
        
        updated_product = await db.products.find_one({"id": product_id})
        logger.info(f"Product updated: {product_id}")
        return Product(**updated_product)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating product: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to update product")


@api_router.delete("/products/{product_id}")
async def delete_product(product_id: str, admin_id: str = Depends(get_current_admin)):
    """Delete product (admin only)"""
    try:
        result = await db.products.delete_one({"id": product_id})
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Product not found")
        logger.info(f"Product deleted: {product_id}")
        return {"message": "Product deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting product: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to delete product")


# ===== ADMIN AUTH ENDPOINTS =====
@api_router.post("/admin/register", response_model=AdminResponse)
async def register_admin(admin: AdminCreate):
    """Register new admin (first time only)"""
    try:
        # Check if admin already exists
        existing_admin = await db.admins.find_one({"username": admin.username})
        if existing_admin:
            raise HTTPException(status_code=400, detail="Admin already exists")
        
        # Hash password
        password_hash = hash_password(admin.password)
        
        # Create admin
        admin_dict = {
            "username": admin.username,
            "email": admin.email,
            "password_hash": password_hash
        }
        admin_obj = Admin(**admin_dict)
        await db.admins.insert_one(admin_obj.dict())
        
        logger.info(f"Admin registered: {admin.username}")
        return AdminResponse(id=admin_obj.id, username=admin_obj.username, email=admin_obj.email)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error registering admin: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to register admin")


@api_router.post("/admin/login", response_model=Token)
async def login_admin(credentials: AdminLogin):
    """Admin login"""
    try:
        # Find admin
        admin = await db.admins.find_one({"username": credentials.username})
        if not admin:
            raise HTTPException(status_code=401, detail="Invalid credentials")
        
        # Verify password
        if not verify_password(credentials.password, admin["password_hash"]):
            raise HTTPException(status_code=401, detail="Invalid credentials")
        
        # Create access token
        access_token = create_access_token({"sub": admin["id"]})
        
        logger.info(f"Admin logged in: {credentials.username}")
        return Token(access_token=access_token)
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error logging in admin: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to login")


@api_router.get("/admin/verify", response_model=AdminResponse)
async def verify_admin(admin_id: str = Depends(get_current_admin)):
    """Verify admin token and get admin info"""
    try:
        admin = await db.admins.find_one({"id": admin_id})
        if not admin:
            raise HTTPException(status_code=404, detail="Admin not found")
        return AdminResponse(id=admin["id"], username=admin["username"], email=admin["email"])
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error verifying admin: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to verify admin")


@api_router.get("/admin/contacts", response_model=List[ContactMessage])
async def get_contacts(admin_id: str = Depends(get_current_admin)):
    """Get all contact messages (admin only)"""
    try:
        contacts = await db.contacts.find().sort("created_at", -1).to_list(100)
        return [ContactMessage(**contact) for contact in contacts]
    except Exception as e:
        logger.error(f"Error fetching contacts: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to fetch contacts")


# Health check
@api_router.get("/")
async def root():
    return {"message": "Codexa API is running", "status": "healthy"}


# Include router
app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
