from flask import Blueprint, request, jsonify
from app.routes.analytics_route import delete_files
import os
from app.analytic_tool.transcribe_tool import transcribe_audio, convert_audio_file_to_wav

transcribe_blueprint = Blueprint("transcribe_blueprint", __name__)
ALLOWED_FILE_TYPES = ["m4a", "wav", "mp3", "ogg"]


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
            return jsonify({"message": "Only '.m4a', '.wav', '.mp3', '.ogg' files are allowed"}), 400

        # saving the file before proceeding
        uploaded_file.save(uploaded_file.filename)

        converted_track, new_audio_file, audio_text = None, "new-audio-file.wav", ""

        if uploaded_file.filename.split(".")[1].lower() == "m4a":
            converted_track = convert_audio_file_to_wav(
                os.path.join(os.path.dirname(__file__), f"../../{uploaded_file.filename}"), "m4a", new_audio_file)

        if uploaded_file.filename.split(".")[1].lower() == "mp3":
            converted_track = convert_audio_file_to_wav(
                os.path.join(os.path.dirname(__file__), f"../../{uploaded_file.filename}"), "mp3", new_audio_file)

        if uploaded_file.filename.split(".")[1].lower() == "ogg":
            converted_track = convert_audio_file_to_wav(
                os.path.join(os.path.dirname(__file__), f"../../{uploaded_file.filename}"), "ogg", new_audio_file)

        if converted_track is not None:
            audio_text = transcribe_audio(new_audio_file)
            delete_files([new_audio_file])
        else:
            audio_text = transcribe_audio(uploaded_file.filename)

        # deleting the file passed
        delete_files([uploaded_file.filename, new_audio_file])

        if selection == "generate-text":
            # returning the audio from the text
            return jsonify({"text_data": audio_text}), 200

    # return a message for an invalid 'selection'
    return jsonify({"message": f"{selection} not available"}), 404
