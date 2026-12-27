#!/bin/sh
set -eu

NATIVE_ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
NATIVE_PLATFORM=${1:?Usage: sh scripts/native-tools.sh sh scripts/check-native.sh android|ios DEVICE_ID}
NATIVE_DEVICE=${2:?Provide an emulator serial or iOS simulator UUID}

case "$NATIVE_PLATFORM" in
  android)
    NATIVE_APP_ID=host.exp.exponent
    adb -s "$NATIVE_DEVICE" reverse tcp:8081 tcp:8081
    ;;
  ios) NATIVE_APP_ID=host.exp.Exponent ;;
  *) echo 'Platform must be android or ios' >&2; exit 2 ;;
esac

mkdir -p "$NATIVE_ROOT/artifacts/qa/native"
exec maestro --device "$NATIVE_DEVICE" test \
  --format JUNIT \
  --output "$NATIVE_ROOT/artifacts/qa/native/$NATIVE_PLATFORM-report.xml" \
  --test-output-dir "$NATIVE_ROOT/artifacts/qa/native/$NATIVE_PLATFORM-run" \
  -e APP_ID="$NATIVE_APP_ID" \
  -e PLATFORM="$NATIVE_PLATFORM" \
  -e EXPO_URL=exp://127.0.0.1:8081 \
  -e SCREENSHOT_DIR="$NATIVE_ROOT/artifacts/qa/native" \
  "$NATIVE_ROOT/tests/native/m0.yaml"
