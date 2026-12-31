
# import whisper
# import os
# import sys
# import json

# # --- CONFIG ---
# # The model size (e.g., 'small', 'base') should be based on VRAM/speed trade-off
# MODEL_SIZE = "small" 

# def transcribe_audio_file(audio_path: str):
#     """
#     Transcribes the specified audio file using the local Whisper model.
#     """
#     # 1. Load the Whisper model
#     # Note: Model loading is slow. In a production environment, this should be done once.
#     try:
#         model = whisper.load_model(MODEL_SIZE)
#     except Exception as e:
#         # Send error to standard error stream
#         print(json.dumps({"error": f"Failed to load Whisper model '{MODEL_SIZE}': {e}"}), file=sys.stderr)
#         return ""

#     try:
#         # 2. Transcribe the audio file
#         # Whisper automatically handles format conversion via FFmpeg
#         result = model.transcribe(audio_path)
        
#         # 3. Return the resulting text
#         transcribed_text = result["text"].strip()
        
#         return transcribed_text

#     except Exception as e:
#         print(json.dumps({"error": f"Transcription failed: {e}"}), file=sys.stderr)
#         return ""


# if __name__ == "__main__":
#     # The Node.js server passes the audio file path as the first argument (sys.argv[1])
#     if len(sys.argv) > 1:
#         audio_file_path = sys.argv[1]
        
#         # Ensure the path is valid before proceeding
#         if os.path.exists(audio_file_path):
#             transcription = transcribe_audio_file(audio_file_path)
            
#             # Print result to standard output (stdout) for Node.js to capture
#             if transcription:
#                 print(transcription)
#             else:
#                 print(json.dumps({"error": "Transcription returned empty result."}), file=sys.stderr)
#         else:
#             print(json.dumps({"error": f"Input file not found at {audio_file_path}"}), file=sys.stderr)
#     else:
#         print(json.dumps({"error": "No audio file path provided."}), file=sys.stderr)


import whisper
import sys
import os
import json
import warnings
import io

# --- FIX: UNICODE ENCODING FOR WINDOWS ---
# This prevents 'charmap' errors by forcing the terminal output to UTF-8
if sys.platform == "win32":
    sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
    sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

# --- CONFIGURATION ---
# "tiny" is the fastest model. Use "base" or "small" for higher accuracy if needed.
MODEL_SIZE = "tiny" 

# Suppress FP16 warnings when running on systems without a dedicated GPU (CPU mode)
warnings.filterwarnings("ignore", message="FP16 is not supported on CPU; using FP32 instead")

def transcribe_and_translate(file_path):
    """
    Loads the Whisper model and processes the audio file.
    The task is set to "translate" to ensure the output is always English text,
    regardless of the source audio language.
    """
    if not os.path.exists(file_path):
        print(f"Error: File not found at {file_path}", file=sys.stderr)
        return None

    try:
        # Load the model into memory. 
        # Note: The first run will trigger a one-time download of the model (~75MB).
        model = whisper.load_model(MODEL_SIZE)
        
        # Transcribe the audio and translate to English.
        # task="translate" is the key parameter for English output.
        result = model.transcribe(file_path, fp16=False, task="translate")
        
        return result["text"].strip()
    except Exception as e:
        print(f"Transcription Error: {str(e)}", file=sys.stderr)
        return None

if __name__ == "__main__":
    # Ensure a file path was provided via command line arguments
    if len(sys.argv) < 2:
        print("Usage: python whisper_stt.py <path_to_audio_file>", file=sys.stderr)
        sys.exit(1)

    audio_input_path = sys.argv[1]
    
    # Start the transcription and translation process
    transcript = transcribe_and_translate(audio_input_path)
    
    if transcript:
        # Print the final English text to stdout for the Node.js server to capture
        # Standard print now uses UTF-8 thanks to the fix at the top of the script
        print(transcript)
    else:
        sys.exit(1)








# import whisper
# import sys
# import os
# import io
# import warnings

# # Force UTF-8 encoding for Windows to prevent charmap errors
# if sys.platform == "win32":
#     sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
#     sys.stderr = io.TextIOWrapper(sys.stderr.buffer, encoding='utf-8')

# # --- CONFIGURATION ---
# # Use "base" (fast) or "small" (accurate) to prevent hallucinations
# MODEL_SIZE = "base" 

# warnings.filterwarnings("ignore", message="FP16 is not supported on CPU")

# def transcribe(file_path):
#     if not os.path.exists(file_path):
#         print(f"Error: File not found at {file_path}", file=sys.stderr)
#         return None

#     try:
#         model = whisper.load_model(MODEL_SIZE)
        
#         # temperature=0.0 makes the output consistent and reduces hallucinations
#         # condition_on_previous_text=False prevents the model from repeating old lines
#         result = model.transcribe(
#             file_path, 
#             fp16=False, 
#             temperature=0.0,
#             condition_on_previous_text=False
#         )
        
#         return result["text"].strip()
#     except Exception as e:
#         print(f"Whisper Error: {str(e)}", file=sys.stderr)
#         return None

# if __name__ == "__main__":
#     if len(sys.argv) < 2:
#         sys.exit(1)

#     audio_path = sys.argv[1]
#     transcript = transcribe(audio_path)
    
#     if transcript:
#         print(transcript)
#     else:
#         sys.exit(1)