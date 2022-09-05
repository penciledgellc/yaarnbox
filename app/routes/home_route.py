from flask import Blueprint, jsonify

home_blueprint = Blueprint("home_blueprint", __name__)


@home_blueprint.route("/")
def home_view():
    return jsonify({"message": "working"}), 200
