
# File: app/utils/auth_utils.py
from functools import wraps
from flask import request, jsonify, current_app, g
import jwt

from app.controllers.auth_controller import revoked_tokens
from app.models.user_model import User

def verify_user(f):
    """Decorator to verify JWT from HttpOnly cookie, check revocation, and load user into g.current_user"""
    @wraps(f)
    def wrapped(*args, **kwargs):
        token = request.cookies.get("access_token")
        if not token:
            return jsonify({"error": "Authentication token missing"}), 401

        if token in revoked_tokens:
            return jsonify({"error": "Token has been revoked"}), 401

        try:
            payload = jwt.decode(
                token,
                current_app.config["JWT_SECRET"],
                algorithms=["HS256"]
            )
        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Token has expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401

        user_id = payload.get("user_id") or payload.get("id")
        if not user_id:
            return jsonify({"error": "Invalid token payload"}), 401

        user = User.objects(id=user_id).first()
        if not user:
            return jsonify({"error": "User not found"}), 404

        g.current_user = user
        return f(*args, **kwargs)
    return wrapped
