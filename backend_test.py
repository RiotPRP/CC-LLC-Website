import requests
import sys
from datetime import datetime
import json

class OvenShowcaseAPITester:
    def __init__(self, base_url="https://thermal-engineering.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {json.dumps(response_data, indent=2)}")
                except:
                    print(f"Response: {response.text}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text}")

            self.test_results.append({
                "test": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response": response.text[:500] if response.text else ""
            })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.test_results.append({
                "test": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "error": str(e)
            })
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_contact_submission(self):
        """Test contact form submission"""
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "555-123-4567",
            "company": "Test Company",
            "message": "This is a test contact inquiry for the oven showcase."
        }
        return self.run_test("Contact Submission", "POST", "contact", 200, contact_data)

    def test_quote_submission(self):
        """Test quote request submission"""
        quote_data = {
            "name": "Test Customer",
            "email": "customer@example.com",
            "phone": "555-987-6543",
            "company": "Manufacturing Corp",
            "product_type": "Custom Curing Oven",
            "custom_requirements": "Need high-temperature capability for automotive parts",
            "dimensions": "10x8x6 feet",
            "quantity": 2,
            "timeline": "6 months"
        }
        return self.run_test("Quote Submission", "POST", "quote", 200, quote_data)

    def test_get_contacts(self):
        """Test retrieving contact inquiries"""
        return self.run_test("Get Contacts", "GET", "contact", 200)

    def test_get_quotes(self):
        """Test retrieving quote requests"""
        return self.run_test("Get Quotes", "GET", "quote", 200)

    def test_invalid_contact_data(self):
        """Test contact submission with invalid data"""
        invalid_data = {
            "name": "",  # Empty name
            "email": "invalid-email",  # Invalid email
            "message": ""  # Empty message
        }
        return self.run_test("Invalid Contact Data", "POST", "contact", 422, invalid_data)

    def test_invalid_quote_data(self):
        """Test quote submission with invalid data"""
        invalid_data = {
            "name": "",  # Empty name
            "email": "invalid-email",  # Invalid email
            "phone": "",  # Empty phone
            "company": "",  # Empty company
            "custom_requirements": ""  # Empty requirements
        }
        return self.run_test("Invalid Quote Data", "POST", "quote", 422, invalid_data)

def main():
    print("🚀 Starting Oven Showcase API Tests")
    print("=" * 50)
    
    tester = OvenShowcaseAPITester()
    
    # Test API availability
    print("\n📡 Testing API Connectivity...")
    tester.test_api_root()
    
    # Test form submissions
    print("\n📝 Testing Form Submissions...")
    tester.test_contact_submission()
    tester.test_quote_submission()
    
    # Test data retrieval
    print("\n📊 Testing Data Retrieval...")
    tester.test_get_contacts()
    tester.test_get_quotes()
    
    # Test validation
    print("\n🔍 Testing Input Validation...")
    tester.test_invalid_contact_data()
    tester.test_invalid_quote_data()
    
    # Print summary
    print("\n" + "=" * 50)
    print(f"📊 Test Summary:")
    print(f"Tests run: {tester.tests_run}")
    print(f"Tests passed: {tester.tests_passed}")
    print(f"Success rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    # Print failed tests
    failed_tests = [test for test in tester.test_results if not test['success']]
    if failed_tests:
        print(f"\n❌ Failed Tests ({len(failed_tests)}):")
        for test in failed_tests:
            error_msg = test.get('error', f'Status {test.get("actual_status", "unknown")}')
            print(f"  - {test['test']}: {error_msg}")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())