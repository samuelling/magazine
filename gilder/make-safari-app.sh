#!/bin/sh
# Wraps this folder as a Safari app extension (macOS + iOS) with Apple's converter.
# Run on a Mac with Xcode installed, from inside the gilder folder:  sh make-safari-app.sh
# Then in Xcode: pick your team under Signing & Capabilities, choose the macOS (or iOS) scheme, and Run.
# The Gild-er app opens once; enable the extension in Safari > Settings > Extensions.
set -e
cd "$(dirname "$0")"
xcrun safari-web-extension-converter . \
  --project-location ../gilder-safari \
  --app-name "Gild-er" \
  --bundle-identifier org.linglab.gilder \
  --swift --copy-resources --no-open
open ../gilder-safari/Gild-er/Gild-er.xcodeproj
