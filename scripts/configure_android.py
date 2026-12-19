import os, re
from PIL import Image

# A. Patch AndroidManifest.xml
manifest_path = "android/app/src/main/AndroidManifest.xml"
assert os.path.exists(manifest_path), f"Missing {manifest_path}"
src = open(manifest_path, "r", encoding="utf-8").read()

perms = [
    '<uses-permission android:name="android.permission.INTERNET" />',
    '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />',
    '<uses-permission android:name="android.permission.RECORD_AUDIO" />',
    '<uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />',
]
inject = "\n".join(p for p in perms if p not in src)
if inject:
    src = src.replace("<application", inject + "\n\n    <application", 1)
src = src.replace('android:usesCleartextTraffic="true"', 'android:usesCleartextTraffic="false"')
open(manifest_path, "w", encoding="utf-8").write(src)
print("OK: AndroidManifest.xml patched (RECORD_AUDIO + network + no cleartext)")

# B. Install branded launcher icons into all Android mipmap densities
res_root = "android/app/src/main/res"
icon_src = "resources/icon-1024.png"
if os.path.exists(icon_src) and os.path.exists(res_root):
    sizes = {
        "mipmap-mdpi": 48,
        "mipmap-hdpi": 72,
        "mipmap-xhdpi": 96,
        "mipmap-xxhdpi": 144,
        "mipmap-xxxhdpi": 192,
    }
    with Image.open(icon_src) as im:
        im = im.convert("RGBA")
        for folder, px in sizes.items():
            d = os.path.join(res_root, folder)
            os.makedirs(d, exist_ok=True)
            resized = im.resize((px, px), Image.LANCZOS)
            resized.save(os.path.join(d, "ic_launcher.png"), "PNG")
            resized.save(os.path.join(d, "ic_launcher_round.png"), "PNG")
            resized.save(os.path.join(d, "ic_launcher_foreground.png"), "PNG")
    print("OK: Branded launcher icons installed into mipmap-* folders")

# C. Install branded splash screen drawable
splash_src = "resources/splash-1080x1920.png"
if os.path.exists(splash_src) and os.path.exists(res_root):
    d = os.path.join(res_root, "drawable")
    os.makedirs(d, exist_ok=True)
    with Image.open(splash_src) as sp:
        sp.convert("RGB").save(os.path.join(d, "splash.png"), "PNG")
    print("OK: Branded splash screen installed into drawable/splash.png")
