from flask import Blueprint
from app.controllers.auth_controller import signup, signin, logout

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/signup", methods=["POST"])
def route_signup():
    return signup()

@auth_bp.route("/signin", methods=["POST"])
def route_signin():
    return signin()

@auth_bp.route("/logout", methods=["POST"])
def route_logout():
    return logout()
