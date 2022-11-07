from flask import Blueprint, request, jsonify, send_from_directory, send_file
from app.routes.analytics_route import delete_files
import os
from app.analytic_tool.transcribe_tool import transcribe_audio, ASSEMBLY_AI_SUPPORTED_LANGUAGES

transcribe_blueprint = Blueprint("transcribe_blueprint", __name__)
ALLOWED_FILE_TYPES = [
    "3ga",
    "8svx",
    "aac",
    "ac3",
    "aif",
    "aiff",
    "alac",
    "amr",
    "ape",
    "au",
    "dss",
    "flac",
    "flv",
    "m4a",
    "m4b",
    "m4p",
    "m4r",
    "mp3",
    "mpga"
    "ogg",
    "oga",
    "mogg",
    "opus",
    "qcp",
    "tta",
    "voc",
    "wav",
    "wma",
    "wv",
]


@transcribe_blueprint.route("/<selection>", methods=["POST"])
def transcribe(selection):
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

        if uploaded_file.filename.split(".")[1].lower() not in ALLOWED_FILE_TYPES:
            file_types_list_string = ", ".join(ALLOWED_FILE_TYPES)
            return jsonify({"message": f"Only {file_types_list_string} files are allowed"}), 400

        # saving the file before proceeding
        uploaded_file.save(uploaded_file.filename)

        if selection == "generate-text":
            audio_data, passed_language = None, request.form.get("language")

            if passed_language is not None:
                if passed_language in ASSEMBLY_AI_SUPPORTED_LANGUAGES:
                    audio_data = transcribe_audio(uploaded_file.filename, language=passed_language)

                else:
                    delete_files([uploaded_file.filename])
                    supported_languages_string = ", ".join(list(ASSEMBLY_AI_SUPPORTED_LANGUAGES.keys()))

                    return jsonify(
                        {"message": f"These are the languages currently supported: {supported_languages_string}"}), 400

            else:
                audio_data = transcribe_audio(uploaded_file.filename)

            # deleting the file passed
            delete_files([uploaded_file.filename])

            # returning an object containing the text and language of the audio
            return jsonify({"data": audio_data})

        # deleting the file passed
        delete_files([uploaded_file.filename])

    # return a message for an invalid 'selection'
    return jsonify({"message": f"{selection} not available"}), 404
