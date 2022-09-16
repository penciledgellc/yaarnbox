from flask import Flask
from flask_compress import Compress
from flask_cors import CORS

compress = Compress()
cors = CORS()


def _add_external_configurations(app):
    compress.init_app(app)
    cors.init_app(app)


def create_app(config):
    application = Flask(__name__)

    application.config.from_object(config)
    _add_external_configurations(application)

    return application
