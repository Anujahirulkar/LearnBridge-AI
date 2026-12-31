import subprocess
import whisper
import os
import sys

# --- Configuration ---
# Model 'base' is recommended for speed on CPU.
MODEL_NAME = "base"  
# Final audio filename
OUTPUT_AUDIO = "extracted_audio.mp3"
# The Netscape-formatted cookie file you exported.
COOKIE_FILE = "cookies.txt" 

def extract_audio_with_child_process(youtube_url):
    """
    Uses yt-dlp and FFmpeg via child process to download and extract audio.
    Includes fixes for bot detection and signature solving errors.
    """
    print(f"--- 1. Extracting Audio from: {youtube_url} ---")
    
    if not os.path.exists(COOKIE_FILE):
        print(f"❌ Error: {COOKIE_FILE} not found! Export it to this folder.")
        return False

    # UPDATED COMMAND: Added --no-check-certificate and flexible format logic.
    command = [
        "yt-dlp",
        "--cookies", COOKIE_FILE,    # Proves you are not a bot.
        "--no-check-certificate",     # Bypasses SSL network issues.
        "-f", "ba/b",                 # Fallback logic to find best available audio.
        "-x",                         # Extract audio only.
        "--audio-format", "mp3",      # Convert to MP3 using FFmpeg.
        "--audio-quality", "192K",
        "--no-playlist",              # Prevent downloading entire playlists.
        "-o", "temp_video.%(ext)s", 
        youtube_url
    ]

    try:
        # shell=True is mandatory for Windows to link Node.js to yt-dlp.
        result = subprocess.run(command, capture_output=True, text=True, check=True, shell=True)
        
        if os.path.exists("temp_video.mp3"):
            if os.path.exists(OUTPUT_AUDIO): 
                os.remove(OUTPUT_AUDIO)
            os.rename("temp_video.mp3", OUTPUT_AUDIO)
            print(f"✅ Success: Audio extracted to {OUTPUT_AUDIO}")
            return True
        else:
            print("❌ Error: Audio file not created. Verify FFmpeg installation.")
            return False

    except subprocess.CalledProcessError as e:
        # Prints stderr to help debug signature/JS runtime issues.
        print(f"❌ Subprocess Error: {e.stderr}")
        return False

def transcribe_with_whisper(audio_path):
    """
    Loads Whisper and transcribes the extracted .mp3 file.
    """
    if not os.path.exists(audio_path):
        print(f"❌ File {audio_path} not found.")
        return

    print(f"--- 2. Loading Whisper ({MODEL_NAME}) ---")
    # Load model on CPU.
    model = whisper.load_model(MODEL_NAME, device="cpu") 
    
    print(f"--- 3. Transcribing {audio_path} ---")
    # fp16=False is essential for stable CPU processing.
    result = model.transcribe(audio_path, fp16=False)
    
    print("\n--- Transcription Result ---")
    print(result["text"])
    print("--------------------------\n")
    return result["text"]

# --- Execution ---
if __name__ == "__main__":
    url = input("Paste YouTube URL here: ").strip()
    
    if url:
        if extract_audio_with_child_process(url):
            transcribe_with_whisper(OUTPUT_AUDIO)
            
            # Clean up temporary audio file
            if os.path.exists(OUTPUT_AUDIO):
                os.remove(OUTPUT_AUDIO)
                print("--- 4. Temporary audio file removed. ---")
    else:
        print("Invalid URL.")