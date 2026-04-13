from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import asyncio
import resend


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Load email configuration
RESEND_API_KEY = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
RECIPIENT_EMAIL = os.environ.get('RECIPIENT_EMAIL', '')

# Initialize Resend
if RESEND_API_KEY:
    resend.api_key = RESEND_API_KEY

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactFormSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    company: Optional[str] = None
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactFormCreate(BaseModel):
    name: str
    company: Optional[str] = None
    email: EmailStr
    phone: Optional[str] = None
    subject: str
    message: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks

@api_router.post("/contact", response_model=ContactFormSubmission)
async def submit_contact_form(input: ContactFormCreate):
    """
    Submit contact form - saves to database and sends email notification
    """
    try:
        # Create contact submission object
        contact_dict = input.model_dump()
        contact_obj = ContactFormSubmission(**contact_dict)
        
        # Save to MongoDB
        doc = contact_obj.model_dump()
        doc['timestamp'] = doc['timestamp'].isoformat()
        await db.contact_submissions.insert_one(doc)
        
        # Send email notification (async, non-blocking)
        if RESEND_API_KEY and RECIPIENT_EMAIL:
            email_html = f"""
            <!DOCTYPE html>
            <html>
            <body style="margin: 0; padding: 20px; font-family: Arial, sans-serif; background-color: #121212;">
                <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto;">
                    <tr>
                        <td style="background-color: #1a1a1a; border: 2px solid #ff9f00; padding: 30px;">
                            <!-- Header -->
                            <div style="color: #ff9f00; font-size: 24px; font-weight: bold; margin-bottom: 20px; border-bottom: 2px solid #ff9f00; padding-bottom: 10px;">
                                🔧 New Contact Form Submission
                            </div>
                            
                            <div style="color: #ffffff; font-size: 18px; margin-bottom: 25px;">
                                Consummate Consulting
                            </div>
                            
                            <!-- Name -->
                            <div style="margin-bottom: 20px;">
                                <div style="color: #ff9f00; font-weight: bold; font-size: 14px; text-transform: uppercase; margin-bottom: 5px;">
                                    Name:
                                </div>
                                <div style="color: #e0e0e0; font-size: 16px;">
                                    {contact_obj.name}
                                </div>
                            </div>
                            
                            {f'''
                            <!-- Company -->
                            <div style="margin-bottom: 20px;">
                                <div style="color: #ff9f00; font-weight: bold; font-size: 14px; text-transform: uppercase; margin-bottom: 5px;">
                                    Company:
                                </div>
                                <div style="color: #e0e0e0; font-size: 16px;">
                                    {contact_obj.company}
                                </div>
                            </div>
                            ''' if contact_obj.company else ''}
                            
                            <!-- Email -->
                            <div style="margin-bottom: 20px;">
                                <div style="color: #ff9f00; font-weight: bold; font-size: 14px; text-transform: uppercase; margin-bottom: 5px;">
                                    Email:
                                </div>
                                <div style="color: #e0e0e0; font-size: 16px;">
                                    <a href="mailto:{contact_obj.email}" style="color: #ff9f00; text-decoration: none;">
                                        {contact_obj.email}
                                    </a>
                                </div>
                            </div>
                            
                            {f'''
                            <!-- Phone -->
                            <div style="margin-bottom: 20px;">
                                <div style="color: #ff9f00; font-weight: bold; font-size: 14px; text-transform: uppercase; margin-bottom: 5px;">
                                    Phone:
                                </div>
                                <div style="color: #e0e0e0; font-size: 16px;">
                                    <a href="tel:{contact_obj.phone}" style="color: #ff9f00; text-decoration: none;">
                                        {contact_obj.phone}
                                    </a>
                                </div>
                            </div>
                            ''' if contact_obj.phone else ''}
                            
                            <!-- Subject -->
                            <div style="margin-bottom: 20px;">
                                <div style="color: #ff9f00; font-weight: bold; font-size: 14px; text-transform: uppercase; margin-bottom: 5px;">
                                    Subject:
                                </div>
                                <div style="color: #e0e0e0; font-size: 16px;">
                                    {contact_obj.subject}
                                </div>
                            </div>
                            
                            <!-- Message -->
                            <div style="margin-bottom: 20px;">
                                <div style="color: #ff9f00; font-weight: bold; font-size: 14px; text-transform: uppercase; margin-bottom: 5px;">
                                    Message:
                                </div>
                                <div style="background-color: #121212; padding: 15px; border-left: 3px solid #ff9f00; margin-top: 10px; color: #e0e0e0; font-size: 16px; line-height: 1.6;">
                                    {contact_obj.message}
                                </div>
                            </div>
                            
                            <!-- Timestamp -->
                            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #333; color: #888; font-size: 12px;">
                                Submitted: {contact_obj.timestamp.strftime('%Y-%m-%d at %H:%M:%S UTC')}
                            </div>
                        </td>
                    </tr>
                </table>
            </body>
            </html>
            """
            
            email_params = {
                "from": SENDER_EMAIL,
                "to": [RECIPIENT_EMAIL],
                "subject": f"New Contact Form: {contact_obj.subject}",
                "html": email_html
            }
            
            try:
                # Send email in background thread (non-blocking)
                await asyncio.to_thread(resend.Emails.send, email_params)
                logger.info(f"Contact form email sent to {RECIPIENT_EMAIL}")
            except Exception as email_error:
                logger.error(f"Failed to send email notification: {str(email_error)}")
                # Don't fail the request if email fails - form is still saved to DB
        
        return contact_obj
        
    except Exception as e:
        logger.error(f"Failed to process contact form: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to submit contact form: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()