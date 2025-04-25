import datetime
import jwt
from flask import request, jsonify, current_app
from werkzeug.security import generate_password_hash, check_password_hash

from app.models.user_model import User

# Simple in-memory blacklist (not persistent)
revoked_tokens = set()

def signup():
    data = request.get_json() or {}
    # Basic field checks
    for field in ("first_name","last_name","email","password"):
        if not data.get(field):
            return jsonify({"error": f"{field} is required"}), 400

    if User.objects(email=data["email"]).first():
        return jsonify({"error": "Email already registered"}), 400

    user = User(
        first_name = data["first_name"],
        last_name  = data["last_name"],
        email      = data["email"],
        password   = generate_password_hash(data["password"])
    ).save()
    
    return jsonify({
        "message": "User created", 
        "user": user.to_dict()
    }), 201

def signin():
    data = request.get_json() or {}
    if not data.get("email") or not data.get("password"):
        return jsonify({"error": "email and password required"}), 400

    user = User.objects(email=data["email"]).first()
    if not user or not check_password_hash(user.password, data["password"]):
        return jsonify({"error": "Invalid credentials"}), 401

    # Build JWT
    payload = {
        "user_id": str(user.id),
        "exp":     datetime.datetime.utcnow() + datetime.timedelta(hours=2)
    }
    token = jwt.encode(payload, current_app.config["JWT_SECRET"], algorithm="HS256")

    # Get user info (to_dict omits password)
    user_info = user.to_dict()

    return jsonify({
        "token": token,
        "user":  user_info
    }), 200

def logout():
    auth = request.headers.get("Authorization", "")
    parts = auth.split()
    if len(parts) == 2 and parts[0].lower() == "bearer":
        revoked_tokens.add(parts[1])
    return jsonify({"message": "Logged out"}), 200
