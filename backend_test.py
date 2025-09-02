#!/usr/bin/env python3
"""
ABOL Consortium Backend API Test Suite
Comprehensive testing for all backend endpoints
"""

import requests
import json
import time
from datetime import datetime
from typing import Dict, Any, Optional

class ABOLBackendTester:
    def __init__(self):
        # Use the production URL from frontend/.env
        self.base_url = "https://ethiopian-consult.preview.emergentagent.com/api"
        self.admin_credentials = {
            "username": "admin",
            "password": "admin123"
        }
        self.auth_token = None
        self.test_results = {}
        
    def log_test(self, test_name: str, success: bool, message: str, details: Any = None):
        """Log test results"""
        self.test_results[test_name] = {
            "success": success,
            "message": message,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}: {message}")
        if details and not success:
            print(f"   Details: {details}")
    
    def make_request(self, method: str, endpoint: str, data: Dict = None, headers: Dict = None) -> tuple:
        """Make HTTP request and return (success, response_data, status_code)"""
        url = f"{self.base_url}{endpoint}"
        
        # Default headers
        request_headers = {"Content-Type": "application/json"}
        if headers:
            request_headers.update(headers)
        
        try:
            if method.upper() == "GET":
                response = requests.get(url, headers=request_headers, timeout=30)
            elif method.upper() == "POST":
                response = requests.post(url, json=data, headers=request_headers, timeout=30)
            elif method.upper() == "PUT":
                response = requests.put(url, json=data, headers=request_headers, timeout=30)
            else:
                return False, f"Unsupported method: {method}", 400
            
            try:
                response_data = response.json()
            except:
                response_data = response.text
            
            return response.status_code < 400, response_data, response.status_code
            
        except requests.exceptions.ConnectionError:
            return False, "Connection failed - backend server may not be running", 503
        except requests.exceptions.Timeout:
            return False, "Request timeout", 408
        except Exception as e:
            return False, f"Request error: {str(e)}", 500
    
    def test_root_endpoint(self):
        """Test API root endpoint"""
        success, data, status = self.make_request("GET", "/")
        
        if success and isinstance(data, dict):
            expected_fields = ["message", "version", "status"]
            has_fields = all(field in data for field in expected_fields)
            if has_fields and data.get("status") == "running":
                self.log_test("Root Endpoint", True, "API root endpoint responding correctly", data)
            else:
                self.log_test("Root Endpoint", False, "API root response missing expected fields", data)
        else:
            self.log_test("Root Endpoint", False, f"API root endpoint failed (Status: {status})", data)
    
    def test_authentication_login(self):
        """Test admin login functionality"""
        success, data, status = self.make_request("POST", "/auth/login", self.admin_credentials)
        
        if success and isinstance(data, dict):
            if "access_token" in data and "user" in data:
                self.auth_token = data["access_token"]
                user_data = data["user"]
                expected_user_fields = ["id", "username", "email", "name", "role"]
                
                if all(field in user_data for field in expected_user_fields):
                    if user_data["username"] == "admin" and user_data["role"] == "admin":
                        self.log_test("Authentication Login", True, "Admin login successful with valid token", {
                            "token_type": data.get("token_type"),
                            "user_role": user_data["role"]
                        })
                    else:
                        self.log_test("Authentication Login", False, "Login successful but user data incorrect", user_data)
                else:
                    self.log_test("Authentication Login", False, "Login successful but user data incomplete", user_data)
            else:
                self.log_test("Authentication Login", False, "Login response missing token or user data", data)
        else:
            self.log_test("Authentication Login", False, f"Login failed (Status: {status})", data)
    
    def test_authentication_verify(self):
        """Test JWT token verification"""
        if not self.auth_token:
            self.log_test("Authentication Verify", False, "No auth token available for verification", None)
            return
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        success, data, status = self.make_request("GET", "/auth/verify", headers=headers)
        
        if success and isinstance(data, dict):
            if data.get("valid") is True and "user" in data:
                user_data = data["user"]
                if user_data.get("username") == "admin":
                    self.log_test("Authentication Verify", True, "Token verification successful", user_data)
                else:
                    self.log_test("Authentication Verify", False, "Token valid but user data incorrect", user_data)
            else:
                self.log_test("Authentication Verify", False, "Token verification response invalid", data)
        else:
            self.log_test("Authentication Verify", False, f"Token verification failed (Status: {status})", data)
    
    def test_blog_get_posts(self):
        """Test getting blog posts with pagination and filtering"""
        # Test basic blog posts retrieval
        success, data, status = self.make_request("GET", "/blog")
        
        if success and isinstance(data, list):
            if len(data) > 0:
                # Check first post structure
                post = data[0]
                expected_fields = ["id", "title", "excerpt", "content", "author", "date", "category", "tags", "image"]
                
                if all(field in post for field in expected_fields):
                    self.log_test("Blog Get Posts", True, f"Retrieved {len(data)} blog posts successfully", {
                        "post_count": len(data),
                        "first_post_title": post.get("title")
                    })
                    
                    # Test pagination
                    success_page, data_page, _ = self.make_request("GET", "/blog?skip=0&limit=2")
                    if success_page and len(data_page) <= 2:
                        self.log_test("Blog Pagination", True, "Blog pagination working correctly", {
                            "requested_limit": 2,
                            "returned_count": len(data_page)
                        })
                    else:
                        self.log_test("Blog Pagination", False, "Blog pagination not working", data_page)
                    
                    # Test category filtering
                    if len(data) > 0:
                        first_category = data[0].get("category")
                        if first_category:
                            success_cat, data_cat, _ = self.make_request("GET", f"/blog?category={first_category}")
                            if success_cat:
                                self.log_test("Blog Category Filter", True, f"Category filtering working for '{first_category}'", {
                                    "category": first_category,
                                    "filtered_count": len(data_cat)
                                })
                            else:
                                self.log_test("Blog Category Filter", False, "Category filtering failed", data_cat)
                    
                    # Test search functionality
                    success_search, data_search, _ = self.make_request("GET", "/blog?search=business")
                    if success_search:
                        self.log_test("Blog Search", True, "Blog search functionality working", {
                            "search_term": "business",
                            "results_count": len(data_search)
                        })
                    else:
                        self.log_test("Blog Search", False, "Blog search failed", data_search)
                        
                else:
                    self.log_test("Blog Get Posts", False, "Blog post structure incomplete", {
                        "missing_fields": [f for f in expected_fields if f not in post],
                        "available_fields": list(post.keys())
                    })
            else:
                self.log_test("Blog Get Posts", False, "No blog posts found in database", data)
        else:
            self.log_test("Blog Get Posts", False, f"Failed to retrieve blog posts (Status: {status})", data)
    
    def test_blog_get_single_post(self):
        """Test getting single blog post by ID"""
        # First get a list of posts to get an ID
        success, data, status = self.make_request("GET", "/blog?limit=1")
        
        if success and isinstance(data, list) and len(data) > 0:
            post_id = data[0].get("id")
            if post_id:
                # Test getting single post
                success_single, post_data, status_single = self.make_request("GET", f"/blog/{post_id}")
                
                if success_single and isinstance(post_data, dict):
                    expected_fields = ["id", "title", "content", "author", "comments"]
                    if all(field in post_data for field in expected_fields):
                        self.log_test("Blog Get Single Post", True, "Single blog post retrieval successful", {
                            "post_id": post_id,
                            "post_title": post_data.get("title"),
                            "comments_count": len(post_data.get("comments", []))
                        })
                    else:
                        self.log_test("Blog Get Single Post", False, "Single post data incomplete", post_data)
                else:
                    self.log_test("Blog Get Single Post", False, f"Failed to get single post (Status: {status_single})", post_data)
            else:
                self.log_test("Blog Get Single Post", False, "No post ID available for testing", data)
        else:
            self.log_test("Blog Get Single Post", False, "Cannot test single post - no posts available", data)
    
    def test_blog_categories(self):
        """Test getting blog categories"""
        success, data, status = self.make_request("GET", "/blog/categories")
        
        if success and isinstance(data, list):
            if len(data) > 0:
                self.log_test("Blog Categories", True, f"Retrieved {len(data)} blog categories", {
                    "categories": data
                })
            else:
                self.log_test("Blog Categories", True, "No categories found (empty list)", data)
        else:
            self.log_test("Blog Categories", False, f"Failed to retrieve categories (Status: {status})", data)
    
    def test_blog_add_comment(self):
        """Test adding comment to blog post"""
        # First get a post ID
        success, data, status = self.make_request("GET", "/blog?limit=1")
        
        if success and isinstance(data, list) and len(data) > 0:
            post_id = data[0].get("id")
            if post_id:
                comment_data = {
                    "author": "Hanan Ahmed",
                    "content": "This is a test comment from the automated testing system. Great insights in this article!"
                }
                
                success_comment, response_data, status_comment = self.make_request("POST", f"/blog/{post_id}/comments", comment_data)
                
                if success_comment and isinstance(response_data, dict):
                    if "message" in response_data and "comment" in response_data:
                        comment = response_data["comment"]
                        if comment.get("author") == comment_data["author"]:
                            self.log_test("Blog Add Comment", True, "Comment added successfully", {
                                "post_id": post_id,
                                "comment_id": comment.get("id"),
                                "author": comment.get("author")
                            })
                        else:
                            self.log_test("Blog Add Comment", False, "Comment added but data mismatch", response_data)
                    else:
                        self.log_test("Blog Add Comment", False, "Comment response format incorrect", response_data)
                else:
                    self.log_test("Blog Add Comment", False, f"Failed to add comment (Status: {status_comment})", response_data)
            else:
                self.log_test("Blog Add Comment", False, "No post ID available for comment testing", data)
        else:
            self.log_test("Blog Add Comment", False, "Cannot test comments - no posts available", data)
    
    def test_blog_create_post_admin(self):
        """Test creating blog post (admin only)"""
        if not self.auth_token:
            self.log_test("Blog Create Post (Admin)", False, "No auth token for admin testing", None)
            return
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        post_data = {
            "title": "Test Blog Post from Automated Testing",
            "excerpt": "This is a test blog post created by the automated testing system to verify the blog creation functionality.",
            "content": "This comprehensive test post validates that the blog creation API is working correctly. It includes all required fields and demonstrates the full functionality of the blog management system. The post creation requires admin authentication and proper data validation.",
            "author": "Test System Admin",
            "category": "Testing",
            "tags": ["Testing", "API", "Automation"],
            "image": "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop",
            "published": True
        }
        
        success, response_data, status = self.make_request("POST", "/blog", post_data, headers)
        
        if success and isinstance(response_data, dict):
            if "id" in response_data and response_data.get("title") == post_data["title"]:
                self.log_test("Blog Create Post (Admin)", True, "Admin blog post creation successful", {
                    "post_id": response_data.get("id"),
                    "title": response_data.get("title"),
                    "category": response_data.get("category")
                })
            else:
                self.log_test("Blog Create Post (Admin)", False, "Blog post created but data mismatch", response_data)
        else:
            self.log_test("Blog Create Post (Admin)", False, f"Failed to create blog post (Status: {status})", response_data)
    
    def test_contact_form_submission(self):
        """Test contact form submission"""
        contact_data = {
            "firstName": "Yohannes",
            "lastName": "Tadesse", 
            "email": "yohannes.tadesse@example.com",
            "message": "Hello, I am interested in your business consulting services. Could you please provide more information about your manufacturing efficiency programs? Our textile company is looking to improve productivity and reduce operational costs. Thank you for your time."
        }
        
        success, response_data, status = self.make_request("POST", "/contact", contact_data)
        
        if success and isinstance(response_data, dict):
            if "message" in response_data and "successfully" in response_data["message"].lower():
                self.log_test("Contact Form Submission", True, "Contact form submitted successfully", {
                    "submitted_by": f"{contact_data['firstName']} {contact_data['lastName']}",
                    "email": contact_data["email"]
                })
            else:
                self.log_test("Contact Form Submission", False, "Contact form response unexpected", response_data)
        else:
            self.log_test("Contact Form Submission", False, f"Contact form submission failed (Status: {status})", response_data)
    
    def test_contact_admin_endpoints(self):
        """Test admin contact management endpoints"""
        if not self.auth_token:
            self.log_test("Contact Admin Endpoints", False, "No auth token for admin testing", None)
            return
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        
        # Test getting contact submissions
        success, data, status = self.make_request("GET", "/contact", headers=headers)
        
        if success and isinstance(data, list):
            self.log_test("Contact Get Submissions (Admin)", True, f"Retrieved {len(data)} contact submissions", {
                "submissions_count": len(data)
            })
            
            # Test updating contact status if we have submissions
            if len(data) > 0:
                submission_id = data[0].get("id")
                if submission_id:
                    success_update, update_data, status_update = self.make_request(
                        "PUT", f"/contact/{submission_id}/status?status=read", headers=headers
                    )
                    
                    if success_update:
                        self.log_test("Contact Update Status (Admin)", True, "Contact status updated successfully", {
                            "submission_id": submission_id,
                            "new_status": "read"
                        })
                    else:
                        self.log_test("Contact Update Status (Admin)", False, f"Failed to update status (Status: {status_update})", update_data)
        else:
            self.log_test("Contact Get Submissions (Admin)", False, f"Failed to get contact submissions (Status: {status})", data)
    
    def test_team_members_endpoint(self):
        """Test team members endpoint"""
        success, data, status = self.make_request("GET", "/team")
        
        if success and isinstance(data, list):
            if len(data) > 0:
                member = data[0]
                expected_fields = ["id", "name", "position", "image", "bio", "expertise", "education"]
                
                if all(field in member for field in expected_fields):
                    self.log_test("Team Members Endpoint", True, f"Retrieved {len(data)} team members successfully", {
                        "members_count": len(data),
                        "first_member": member.get("name"),
                        "position": member.get("position")
                    })
                else:
                    self.log_test("Team Members Endpoint", False, "Team member data structure incomplete", {
                        "missing_fields": [f for f in expected_fields if f not in member]
                    })
            else:
                self.log_test("Team Members Endpoint", True, "No team members found (empty list)", data)
        else:
            self.log_test("Team Members Endpoint", False, f"Failed to retrieve team members (Status: {status})", data)
    
    def test_services_endpoint(self):
        """Test services endpoint"""
        success, data, status = self.make_request("GET", "/services")
        
        if success and isinstance(data, list):
            if len(data) > 0:
                service = data[0]
                expected_fields = ["id", "title", "description", "features", "icon"]
                
                if all(field in service for field in expected_fields):
                    self.log_test("Services Endpoint", True, f"Retrieved {len(data)} services successfully", {
                        "services_count": len(data),
                        "first_service": service.get("title"),
                        "features_count": len(service.get("features", []))
                    })
                else:
                    self.log_test("Services Endpoint", False, "Service data structure incomplete", {
                        "missing_fields": [f for f in expected_fields if f not in service]
                    })
            else:
                self.log_test("Services Endpoint", True, "No services found (empty list)", data)
        else:
            self.log_test("Services Endpoint", False, f"Failed to retrieve services (Status: {status})", data)
    
    def test_admin_dashboard_stats(self):
        """Test admin dashboard statistics"""
        if not self.auth_token:
            self.log_test("Admin Dashboard Stats", False, "No auth token for admin testing", None)
            return
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        success, data, status = self.make_request("GET", "/admin/stats", headers=headers)
        
        if success and isinstance(data, dict):
            expected_fields = ["total_blog_posts", "new_messages", "total_messages", "blog_comments"]
            
            if all(field in data for field in expected_fields):
                # Verify all values are numbers
                all_numeric = all(isinstance(data[field], int) for field in expected_fields)
                if all_numeric:
                    self.log_test("Admin Dashboard Stats", True, "Dashboard statistics retrieved successfully", data)
                else:
                    self.log_test("Admin Dashboard Stats", False, "Dashboard stats contain non-numeric values", data)
            else:
                self.log_test("Admin Dashboard Stats", False, "Dashboard stats missing expected fields", {
                    "missing_fields": [f for f in expected_fields if f not in data],
                    "available_data": data
                })
        else:
            self.log_test("Admin Dashboard Stats", False, f"Failed to get dashboard stats (Status: {status})", data)
    
    def test_admin_notifications(self):
        """Test admin notifications endpoint"""
        if not self.auth_token:
            self.log_test("Admin Notifications", False, "No auth token for admin testing", None)
            return
        
        headers = {"Authorization": f"Bearer {self.auth_token}"}
        success, data, status = self.make_request("GET", "/admin/notifications", headers=headers)
        
        if success and isinstance(data, dict):
            if "new_messages" in data and isinstance(data["new_messages"], int):
                self.log_test("Admin Notifications", True, "Admin notifications retrieved successfully", data)
            else:
                self.log_test("Admin Notifications", False, "Admin notifications response format incorrect", data)
        else:
            self.log_test("Admin Notifications", False, f"Failed to get admin notifications (Status: {status})", data)
    
    def test_unauthorized_access(self):
        """Test that protected endpoints require authentication"""
        # Test admin endpoints without token
        protected_endpoints = [
            "/admin/stats",
            "/admin/notifications", 
            "/contact"
        ]
        
        unauthorized_count = 0
        for endpoint in protected_endpoints:
            success, data, status = self.make_request("GET", endpoint)
            # Accept both 401 (Unauthorized) and 403 (Forbidden) as valid auth protection
            if not success and status in [401, 403]:
                unauthorized_count += 1
        
        if unauthorized_count == len(protected_endpoints):
            self.log_test("Unauthorized Access Protection", True, "All protected endpoints properly secured", {
                "protected_endpoints": len(protected_endpoints),
                "properly_secured": unauthorized_count
            })
        else:
            self.log_test("Unauthorized Access Protection", False, "Some protected endpoints not properly secured", {
                "total_endpoints": len(protected_endpoints),
                "secured_endpoints": unauthorized_count
            })
    
    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting ABOL Consortium Backend API Tests")
        print(f"🔗 Testing against: {self.base_url}")
        print("=" * 60)
        
        # Basic connectivity and authentication
        self.test_root_endpoint()
        self.test_authentication_login()
        self.test_authentication_verify()
        
        # Blog functionality
        self.test_blog_get_posts()
        self.test_blog_get_single_post()
        self.test_blog_categories()
        self.test_blog_add_comment()
        self.test_blog_create_post_admin()
        
        # Contact functionality
        self.test_contact_form_submission()
        self.test_contact_admin_endpoints()
        
        # Public endpoints
        self.test_team_members_endpoint()
        self.test_services_endpoint()
        
        # Admin dashboard
        self.test_admin_dashboard_stats()
        self.test_admin_notifications()
        
        # Security testing
        self.test_unauthorized_access()
        
        # Summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results.values() if result["success"])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print("\n🔍 FAILED TESTS:")
            for test_name, result in self.test_results.items():
                if not result["success"]:
                    print(f"   ❌ {test_name}: {result['message']}")
        
        print("\n🎯 CRITICAL FUNCTIONALITY STATUS:")
        critical_tests = [
            "Root Endpoint",
            "Authentication Login", 
            "Authentication Verify",
            "Blog Get Posts",
            "Contact Form Submission"
        ]
        
        critical_passed = sum(1 for test in critical_tests if self.test_results.get(test, {}).get("success", False))
        print(f"Critical Tests Passed: {critical_passed}/{len(critical_tests)}")
        
        return passed_tests, failed_tests, self.test_results

if __name__ == "__main__":
    tester = ABOLBackendTester()
    passed, failed, results = tester.run_all_tests()
    
    # Save detailed results to file
    with open("/app/backend_test_results.json", "w") as f:
        json.dump(results, f, indent=2, default=str)
    
    print(f"\n📄 Detailed results saved to: /app/backend_test_results.json")
    
    # Exit with appropriate code
    exit(0 if failed == 0 else 1)