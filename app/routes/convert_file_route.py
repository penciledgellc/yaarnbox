from flask import Blueprint, jsonify, request, send_file
import pandas as pd
import os
from app.routes.analytics_route import delete_files
import pyreadstat
# import pyspssio
import numpy as np


convert_file_blueprint = Blueprint("convert_route_blueprint", __name__)


@convert_file_blueprint.route("/<selection>", methods=["POST"])
def convert_file(selection):
    if selection == "sav" and request.is_json:
        data_to_convert = request.get_json()
        new_df = pd.DataFrame(data_to_convert["data"])

        # formatting column headers
        new_df.columns = new_df.columns.str.replace(' ', '_')
        punctuations = r'''! ( ) - [ ] { } ; : ' " \ , < > . / ? @ # $ % ^ & * _ ~ | \n , ●'''
        for char in punctuations.split():
            if char == " ":
                pass
            new_df.columns = new_df.columns.str.replace(char, '')

        # formatting column values
        new_df = new_df.replace(' ', '', regex=True)
        new_df = new_df.fillna(0)
        new_file = ""

        if "title" in data_to_convert:
            new_file = data_to_convert["title"].replace(" ", "-") + ".sav"
        else:
            new_file = "new-converted-file.sav"

        try:
            # delete previously generated xlsx files to save space
            delete_files([new_file])
        except FileNotFoundError:
            pass

        pyreadstat.write_sav(new_df, new_file)
        # for input_col in new_df:
        #     if new_df[input_col].dtype != "float64":
        #         print("col ->", input_col)
        #         new_df[input_col] = np.where(new_df[input_col] != "", 1, 0)
        #     else:
        #         new_df[input_col] = new_df[input_col]

        # print(new_df)
        # pyspssio.write_sav(new_file, new_df)
        # pyreadstat.write_sav(new_df, new_file)
        # returning the converted file
        return send_file(os.path.join(os.path.dirname(__file__), f"../../{new_file}"))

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

            # returning the converted file
            return send_file(os.path.join(os.path.dirname(__file__), f"../../{new_file}"))

    # deleting the file passed
    delete_files([uploaded_file.filename])

    # return a message for an invalid 'selection'
    return jsonify({"message": f"{selection} not available"}), 404
