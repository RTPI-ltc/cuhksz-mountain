"""Decode the public master and check frame continuity and the final link."""
import os
import sys
import subprocess
import cv2
import numpy as np

path = sys.argv[1] if len(sys.argv) > 1 else 'media/shenxian.mp4'
src = cv2.VideoCapture(path)
assert src.isOpened(), path
fps = src.get(cv2.CAP_PROP_FPS)
assert abs(fps - 30) < .001
target = 'https://rtpi-ltc.github.io/cuhksz-mountain/delivery.html#order-2-gate'
w, h = int(src.get(cv2.CAP_PROP_FRAME_WIDTH)), int(src.get(cv2.CAP_PROP_FRAME_HEIGHT))
assert (w, h) in [(1920, 1080), (1080, 1920)], (w, h)
vertical = h > w
decoded = {width: [] for width in ([360, 720, 1080] if vertical else [640, 1280, 1920])}
detector = cv2.QRCodeDetector()
activity, contrast = [], []
last = None
count = 0
while True:
    ok, image = src.read()
    if not ok:
        break
    assert image.shape == (h, w, 3), image.shape
    sample = cv2.resize(image, (w//10, h//10), interpolation=cv2.INTER_AREA)
    gray = cv2.cvtColor(sample, cv2.COLOR_BGR2GRAY)
    # Ignore the on-screen captions and progress bar in the blank-frame check.
    contrast.append(np.std(gray[h//64:h//14, w//75:w//12]))
    if last is not None:
        activity.append(cv2.absdiff(gray, last).mean())
    last = gray
    if 33 * fps <= count and count % 12 == 0:
        for width, hits in decoded.items():
            small = cv2.resize(image, (width, width*h//w), interpolation=cv2.INTER_AREA)
            value = detector.detectAndDecode(small)[0]
            if value:
                assert value == target, (count, width, value)
                hits.append(count)
    count += 1
src.release()
print('Frames', count, 'at', fps, 'fps. Dimmest contrast', round(min(contrast), 2))
print('Decoded QR frames by playback width', decoded)
assert count == 1080, count
assert min(contrast) > 6, (np.argmin(contrast), min(contrast))
assert min(map(len, decoded.values())) >= 3
assert min(np.convolve(activity, np.ones(9), 'valid')) > .05, 'Stationary sequence'
# Verify the decoded soundtrack too. A missing stream is a hard failure.
sound = subprocess.check_output([os.environ.get('FFMPEG', 'ffmpeg'), '-v', 'error', '-i', path,
                                 '-map', '0:a:0', '-ar', '48000', '-ac', '2', '-f', 'f32le', '-'])
stereo = np.frombuffer(sound, dtype='<f4').reshape(-1, 2)
rms = np.sqrt(np.mean(stereo**2, axis=0))
print('Decoded stereo', round(len(stereo)/48000, 3), 's, RMS', rms, 'peak', np.max(abs(stereo)))
assert abs(len(stereo) - 36*48000) < 1500
assert np.all(rms > .01) and np.isfinite(stereo).all()
assert np.max(abs(stereo)) < 1
