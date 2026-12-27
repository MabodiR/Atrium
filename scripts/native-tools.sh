#!/bin/sh
set -eu

NATIVE_ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
export ANDROID_HOME="$NATIVE_ROOT/.local-tools/android-sdk"
export ANDROID_USER_HOME="$NATIVE_ROOT/.local-tools/android-user"
export ANDROID_AVD_HOME="$NATIVE_ROOT/.local-tools/android-avd"
export MAESTRO_CLI_NO_ANALYTICS=1
export MAESTRO_CLI_ANALYSIS_NOTIFICATION_DISABLED=true

for NATIVE_JDK in "$NATIVE_ROOT"/.local-tools/java/*/Contents/Home; do
  if [ -x "$NATIVE_JDK/bin/java" ]; then
    export JAVA_HOME="$NATIVE_JDK"
    PATH="$JAVA_HOME/bin:$PATH"
    break
  fi
done

if [ -d /Applications/Xcode.app/Contents/Developer ]; then
  export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
elif [ -d "$HOME/Downloads/Xcode.app/Contents/Developer" ]; then
  export DEVELOPER_DIR="$HOME/Downloads/Xcode.app/Contents/Developer"
fi

NATIVE_NODE_VERSION=$(cat "$NATIVE_ROOT/.nvmrc")
NATIVE_NODE_BIN="$HOME/.nvm/versions/node/v$NATIVE_NODE_VERSION/bin"
if [ -d "$NATIVE_NODE_BIN" ]; then
  PATH="$NATIVE_NODE_BIN:$PATH"
fi
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$NATIVE_ROOT/.local-tools/maestro/bin:$PATH"

exec "$@"
