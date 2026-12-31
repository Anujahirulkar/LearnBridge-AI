import whisper
import os

def transcribe_audio_file(audio_path):
    """
    Transcribes the specified audio file using the Whisper model.
    """
    try:
        # 1. Load the Whisper model
        print("Loading Whisper model...")
        model = whisper.load_model("small")
        print("Model loaded successfully.")

        # 2. Transcribe the audio file
        print(f"Transcribing audio file: {audio_path}...")
        # FFmpeg handles the .webm format conversion for Whisper
        result = model.transcribe(audio_path)

        # 3. Print the resulting text
        transcribed_text = result["text"]
        print("\n--- Transcription Result ---")
        print(transcribed_text)
        print("--------------------------\n")

        return transcribed_text

    except FileNotFoundError:
        print(f"Error: The audio file '{audio_path}' was not found. Please ensure it exists.")
    except Exception as e:
        print(f"An error occurred during transcription: {e}")


# --- Main Execution ---
if __name__ == "__main__":
    # Define the path to your audio file
    # *** CHANGED TO REFLECT THE .WEBM EXTENSION ***
    audio_file = "t.webm"

    # Check if the audio file exists before attempting to transcribe
    if os.path.exists(audio_file):
        transcribe_audio_file(audio_file)
    else:
        print(f"Error: Audio file not found. Please make sure '{audio_file}' exists in the current directory.")
        print("If your file is named differently, update the 'audio_file' variable in the script.")