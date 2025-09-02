import os
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.api_key = os.getenv("SENDGRID_API_KEY")
        self.admin_email = os.getenv("ADMIN_EMAIL", "admin@abolconsortium.com")
        self.sg = None
        
        if self.api_key and self.api_key != "your-sendgrid-api-key":
            self.sg = SendGridAPIClient(api_key=self.api_key)
        else:
            logger.warning("SendGrid API key not configured. Email notifications will be mocked.")
    
    async def send_contact_notification(self, contact_data: Dict[str, Any]) -> tuple[bool, str]:
        """Send email notification for new contact form submission"""
        try:
            subject = f"New Contact Form Submission from {contact_data['firstName']} {contact_data['lastName']}"
            
            html_content = f"""
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background-color: #052b5a; color: white; padding: 20px; text-align: center;">
                    <h1>ABOL Consortium</h1>
                    <h2>New Contact Form Submission</h2>
                </div>
                
                <div style="padding: 20px; background-color: #f9f9f9;">
                    <div style="background-color: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                        <h3 style="color: #052b5a; margin-top: 0;">Contact Details</h3>
                        
                        <p><strong>Name:</strong> {contact_data['firstName']} {contact_data['lastName']}</p>
                        <p><strong>Email:</strong> {contact_data['email']}</p>
                        <p><strong>Date:</strong> {contact_data.get('created_at', 'N/A')}</p>
                        
                        <h4 style="color: #052b5a; margin-top: 30px;">Message:</h4>
                        <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #ffc72c; border-radius: 4px;">
                            <p style="margin: 0; line-height: 1.6;">{contact_data['message']}</p>
                        </div>
                        
                        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                            <p style="color: #666; font-size: 14px; margin: 0;">
                                This message was sent through the ABOL Consortium contact form.
                                Please respond to the customer directly at: {contact_data['email']}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div style="background-color: #052b5a; color: white; padding: 15px; text-align: center; font-size: 12px;">
                    <p style="margin: 0;">© ABOL Consortium - Healing Businesses, Saving Families</p>
                </div>
            </div>
            """
            
            if self.sg:
                message = Mail(
                    from_email="noreply@abolconsortium.com",
                    to_emails=self.admin_email,
                    subject=subject,
                    html_content=html_content
                )
                
                response = self.sg.send(message)
                logger.info(f"Email sent successfully. Status code: {response.status_code}")
                return True, "Email sent successfully"
            else:
                # Mock email sending for development
                logger.info(f"Mock email sent - Subject: {subject}")
                logger.info(f"Mock email content: New contact from {contact_data['firstName']} {contact_data['lastName']}")
                return True, "Email mocked (SendGrid not configured)"
                
        except Exception as e:
            error_msg = f"Failed to send email: {str(e)}"
            logger.error(error_msg)
            return False, error_msg
    
    async def send_blog_comment_notification(self, blog_title: str, comment_data: Dict[str, Any]) -> tuple[bool, str]:
        """Send email notification for new blog comment"""
        try:
            subject = f"New Comment on Blog Post: {blog_title}"
            
            html_content = f"""
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background-color: #052b5a; color: white; padding: 20px; text-align: center;">
                    <h1>ABOL Consortium</h1>
                    <h2>New Blog Comment</h2>
                </div>
                
                <div style="padding: 20px; background-color: #f9f9f9;">
                    <div style="background-color: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                        <h3 style="color: #052b5a; margin-top: 0;">Blog Post: {blog_title}</h3>
                        
                        <p><strong>Commenter:</strong> {comment_data['author']}</p>
                        <p><strong>Date:</strong> {comment_data.get('date', 'N/A')}</p>
                        
                        <h4 style="color: #052b5a; margin-top: 30px;">Comment:</h4>
                        <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #ffc72c; border-radius: 4px;">
                            <p style="margin: 0; line-height: 1.6;">{comment_data['content']}</p>
                        </div>
                        
                        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                            <p style="color: #666; font-size: 14px; margin: 0;">
                                You can moderate this comment from your admin dashboard.
                            </p>
                        </div>
                    </div>
                </div>
                
                <div style="background-color: #052b5a; color: white; padding: 15px; text-align: center; font-size: 12px;">
                    <p style="margin: 0;">© ABOL Consortium - Healing Businesses, Saving Families</p>
                </div>
            </div>
            """
            
            if self.sg:
                message = Mail(
                    from_email="noreply@abolconsortium.com",
                    to_emails=self.admin_email,
                    subject=subject,
                    html_content=html_content
                )
                
                response = self.sg.send(message)
                logger.info(f"Blog comment email sent successfully. Status code: {response.status_code}")
                return True, "Email sent successfully"
            else:
                # Mock email sending for development
                logger.info(f"Mock email sent - Subject: {subject}")
                return True, "Email mocked (SendGrid not configured)"
                
        except Exception as e:
            error_msg = f"Failed to send blog comment email: {str(e)}"
            logger.error(error_msg)
            return False, error_msg

# Global email service instance
email_service = EmailService()