from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid


# Service Models
class Service(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    icon: str  # Lucide icon name
    results: str
    features: List[str]
    process: List[str]
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class ServiceCreate(BaseModel):
    title: str
    description: str
    icon: str
    results: str
    features: List[str]
    process: List[str]


class ServiceUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    icon: Optional[str] = None
    results: Optional[str] = None
    features: Optional[List[str]] = None
    process: Optional[List[str]] = None


# Portfolio Models
class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    category: str  # "Web Development", "App Development", "Telegram Bot"
    description: str
    outcome: str
    image: str  # URL
    tech: List[str]
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class PortfolioCreate(BaseModel):
    title: str
    category: str
    description: str
    outcome: str
    image: str
    tech: List[str]


class PortfolioUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    outcome: Optional[str] = None
    image: Optional[str] = None
    tech: Optional[List[str]] = None


# Product Models
class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    problem: str
    solution: str
    monetization: str
    price: int
    tech: List[str]
    popular: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class ProductCreate(BaseModel):
    title: str
    description: str
    problem: str
    solution: str
    monetization: str
    price: int
    tech: List[str]
    popular: bool = False


class ProductUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    problem: Optional[str] = None
    solution: Optional[str] = None
    monetization: Optional[str] = None
    price: Optional[int] = None
    tech: Optional[List[str]] = None
    popular: Optional[bool] = None


# Contact Models
class ContactMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    subject: str
    message: str
    status: str = "new"  # new, read, archived
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str


# Admin Models
class Admin(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    email: EmailStr
    password_hash: str
    created_at: datetime = Field(default_factory=datetime.utcnow)


class AdminCreate(BaseModel):
    username: str
    email: EmailStr
    password: str


class AdminLogin(BaseModel):
    username: str
    password: str


class AdminResponse(BaseModel):
    id: str
    username: str
    email: EmailStr


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
