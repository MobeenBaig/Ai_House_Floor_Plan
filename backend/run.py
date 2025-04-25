import sys
from app import create_app, db
import os

app = create_app()

with app.app_context():
    try:
        db.connection.admin.command("ping")
        print("✅ MongoDB connected successfully")
    except Exception as e:
        print("❌ MongoDB connection failed:", e, file=sys.stderr)

if __name__ == "__main__":
    host = os.getenv("FLASK_HOST", "127.0.0.1")
    port = int(os.getenv("FLASK_PORT", 5000))

    print(f"🚀 Flask app starting on http://{host}:{port}")
    app.run(host=host, port=port, debug=True)
