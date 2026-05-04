import requests

url = 'http://localhost:8000/api/scan'
files = {'file': ('dummy.txt', b'Software Engineer with 5 years experience in Python and React.', 'text/plain')}
try:
    response = requests.post(url, files=files)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
