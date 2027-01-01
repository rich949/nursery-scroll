#!/bin/sh
# sh models.sh <folder>: fetches the free voices and listeners that Natter's server uses. About 1.9 GB unpacked.
set -e
mkdir -p "$1"; cd "$1"
at=https://github.com/k2-fsa/sherpa-onnx/releases/download
get() { [ -d "$3" ] || { curl -fsSL --retry 3 "$at/$1/$2.tar.bz2" | tar xj; rm -rf "$2/test_wavs"; mv "$2" "$3"; }; }
get tts-models sherpa-onnx-supertonic-3-tts-int8-2026-05-11 voice &
get tts-models kokoro-int8-multi-lang-v1_0 voice-zh &
get tts-models vits-piper-cy_GB-gwryw_gogleddol-medium voice-cy &
get asr-models sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8 hear-europe &
get asr-models sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17 hear-asia &
get asr-models sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-v2-int8-2026-02-05 hear-any &
get asr-models sherpa-onnx-whisper-small hear-whisper &
for job in $(jobs -p); do wait "$job"; done
rm -f hear-whisper/small-encoder.onnx hear-whisper/small-decoder.onnx
for d in voice voice-zh voice-cy hear-europe hear-asia hear-any hear-whisper; do [ -d "$d" ] || { echo "$d is missing" >&2; exit 1; }; done
