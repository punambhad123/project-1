from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from pymongo import MongoClient
from dotenv import load_dotenv
from datetime import datetime
from bson import ObjectId
import requests
import os

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")
VT_API_KEY = os.getenv("VT_API_KEY")
OTX_KEY = os.getenv("OTX_KEY")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = MongoClient(MONGO_URI)
db = client["threat_intelligence"]
collection = db["reports"]

def serialize_mongo(obj):
    if isinstance(obj, list):
        return [serialize_mongo(i) for i in obj]
    if isinstance(obj, dict):
        return {k: serialize_mongo(v) for k, v in obj.items()}
    if isinstance(obj, ObjectId):
        return str(obj)
    if isinstance(obj, datetime):
        return obj.strftime("%Y-%m-%d %H:%M:%S")
    return obj

@app.get("/")
def home():
    return {"status": "Backend running"}

def scan_otx(domain: str):
    url = f"https://otx.alienvault.com/api/v1/indicators/domain/{domain}/general"
    headers = {"X-OTX-API-KEY": OTX_KEY}

    try:
        r = requests.get(url, headers=headers, timeout=10)
        data = r.json()
    except Exception:
        return {"error": "OTX request failed"}

    pulses = data.get("pulse_info", {})
    return {
        "pulse_count": pulses.get("count", 0),
        "pulses": [p.get("name") for p in pulses.get("pulses", [])],
        "reputation": data.get("reputation", "N/A"),
    }

@app.get("/scan")
def scan_domain(domain: str = Query(...)):
    url = f"https://www.virustotal.com/api/v3/domains/{domain}"
    headers = {"x-apikey": VT_API_KEY}

    r = requests.get(url, headers=headers, timeout=10)
    data = r.json()

    attrs = data.get("data", {}).get("attributes", {})
    stats = attrs.get("last_analysis_stats", {})

    result = {
        "domain": domain,
        "timestamp": datetime.utcnow(),
        "reputation": attrs.get("reputation", "N/A"),
        "last_analysis_stats": {
            "harmless": stats.get("harmless", 0),
            "malicious": stats.get("malicious", 0),
            "suspicious": stats.get("suspicious", 0),
            "undetected": stats.get("undetected", 0),
        },
        "otx": scan_otx(domain),
    }

    inserted = collection.insert_one(result)
    result["_id"] = inserted.inserted_id

    return serialize_mongo(result)

@app.get("/dashboard")
def dashboard():
    total = collection.count_documents({})
    critical = collection.count_documents(
        {"last_analysis_stats.malicious": {"$gt": 0}}
    )
    resolved = collection.count_documents(
        {
            "last_analysis_stats.malicious": 0,
            "last_analysis_stats.suspicious": 0,
        }
    )
    pending = collection.count_documents(
        {"last_analysis_stats.undetected": {"$gt": 0}}
    )

    recent = list(
        collection.find().sort("timestamp", -1).limit(10)
    )

    return serialize_mongo({
        "stats": {
            "total_threats": total,
            "critical_alerts": critical,
            "resolved": resolved,
            "pending": pending,
        },
        "recent_threats": recent,
    })
