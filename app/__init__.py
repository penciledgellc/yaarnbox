from flask import Flask
from flask_compress import Compress

compress = Compress()


def _add_external_configurations(app):
    compress.init_app(app)


def create_app(config):
    app = Flask(__name__)

    app.config.from_object(config)
    _add_external_configurations(app)

    return app
