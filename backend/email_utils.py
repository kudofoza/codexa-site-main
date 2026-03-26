import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
import logging

logger = logging.getLogger(__name__)

# Email configuration
SMTP_HOST = os.environ.get("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ.get("SMTP_USER", "")
SMTP_PASSWORD = os.environ.get("SMTP_PASSWORD", "")
FROM_EMAIL = os.environ.get("FROM_EMAIL", "noreply@codexa.com")
TO_EMAIL = os.environ.get("TO_EMAIL", "ponikarchukdaria@email.com")


async def send_contact_email(name: str, email: str, subject: str, message: str):
    """Send contact form submission email"""
    try:
        # Skip if SMTP not configured
        if not SMTP_USER or not SMTP_PASSWORD:
            logger.warning("SMTP not configured. Email not sent.")
            return False

        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"Codexa Contact Form: {subject}"
        msg["From"] = FROM_EMAIL
        msg["To"] = TO_EMAIL

        # Format message for HTML
        message_formatted = message.replace('\n', '<br>')

        # HTML email body
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%); padding: 30px; text-align: center;">
                    <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
                </div>
                <div style="padding: 30px; background: #f9fafb;">
                    <h2 style="color: #1a1a1a; margin-bottom: 20px;">Contact Details</h2>
                    <table style="width: 100%; border-collapse: collapse;">
                        <tr>
                            <td style="padding: 10px; background: white; border: 1px solid #e5e7eb; font-weight: bold;">Name:</td>
                            <td style="padding: 10px; background: white; border: 1px solid #e5e7eb;">{name}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; background: white; border: 1px solid #e5e7eb; font-weight: bold;">Email:</td>
                            <td style="padding: 10px; background: white; border: 1px solid #e5e7eb;">{email}</td>
                        </tr>
                        <tr>
                            <td style="padding: 10px; background: white; border: 1px solid #e5e7eb; font-weight: bold;">Subject:</td>
                            <td style="padding: 10px; background: white; border: 1px solid #e5e7eb;">{subject}</td>
                        </tr>
                    </table>
                    <h3 style="color: #1a1a1a; margin-top: 30px; margin-bottom: 15px;">Message:</h3>
                    <div style="background: white; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px; line-height: 1.6;">
                        {message_formatted}
                    </div>
                </div>
                <div style="padding: 20px; text-align: center; background: #1a1a1a; color: #9ca3af;">
                    <p style="margin: 0;">Codexa - Premium Digital Solutions</p>
                </div>
            </body>
        </html>
        """

        part = MIMEText(html_content, "html")
        msg.attach(part)

        # Send email
        await aiosmtplib.send(
            msg,
            hostname=SMTP_HOST,
            port=SMTP_PORT,
            start_tls=True,
            username=SMTP_USER,
            password=SMTP_PASSWORD,
        )

        logger.info(f"Contact email sent successfully to {TO_EMAIL}")
        return True

    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")
        return False
