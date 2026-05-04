from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from dotenv import load_dotenv
from database import connect_to_mongo, close_mongo_connection, db_config
from services.ai_service import analyze_resume

load_dotenv()

app = FastAPI(title="ResumeIQ API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

@app.get("/")
async def root():
    return {"message": "Welcome to ResumeIQ API", "status": "online"}

import fitz  # PyMuPDF
import io


@app.post("/api/scan")
async def scan_resume(file: UploadFile = File(...), user_id: str = "guest"):
    try:
        content = await file.read()
        
        # Parse PDF
        if file.filename.endswith('.pdf'):
            pdf_document = fitz.open(stream=content, filetype="pdf")
            resume_text = ""
            for page in pdf_document:
                resume_text += page.get_text()
            pdf_document.close()
        else:
            # Fallback for plain text files for testing
            resume_text = content.decode('utf-8', errors='ignore')

        if not resume_text.strip():
            raise HTTPException(status_code=400, detail="Could not extract text from the uploaded file. Ensure it is a valid PDF.")

        # 2. Check for previous scan in DB to provide comparison
        previous_scan = None
        try:
            if db_config.db is not None:
                # Get the most recent scan for this user
                previous_scan_doc = await db_config.db.scans.find_one(
                    {"user_id": user_id},
                    sort=[("_id", -1)]
                )
                if previous_scan_doc:
                    previous_scan = previous_scan_doc.get("result")
        except Exception as e:
            print(f"Database error (fetch): {e}")

        # 3. Analyze with AI
        analysis_result = await analyze_resume(resume_text, previous_scan)

        # 4. Save to DB
        try:
            if db_config.db is not None:
                scan_data = {
                    "user_id": user_id,
                    "filename": file.filename,
                    "result": analysis_result,
                    "timestamp": os.getenv("TIMESTAMP", "") # Optional: add timestamp
                }
                await db_config.db.scans.insert_one(scan_data)
        except Exception as e:
            print(f"Database error (save): {e}")

        return analysis_result

    except Exception as e:
        print(f"Error processing scan: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
