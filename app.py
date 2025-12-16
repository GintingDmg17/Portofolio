from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from pymongo import MongoClient
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# ================= MONGODB CONFIG =================
MONGO_URI = "mongodb+srv://test:sparta@daffamalikaginting.mhngpyi.mongodb.net/"
client = MongoClient(MONGO_URI)

db = client["portfolio_db"]
projects_col = db["projects"]
messages_col = db["messages"]

# ================= ROUTE UTAMA =================
@app.route("/")
def home():
    return render_template("index.html")

# ================= API PROJECTS =================
@app.route("/api/projects", methods=["GET"])
def get_projects():
    projects = list(projects_col.find({}, {"_id": 0}))

    return jsonify(projects), 200

# ================= API CONTACT =================
@app.route("/api/contact", methods=["POST"])
def contact():
    data = request.get_json()

    # Validasi sederhana
    if not data or not data.get("name") or not data.get("email") or not data.get("message"):
        return jsonify({
            "status": "error",
            "message": "Data tidak lengkap"
        }), 400

    messages_col.insert_one({
        "name": data["name"],
        "email": data["email"],
        "message": data["message"],
        "created_at": datetime.utcnow()
    })

    return jsonify({
        "status": "success",
        "message": "Pesan berhasil dikirim"
    }), 201

# ================= MAIN =================
if __name__ == "__main__":
    app.run(debug=True)
