import speech_recognition as sr
from pydub.silence import split_on_silence
import shutil
from pydub import AudioSegment
import os
import sys

sys.path.append(os.path.join(os.path.dirname(__file__), "../../static/external_packages/ffmpeg/bin/"))
AudioSegment.converter = os.path.join(os.path.dirname(__file__), "../../static/external_packages/ffmpeg/bin/ffmpeg.exe")
AudioSegment.ffmpeg = os.path.join(os.path.dirname(__file__), "../../static/external_packages/ffmpeg/bin/ffmpeg.exe")
AudioSegment.ffprobe = os.path.join(os.path.dirname(__file__), "../../static/external_packages/ffmpeg/bin/ffprobe.exe")


def transcribe_audio(audio_file):
    r = sr.Recognizer()

    # open the audio file using pydub
    sound = AudioSegment.from_wav(audio_file)

    # split audio sound where silence is 700 milliseconds or more and get chunks
    chunks = split_on_silence(sound, min_silence_len=500, silence_thresh=sound.dBFS - 14, keep_silence=500)
    folder_name = "audio-chunks"

    # create a directory to store the audio chunks
    if not os.path.isdir(folder_name):
        os.mkdir(folder_name)

    whole_text = ""

    # process each chunk
    for i, audio_chunk in enumerate(chunks, start=1):
        # export audio chunk and save it in the `folder_name` directory.
        chunk_filename = os.path.join(folder_name, f"chunk{i}.wav")
        audio_chunk.export(chunk_filename, format="wav")

        # recognize the chunk
        with sr.AudioFile(chunk_filename) as source:
            audio_listened = r.record(source)
            # try converting it to text
            try:
                text = r.recognize_google(audio_listened)
            except sr.UnknownValueError as e:
                print("Error:", str(e))
            else:
                text = f"{text.capitalize()}. "
                whole_text += text

    # deleting the 'folder_name' directory
    shutil.rmtree(folder_name)

    # return the text for all chunks detected
    return whole_text


def convert_audio_file_to_wav(input_audio_file, input_audio_file_type, output_audio_file):
    audio_file = AudioSegment.from_file(input_audio_file, format=input_audio_file_type)
    audio_file.export(output_audio_file, format="wav")
