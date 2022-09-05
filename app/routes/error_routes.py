from flask import Blueprint, jsonify

error_blueprint = Blueprint("error_blueprint", __name__)


@error_blueprint.errorhandler(404)
def handle_page_not_found(e):
    return jsonify({"message": "url not found"}), 404


@error_blueprint.errorhandler(405)
def handle_method_not_allowed(e):
    return jsonify({"message": "method not allowed"}), 405
