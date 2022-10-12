from flask import Blueprint, request, jsonify, send_from_directory, send_file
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

        converted_audio, new_audio_file, audio_text = False, "new-audio-file.wav", ""

        if uploaded_file.filename.split(".")[1].lower() == "m4a":
            convert_audio_file_to_wav(os.path.join(os.path.dirname(__file__), f"../../{uploaded_file.filename}"), "m4a",
                                      new_audio_file)
            converted_audio = True

        if uploaded_file.filename.split(".")[1].lower() == "mp3":
            convert_audio_file_to_wav(os.path.join(os.path.dirname(__file__), f"../../{uploaded_file.filename}"), "mp3",
                                      new_audio_file)
            converted_audio = True

        if uploaded_file.filename.split(".")[1].lower() == "ogg":
            convert_audio_file_to_wav(os.path.join(os.path.dirname(__file__), f"../../{uploaded_file.filename}"), "ogg",
                                      new_audio_file)
            converted_audio = True

        if converted_audio:
            try:
                audio_text = transcribe_audio(new_audio_file)
            except Exception:
                # deleting the file passed
                delete_files([uploaded_file.filename])

                return jsonify({"message": "An error occurred while trying to generate your text file."}), 400

            delete_files([new_audio_file])
        else:
            try:
                audio_text = transcribe_audio(uploaded_file.filename)
            except Exception:
                # deleting the file passed
                delete_files([uploaded_file.filename])

                return jsonify({"message": "An error occurred while trying to generate your text file."}), 400

        # deleting the file passed
        delete_files([uploaded_file.filename])

        try:
            delete_files([new_audio_file])
        except FileNotFoundError:
            pass

        new_text_file = "audio-text-file.txt"

        try:
            # delete previously generated text files to save space
            delete_files([new_text_file])
        except FileNotFoundError:
            pass

        if selection == "generate-text":
            with open(new_text_file, mode="w") as file:
                file.write(audio_text)

            # returning the text file of the audio
            return send_file(os.path.join(os.path.dirname(__file__), f"../../{new_text_file}"))

    # return a message for an invalid 'selection'
    return jsonify({"message": f"{selection} not available"}), 404
