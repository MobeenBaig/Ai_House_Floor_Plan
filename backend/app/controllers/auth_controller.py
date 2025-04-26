# File: app/controllers/auth_controller.py
import datetime
import jwt
from flask import request, jsonify, current_app, make_response
from werkzeug.security import generate_password_hash, check_password_hash

from app.models.user_model import User

# Simple in-memory blacklist (not persistent)
revoked_tokens = set()

def signup():
    data = request.get_json() or {}
    # Basic field checks
    for field in ("first_name", "last_name", "email", "password"):
        if not data.get(field):
            return jsonify({"error": f"{field} is required"}), 400

    if User.objects(email=data["email"]).first():
        return jsonify({"error": "Email already registered"}), 400

    user = User(
        first_name= data["first_name"],
        last_name=  data["last_name"],
        email=      data["email"],
        password=   generate_password_hash(data["password"])
    ).save()

    return jsonify({
        "message": "User created",
        "user":    user.to_dict()
    }), 201


def signin():
    data = request.get_json() or {}
    email = data.get("email")
    password = data.get("password")
    remember_me = data.get("rememberMe", False)

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400

    user = User.objects(email=email).first()
    if not user:
        return jsonify({"error": "User not found!"}), 401
    if not check_password_hash(user.password, password):
        return jsonify({"error": "Invalid password"}), 401

    # Determine expiration: 30 days if 'rememberMe', else 2 hours
    expiration = datetime.timedelta(days=30) if remember_me else datetime.timedelta(hours=2)
    payload = {
        "user_id": str(user.id),
        "exp":      datetime.datetime.utcnow() + expiration
    }
    token = jwt.encode(payload, current_app.config["JWT_SECRET"], algorithm="HS256")

    # Prepare user info without password
    user_info = user.to_dict()
    # user_info.pop("password", None)

    # Build response and set HttpOnly cookie
    resp = make_response(jsonify({"user": user_info}), 200)
    cookie_params = {
        "httponly": True,
        "secure":   current_app.config.get("ENV") == "production",
        "samesite": "Strict"
    }
    if remember_me:
        # 30 days in seconds
        cookie_params["max_age"] = 30 * 24 * 60 * 60
    resp.set_cookie("access_token", token, **cookie_params)
    return resp


def logout():
    # Revoke token and clear cookie
    token = request.cookies.get("access_token")
    if token:
        revoked_tokens.add(token)
    resp = make_response(jsonify({"message": "Logged out"}), 200)
    resp.delete_cookie("access_token", path="/")
    return resp
