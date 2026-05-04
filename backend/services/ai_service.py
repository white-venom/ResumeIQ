import google.generativeai as genai
import os
import json
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Define the model
model = genai.GenerativeModel('gemini-1.5-flash')

RESUME_PROMPT_TEMPLATE = """
You are ResumeIQ, a professional AI Resume Auditor. 
Analyze the provided resume text and return a JSON object with the following structure.
BE DETERMINISTIC AND MATHEMATICAL IN YOUR SCORING.

SCORING RULES:
1. Base score is 40.
2. Add up to 20 points for Quantifiable Achievements (using numbers/metrics).
3. Add up to 20 points for Technical Skills (matching modern industry standards).
4. Add up to 10 points for Layout/Formatting (standard headings).
5. Add up to 10 points for Action Verbs usage.

IF A PREVIOUS SCAN IS PROVIDED:
Compare the new resume with the previous one and highlight the changes in 'comparison_feedback'.

JSON STRUCTURE:
{{
  "overall_score": 0-100,
  "parsed_data": {{
    "name": "",
    "email": "",
    "skills": [],
    "experience_years": 0
  }},
  "feedback": {{
    "positives": [],
    "negatives": [],
    "improvement_steps": []
  }},
  "comparison_feedback": "" (Only if previous scan exists)
}}

RESUME TEXT:
{resume_text}

PREVIOUS SCAN DATA (if any):
{previous_scan_data}
"""

async def analyze_resume(resume_text: str, previous_scan_data: dict = None):
    prompt = RESUME_PROMPT_TEMPLATE.format(
        resume_text=resume_text,
        previous_scan_data=json.dumps(previous_scan_data) if previous_scan_data else "None"
    )
    
    response = model.generate_content(prompt)
    
    # Extract JSON from the response
    try:
        # Gemini sometimes wraps JSON in markdown blocks
        clean_response = response.text.replace('```json', '').replace('```', '').strip()
        return json.loads(clean_response)
    except Exception as e:
        print(f"Error parsing AI response: {e}")
        return {"error": "AI failed to generate valid JSON"}
