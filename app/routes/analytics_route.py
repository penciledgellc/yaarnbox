import os
from flask import Blueprint, jsonify, request
from app.analytic_tool import tool
import pdfplumber
import pandas as pd

analytics_blueprint = Blueprint("analytics_blueprint", __name__)


def delete_files(files):
    """Function to delete files from system."""
    for file in files:
        os.remove(file)


@analytics_blueprint.route("/<selection>", methods=["POST"])
def analyze(selection):
    try:
        # checking that a 'file' key is present in the request
        uploaded_file = request.files['file']
    except KeyError:
        # no 'file' key present
        return jsonify({"message": "'file' required"}), 400
    else:
        # no file was uploaded
        if uploaded_file == "" or uploaded_file.filename == "":
            return jsonify({"message": "Please upload a file"}), 400

        # checking if it is a blob
        if uploaded_file.filename == 'blob' and uploaded_file.content_type != "text/plain":
            return jsonify({"message": "Only 'text/plain' blob types are allowed"}), 400

        allowed_file_types = ["txt", "xlsx", "pdf"]

        # checking the file is part of the allowed file types
        if uploaded_file.filename != "blob" and uploaded_file.filename.split(".")[1].lower() not in allowed_file_types:
            return jsonify({"message": "Only '.txt', '.xlsx' and '.pdf' files are allowed"}), 400

        # saving the file before proceeding
        uploaded_file.save(uploaded_file.filename)

        new_text_file = None

        # reading the contents of the uploaded file
        if uploaded_file.filename.split(".")[1].lower() == "pdf":
            with pdfplumber.open(uploaded_file.filename) as file:
                list_of_pages, contents = file.pages, ""

                for page in range(len(list_of_pages)):
                    contents += list_of_pages[page].extract_text()

        elif uploaded_file.filename.split(".")[1].lower() == "xlsx":
            new_text_file = "new-text-file.txt"

            with open(new_text_file, mode="w") as file_1:
                pd.read_excel(uploaded_file.filename, index_col=None, header=None).to_string(file_1, index=False)

            with open(new_text_file, mode="r") as file:
                contents = file.read()

        else:
            with open(uploaded_file.filename, mode="r") as file:
                contents = file.read()

        # getting a list of words from the request body to be excluded from the analysis
        words_to_be_excluded = request.form.getlist("ignored_words")

        # to perform a wordcloud analysis
        if selection == "generate-wordcloud":
            # generating a new wordcloud image
            new_image_name = "wordcloud.png"
            new_wordcloud_image = tool.generate_wordcloud(contents, new_image_name, words_to_be_excluded)

            # deleting the file passed as well as the new image generated
            delete_files([uploaded_file.filename, new_image_name])

            if new_text_file is not None:
                delete_files([new_text_file])

            # returning the image as a bytes array
            return jsonify({"image": new_wordcloud_image}), 200

        # to perform a heatmap analysis
        if selection == "generate-heatmap":
            # generating a new heatmap image
            new_image_name = "heatmap.png"
            new_heatmap_image = tool.generate_heatmap(contents, new_image_name, words_to_be_excluded)

            # deleting the file passed as well as the new image generated
            delete_files([uploaded_file.filename, new_image_name])

            if new_text_file is not None:
                delete_files([new_text_file])

            # returning the image as a bytes array
            return jsonify({"image": new_heatmap_image}), 200

        # deleting the file passed
        delete_files([uploaded_file.filename])

        if new_text_file is not None:
            delete_files([new_text_file])

        # return a message for an invalid 'selection'
        return jsonify({"message": f"{selection} not available"}), 404
