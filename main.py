from app import create_app
from app.config import ProductionConfig
from app.routes.error_routes import handle_page_not_found, handle_method_not_allowed
from app.routes.home_route import home_blueprint
from app.routes.analytics_route import analytics_blueprint
from app.routes.transcribe_route import transcribe_blueprint
from app.routes.convert_file_route import convert_file_blueprint

# creating a new flask application
application = create_app(ProductionConfig())

# registering the blueprints for the flask app
application.register_blueprint(home_blueprint, url_prefix="/")
application.register_blueprint(analytics_blueprint, url_prefix="/analytics")
application.register_blueprint(transcribe_blueprint, url_prefix="/audio-transcribe")
application.register_blueprint(convert_file_blueprint, url_prefix="/convert")

# registering error handlers for the flask app
application.register_error_handler(404, handle_page_not_found)
application.register_error_handler(405, handle_method_not_allowed)


if __name__ == "__main__":
    application.run(debug=True)
