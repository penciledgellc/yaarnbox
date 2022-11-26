import os
import requests
from dotenv import load_dotenv

load_dotenv()

ASSEMBLY_AI_UPLOAD_ENDPOINT = "https://api.assemblyai.com/v2/upload"
ASSEMBLY_AI_TRANSCRIBE_ENDPOINT = "https://api.assemblyai.com/v2/transcript"
ASSEMBLY_AI_SUPPORTED_LANGUAGES = {
    "en": "English",
    "en_au": "English",
    "en_uk": "English",
    "en_us": "English",
    "es": "Spanish",
    "fr": "French",
    "de": "German",
    "it": "Italian",
    "pt": "Portuguese",
    "nl": "Dutch",
    "hi": "Hindi",
    "ja": "Japanese",
}


def transcribe_audio(audio_file, **kwargs):
    if audio_file is None:
        return {}

    def read_file(filename, chunk_size=5242880):
        with open(filename, 'rb') as _file:
            while True:
                data = _file.read(chunk_size)
                if not data:
                    break
                yield data

    auth_headers = {
        'authorization': os.environ.get("ASSEMBLY_AI_API_KEY")
    }

    def upload():
        upload_response = requests.post(
            ASSEMBLY_AI_UPLOAD_ENDPOINT,
            headers=auth_headers,
            data=read_file(filename=audio_file)
        )

        return upload_response.json()["upload_url"]

    uploaded_file_data_url = upload()

    json = {}
    language_passed = kwargs.get("language")

    if language_passed is not None:
        json = {
            "audio_url": uploaded_file_data_url,
            "language_code": language_passed
        }
    else:
        json = {
            "audio_url": uploaded_file_data_url,
            "language_detection": True
        }

    def transcribe(passed_json):
        transcribe_headers = auth_headers
        transcribe_headers["content-type"] = "application/json"

        transcript_response = requests.post(
            ASSEMBLY_AI_TRANSCRIBE_ENDPOINT,
            json=passed_json,
            headers=transcribe_headers
        )

        return transcript_response.json()["id"]

    def get_current_status_of_transcribe_task(task_id):
        poll_response = requests.get(
            ASSEMBLY_AI_TRANSCRIBE_ENDPOINT + "/" + task_id,
            headers=auth_headers
        )
        return poll_response.json()

    def get_transcription_results():
        current_transcript_id, transcription_not_done = transcribe(passed_json=json), True

        while transcription_not_done:
            current_poll_response = get_current_status_of_transcribe_task(current_transcript_id)
            if current_poll_response["status"] == "completed":
                return current_poll_response, None
            elif current_poll_response["status"] == "error":
                return "Couldn't transcribe your file", current_poll_response["error"]

    assembly_ai_transcribe_results, error = get_transcription_results()

    if error:
        return {
            "error": assembly_ai_transcribe_results
        }

    response = {
        "text": assembly_ai_transcribe_results["text"],
        "language_used": ASSEMBLY_AI_SUPPORTED_LANGUAGES[assembly_ai_transcribe_results["language_code"]],
        "accuracy": round(assembly_ai_transcribe_results["confidence"], 3),
    }

    return response
