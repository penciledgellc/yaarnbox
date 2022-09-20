import os
from flask import Blueprint, jsonify, request
from app.analytic_tool import tool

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

        # checking the file is a .txt file
        if uploaded_file.filename == 'blob' and uploaded_file.content_type != "text/plain":
            return jsonify({"message": "Only 'text/plain' blob types are allowed"}), 400

        if uploaded_file.filename != "blob" and uploaded_file.filename.split(".")[1].lower() != "txt":
            return jsonify({"message": "Only .txt files are allowed"}), 400

        # saving the file before proceeding
        uploaded_file.save(uploaded_file.filename)

        # reading the contents of the uploaded file
        with open(uploaded_file.filename, mode="r") as file:
            contents = file.read()

        # to perform a wordcloud analysis
        if selection == "generate-wordcloud":
            # generating a new wordcloud image
            new_image_name = "wordcloud.png"
            new_wordcloud_image = tool.generate_wordcloud(contents, new_image_name)

            # deleting the file passed as well as the new image generated
            delete_files([uploaded_file.filename, new_image_name])

            # returning the image as a bytes array
            return jsonify({"image": new_wordcloud_image}), 200

        # to perform a heatmap analysis
        if selection == "generate-heatmap":
            # generating a new heatmap image
            new_image_name = "heatmap.png"
            new_heatmap_image = tool.generate_heatmap(contents, new_image_name)

            # deleting the file passed as well as the new image generated
            delete_files([uploaded_file.filename, new_image_name])

            # returning the image as a bytes array
            return jsonify({"image": new_heatmap_image}), 200

        # deleting the file passed
        delete_files([uploaded_file.filename])

        # return a message for an invalid 'selection'
        return jsonify({"message": f"{selection} not available"}), 404
