# Releasing the Android app

The app checks this repository's latest GitHub release, downloads the APK and hands it to
Android's installer. Android accepts an update only if it is signed with the same key as the
installed app, so every release must use one key.

## Once: make the key

On your own computer, with Java installed:

```
keytool -genkeypair -v -keystore release.keystore -alias jainkundali -keyalg RSA -keysize 4096 -validity 10000
```

Keep `release.keystore` and its password somewhere safe and never commit them. If the key is
lost, nobody's installed app can be updated again.

In GitHub, open Settings, Secrets and variables, Actions, and add:

| Secret | Value |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | the output of `base64 -w0 release.keystore` (on a Mac: `base64 -i release.keystore`) |
| `ANDROID_KEYSTORE_PASSWORD` | the keystore password |
| `ANDROID_KEY_ALIAS` | `jainkundali` |
| `ANDROID_KEY_PASSWORD` | the key password (the same one, unless you chose another) |

## Each release

1. Raise `versionCode` and `versionName` in `android/app/build.gradle.kts` and merge.
2. Push a tag that matches: `v3.0.0` for `versionName = "3.0.0"`.

The workflow stops if the tag and version differ or a secret is missing.

## Moving from 2.x

Releases up to 2.4.0 were signed with a throwaway key made on the build machine. Android will
refuse to install 3.0.0 over them, so the old app has to be removed once. That also removes its
saved profiles and japa records. From 3.0.0 on, updates install in place and keep them.

## Building locally

```
npm ci && npm run build:android     # puts the kundali screens in the app
cd android && gradle assembleDebug
```

A debug build has a different key, so it cannot install a published release over itself; the
app says so.
