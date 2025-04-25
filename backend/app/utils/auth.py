from functools import wraps
from flask import request, jsonify, current_app, g
import jwt

from app.controllers.auth_controller import revoked_tokens
from app.models.user_model import User

def verify_user(f):
    @wraps(f)
    def wrapped(*args, **kwargs):
        auth = request.headers.get("Authorization", "")
        parts = auth.split()
        if len(parts) != 2 or parts[0].lower() != "bearer":
            return jsonify({"error": "Missing or malformed token"}), 401

        token = parts[1]
        if token in revoked_tokens:
            return jsonify({"error": "Token revoked"}), 401

        try:
            payload = jwt.decode(token, current_app.config["JWT_SECRET"], algorithms=["HS256"])
        except jwt.ExpiredSignatureError:
            return jsonify({"error": "Token expired"}), 401
        except jwt.InvalidTokenError:
            return jsonify({"error": "Invalid token"}), 401

        user = User.objects(id=payload["user_id"]).first()
        if not user:
            return jsonify({"error": "User not found"}), 401

        # Attach user to global for downstream
        g.current_user = user
        return f(*args, **kwargs)
    return wrapped
