import os
from flask import Flask
from flask_cors import CORS
from flask_mongoengine import MongoEngine
from dotenv import load_dotenv
import sys

from app.routes.auth_routes   import auth_bp
from app.utils.error_handler  import register_error_handlers

load_dotenv()

db = MongoEngine()

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Load settings
    app.config["MONGODB_SETTINGS"] = {
        "host": os.getenv("MONGO_URI", "mongodb://localhost:27017/mydatabase")
    }
    app.config["JWT_SECRET"] = os.getenv("JWT_SECRET", "super-secret-key")

    # Init extensions
    db.init_app(app)

    # ── CONNECTION TEST ─────────────────────────────────────────────────────────
    try:
        # this will actually open the connection and ping
        db.connection.admin.command('ping')
        print("✅ MongoDB connected successfully")
    except Exception as e:
        print("❌ MongoDB connection failed:", e, file=sys.stderr)
        # Optionally abort startup if you really need Mongo up:
        # raise

    # Register Blueprints and error handlers
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    register_error_handlers(app)

    return app
