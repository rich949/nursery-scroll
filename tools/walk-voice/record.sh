#!/bin/sh
# Records any line in The Nature Walk that doesn't have a recording yet. Add --all to redo the lot, say after changing the voice.
# Needs Python 3, Node and ffmpeg. The first run downloads the Kokoro voice model (about 350 MB, Apache 2.0 licence).
set -e
here=$(cd "$(dirname "$0")" && pwd); m=${VOICE_MODELS:-$HOME/.cache/walk-voice}; mkdir -p "$m"
from=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -f "$m/kokoro.onnx" ] || { curl -fL -o "$m/k.part" $from/kokoro-v1.0.onnx && mv "$m/k.part" "$m/kokoro.onnx"; }
[ -f "$m/voices.bin" ] || { curl -fL -o "$m/v.part" $from/voices-v1.0.bin && mv "$m/v.part" "$m/voices.bin"; }
[ -d "$m/env" ] || { python3 -m venv "$m/env" && "$m/env/bin/pip" install -q kokoro-onnx soundfile; }
"$m/env/bin/python" "$here/record.py" "$m" "$@"
[ -n "$PARTS" ] || node "$here/pack.mjs" # if you split the job with PART and PARTS, run pack.mjs yourself when they've all finished
