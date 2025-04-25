import datetime
from flask_mongoengine import Document
from mongoengine import (
    StringField,
    EmailField,
    DateTimeField,
    BooleanField
)

class User(Document):
    first_name = StringField(required=True, max_length=50)
    last_name  = StringField(required=True, max_length=50)
    email      = EmailField(required=True, unique=True)
    password   = StringField(required=True)  # store hashed password
    is_active  = BooleanField(default=True)
    created_at = DateTimeField(default=datetime.datetime.utcnow)
    updated_at = DateTimeField(default=datetime.datetime.utcnow)

    meta = {
        "collection": "users",
        "indexes": [
            {"fields": ["email"], "unique": True}
        ]
    }

    def to_dict(self):
        return {
            "id": str(self.id),
            "first_name": self.first_name,
            "last_name": self.last_name,
            "email": self.email,
            "is_active": self.is_active,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat()
            # ← no password here
        }
