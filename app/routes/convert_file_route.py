from flask import Blueprint, jsonify, request, send_file
import pandas as pd
import os
from app.routes.analytics_route import delete_files


convert_file_blueprint = Blueprint("convert_route_blueprint", __name__)


@convert_file_blueprint.route("/<selection>", methods=["POST"])
def convert_file(selection):
    try:
        # checking that a 'file' key is present in the request
        uploaded_file = request.files['file']
    except KeyError:
        # no 'file' key present
        return jsonify({"message": "'file' required"}), 400
    else:
        # removing spaces if any in the filename
        uploaded_file.filename = uploaded_file.filename.replace(" ", "_")

        # no file was uploaded
        if uploaded_file == "" or uploaded_file.filename == "":
            return jsonify({"message": "Please upload a file"}), 400

        # saving the file before proceeding
        uploaded_file.save(uploaded_file.filename)

        if uploaded_file.filename.split(".")[1].lower() == "sav" and selection == "csv":
            new_file = "new-converted-file.csv"

            try:
                # delete previously generated xlsx files to save space
                delete_files([new_file])
            except FileNotFoundError:
                pass

            with open(new_file, mode="wb") as input_file:
                pd.read_spss(uploaded_file.filename).to_csv(input_file)

            # deleting the file passed
            delete_files([uploaded_file.filename])

            # returning the text file of the audio
            return send_file(os.path.join(os.path.dirname(__file__), f"../../{new_file}"))

    # deleting the file passed
    delete_files([uploaded_file.filename])

    # return a message for an invalid 'selection'
    return jsonify({"message": f"{selection} not available"}), 404
