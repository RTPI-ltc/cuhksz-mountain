"""Decode the three campus walks and check the map, chapter cuts and timing."""
import sys
import cv2
import numpy as np

filename = sys.argv[1] if len(sys.argv) > 1 else 'media/upper-walk.mp4'
clip = cv2.VideoCapture(filename)
assert clip.isOpened(), filename
assert abs(clip.get(cv2.CAP_PROP_FPS) - 30) < .001
width = int(clip.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(clip.get(cv2.CAP_PROP_FRAME_HEIGHT))
assert width * 9 == height * 16 and height >= 810, (width, height)
# Each run begins at its own on-foot position. There are two switches of
# scene. The view can remain very still at a service window and in the lift.
starts = [0, 699, 1933, 3624]
last = None
motion, coverage, mean, plan, markers = [], [], [], [], []
while True:
    ok, img = clip.read()
    if not ok:
        break
    assert img.shape == (height, width, 3)
    # Sample without scaling to preserve small high-saturation map markings.
    thumb = img[::6, ::6]
    left = int(img.shape[1] * 1376 / 1920)
    view = cv2.cvtColor(thumb[:, :left//6], cv2.COLOR_BGR2GRAY)
    mean.append(view.mean())
    motion.append(np.abs(view.astype(float)-last).mean() if last is not None else 0.)
    last = view
    col = img[round(height*220/1080):round(height*680/1080), round(width*1418/1920):round(width*1878/1920)]
    plan.append(col[::4, ::4].std())
    b, g, r = cv2.split(col[::2, ::2])
    blue = (b > 171) & (r < 57) & (g > 77) & (g < 161)
    coverage.append(blue.sum())
    y, x = blue.nonzero()
    markers.append([x.mean(), y.mean()] if len(x) > 5 else [np.nan, np.nan])
clip.release()
assert len(mean) == starts[-1], len(mean)
assert min(mean) > 13 and max(mean) < 250, (min(mean), max(mean))
assert min(plan) > 9, min(plan)
positions = np.array(markers)
for start, end in zip(starts, starts[1:]):
    present = np.mean(np.array(coverage[start:end]) > 5)
    assert present > .74, (start, present)
    pts = positions[start:end]
    extent = np.nanmax(pts, axis=0)-np.nanmin(pts, axis=0)
    assert min(extent) > 45, extent
    assert max(motion[start+1:end]) > 2
    if start:
        assert motion[start] > 20, (start, motion[start])
    print(f'From frame {start}, visible marker {present:.1%}, map span in sample pixels {extent.round(1)}')
print(filename, width, height, len(mean), 'frames, mean brightness', round(min(mean), 1), round(max(mean), 1))
