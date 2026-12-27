# Native simulator setup on this Mac

Initial inspection found an Intel x86_64 Mac running macOS 13.7.8 with only Apple Command Line Tools. Subsequent setup installed the Android tools and located Xcode 15.2. These are recorded setup results; current simulator state must be checked before resuming interrupted tests.

## iOS

Apple lists Xcode 15.2 as compatible with macOS Ventura 13.5 through Sonoma 14.x, including the iOS 17.2 simulator. Newer Xcode versions require newer macOS releases.

The user installed Xcode 15.2 in Downloads. `scripts/native-tools.sh` selects that installation through `DEVELOPER_DIR` without changing the global developer-tool setting. The iOS 17.2 runtime download completed, but its image was still verifying/registering before the tool interruption. Simulator boot and navigation remain unverified. Archived downloads are available at https://developer.apple.com/download/all/?q=Xcode%2015.2 .

This route is for a prebuilt Expo Go simulator smoke test. It is not a claim that this older Xcode can compile the project's React Native version. Native compilation/release requires a separately verified compatible Xcode/macOS toolchain.

Compatibility source: https://developer.apple.com/xcode/system-requirements/

## Android

Temurin Java 21 was downloaded from Adoptium's official distribution into the ignored `.local-tools` directory and extracted. It does not replace the Mac's existing Java installation.

The user explicitly approved Google's Android SDK licence. The official command-line tools passed the published SHA-256 check, and platform-tools, emulator 37.3.10 and the Android 15/API 35 default x86_64 system image were installed under `.local-tools/android-sdk`. The AVD is `Atrium_M0_API35`; its state is under `.local-tools/android-avd`. Licence reference: https://developer.android.com/studio#command-line-tools-only .

Android booted successfully and Expo Go 54.0.8 rendered Atrium's welcome screen. The complete tab/back navigation flow was started but no completed test report was confirmed before interruption. Native tooling and simulator screenshots remain local and ignored by Git.

The matching iOS Expo Go simulator application is version 54.0.7. Maestro 2.12.1 was installed locally with analytics disabled. Use `scripts/native-tools.sh` to supply Java, Android, Node and Xcode paths; `scripts/check-native.sh` runs `tests/native/m0.yaml` against an explicitly supplied device identifier. Metro excludes the downloaded tooling and QA output from its source scan.

```sh
# Terminal 1, after restoring the ignored local tool installations:
sh scripts/native-tools.sh npm run start -w @atrium/mobile -- --offline --port 8081

# Terminal 2, after booting the intended simulator:
sh scripts/native-tools.sh sh scripts/check-native.sh android emulator-5554
sh scripts/native-tools.sh sh scripts/check-native.sh ios SIMULATOR_UUID
```

Run only against disposable development simulators. Reports and screenshots are written to `artifacts/qa/native/`. A fresh clone does not include SDKs, Java, Expo Go downloads or Maestro; install those prerequisites separately before using these helpers.

## Native acceptance checklist

- [ ] iOS simulator installed and boots
- [x] Android emulator installed and boots
- [ ] Matching Expo Go loads the project without runtime errors
- [ ] Welcome content scrolls and navigation button is reachable
- [ ] All four tabs have correct labels and open their respective previews
- [ ] Back navigation returns to welcome
- [ ] No clipped text or unsafe-area overlap at phone size
- [ ] Capture screenshots and record simulator/OS versions

Metro successfully booted at localhost:8081 and was stopped after QA. Both Android/iOS bundles also exported again after the shared-token change. A running Metro server and exported bundles do not satisfy the unchecked simulator items above.
