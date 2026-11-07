#!/usr/bin/env bash
# ==============================================================================
# PDF Generation Script for Jitendra Kushwah's 1-Page Resumes
# Generates ATS-compliant, single-page PDFs directly from HTML/CSS/JS template
# ==============================================================================

set -e

# Default parameter
TRACK="${1:-mis}"           # 'mis', 'it_support', 'general_it'
WORKSPACE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CHROME_BIN="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
USER_DATA_DIR="/tmp/chrome-resume-profile"

if [ ! -f "$CHROME_BIN" ]; then
  echo "Error: Google Chrome not found at $CHROME_BIN"
  exit 1
fi

mkdir -p "$USER_DATA_DIR"

OUTPUT_NAME="Jitendra_Kushwah_${TRACK}_resume.pdf"
OUTPUT_PATH="${WORKSPACE_DIR}/${OUTPUT_NAME}"
INPUT_URL="file://${WORKSPACE_DIR}/index.html?track=${TRACK}"

echo "=================================================="
echo "Generating 1-Page Resume PDF..."
echo "Track:   $TRACK"
echo "Source:  $INPUT_URL"
echo "Output:  $OUTPUT_PATH"
echo "=================================================="

"$CHROME_BIN" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --allow-file-access-from-files \
  --no-pdf-header-footer \
  --user-data-dir="$USER_DATA_DIR" \
  --print-to-pdf="$OUTPUT_PATH" \
  "$INPUT_URL" 2>&1 | grep -v "ERROR:third_party/crashpad" || true

if [ -f "$OUTPUT_PATH" ]; then
  FILE_SIZE=$(ls -lh "$OUTPUT_PATH" | awk '{print $5}')
  echo "SUCCESS! 1-Page Resume generated: $OUTPUT_NAME ($FILE_SIZE)"
else
  echo "Error: Failed to generate PDF."
  exit 1
fi
