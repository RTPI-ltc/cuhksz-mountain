"""Pack this project's binary GLTFExporter output without atlas resampling.

Each building gets its own millimetre-scale origin. Horizontal seams shared
with terrain and the longest roads retain their original full precision.
PNG scanlines are losslessly repacked. No pixel or detail reduction. Requires Python 3 and numpy.
"""
import argparse
import json
import math
import struct
import zlib
from collections import Counter
from pathlib import Path

import numpy as np


def compact_png(source):
    """Preserve every filtered byte, palette and colour profile from Chrome."""
    signature = b'\x89PNG\r\n\x1a\n'
    if source[:8] != signature:
        return source
    offset = 8
    payload, chunks = bytearray(), []
    first = None
    while offset + 12 <= len(source):
        size, kind = struct.unpack_from('>I4s', source, offset)
        end = offset + 12 + size
        assert end <= len(source)
        if kind == b'IDAT':
            if first is None:
                first = len(chunks)
            payload.extend(source[offset + 8:end - 4])
        else:
            chunks.append(source[offset:end])
        offset = end
        if kind == b'IEND':
            break
    if not payload:
        return source
    pixels = zlib.decompress(payload)
    compressed = zlib.compress(pixels, 9)
    if len(compressed) >= len(payload):
        return source
    assert zlib.decompress(compressed) == pixels
    data = b'IDAT' + compressed
    chunks.insert(first, struct.pack('>I', len(compressed)) + data + struct.pack('>I', zlib.crc32(data)))
    return signature + b''.join(chunks)


class Campus:
    components = {5120: 'i1', 5121: 'u1', 5122: '<i2', 5123: '<u2', 5125: '<u4', 5126: '<f4'}
    sizes = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}

    def __init__(self, path):
        data = path.read_bytes()
        tag, version, length, size, kind = struct.unpack_from('<4sIII4s', data)
        assert (tag, version, length, kind) == (b'glTF', 2, len(data), b'JSON')
        self.doc = json.loads(data[20:20+size])
        assert data[24+size:28+size] == b'BIN\0'
        self.data = memoryview(data)[28+size:]
        self.binary = bytearray()
        self.views, self.accessors, self.stats = [], [], Counter()
        self.errors = Counter()
        self.palette = {}

    def stream(self, index):
        view = self.doc['bufferViews'][index]
        start = view.get('byteOffset', 0)
        return self.data[start:start+view['byteLength']]

    def read(self, index):
        acc = self.doc['accessors'][index]
        count, width = acc['count'], self.sizes[acc['type']]
        view = self.doc['bufferViews'][acc['bufferView']]
        dtype = np.dtype(self.components[acc['componentType']])
        stride = view.get('byteStride', width*dtype.itemsize)
        return np.ndarray((count, width), dtype, buffer=self.stream(acc['bufferView']),
                          offset=acc.get('byteOffset', 0), strides=(stride, dtype.itemsize))

    def put(self, data, **attrs):
        self.binary.extend(b'\0'*(-len(self.binary) % 4))
        view = dict(buffer=0, byteOffset=len(self.binary), byteLength=len(data), **attrs)
        self.views.append(view)
        self.binary.extend(data)
        return len(self.views)-1

    def emit(self, name, a):
        code = next(k for k, d in self.components.items() if a.dtype == np.dtype(d))
        desc = next(k for k, n in self.sizes.items() if a.shape[1] == n)
        info = dict(componentType=code, type=desc, count=len(a))
        if name == 'indices':
            view = self.put(a.tobytes(), target=34963)
        else:
            if code != 5126:
                info['normalized'] = True
            # glTF requires four-byte vertex alignment including VEC3 signed
            # byte normals and VEC3 signed short positions.
            if a.shape[1] * a.itemsize % 4:
                a = np.pad(a, ((0, 0), (0, 1)))
            view = self.put(a.tobytes(), target=34962, byteStride=a.shape[1]*a.itemsize)
            if name == 'POSITION':
                info['min'], info['max'] = a[:, :3].min(axis=0).tolist(), a[:, :3].max(axis=0).tolist()
        info['bufferView'] = view
        self.accessors.append(info)
        return len(self.accessors)-1

    def localize(self, a, node, idx):
        pos = a['POSITION'].astype('f8')
        center = (pos.min(axis=0)+pos.max(axis=0))*.5
        radius = np.ptp(pos, axis=0).max()*.5
        trees = node.get('name', '').startswith(('Canopy ', 'Avenue foliage '))
        # Powers of two keep adjacent groups on concentric grids.
        step = 2.0**math.ceil(math.log2(max(.5, radius)/32765))
        if any(k in node for k in ('matrix', 'translation', 'rotation', 'scale', 'children')) or step > 1/256:
            return
        origin = np.round(center/step)*step
        pts = np.round((pos-origin)/step)
        assert np.max(np.abs(pts)) <= 32767
        # Very small letters, ornaments, rail ends and clipped paving beside
        # a bend occasionally need the original floats. Never collapse a face
        # or change its direction appreciably to save a few bytes.
        def cross(p):
            t = p[idx]
            return np.cross(t[:, 1]-t[:, 0], t[:, 2]-t[:, 0])
        u, v = cross(pos), cross(pts)
        if np.any(np.sum(u*v, axis=1) <= .995*np.linalg.norm(u, axis=1)*np.linalg.norm(v, axis=1)):
            return
        # Moving a planar panel onto the local grid can turn a very thin
        # rectangle into a pair of bent triangles. If that would force us
        # to store several normals per corner, exact positions can actually
        # be smaller. Do not bend such groups just for shorter coordinates.
        if not trees:
            v /= np.linalg.norm(v, axis=1)[:, None]
            u /= np.linalg.norm(u, axis=1)[:, None]
            normals = a['NORMAL'][idx]
            flat = np.max(np.abs(normals-u[:, None]), axis=(1, 2)) <= .5/127
            bend = np.max(np.abs(normals-v[:, None]), axis=(1, 2)) > .5/127
            if np.mean(flat & bend) > .072:
                return
        key = 'tree' if trees else 'building'
        err = np.max(np.abs(pos-(pts*step+origin)))
        self.errors[key] = max(self.errors[key], err)
        a['POSITION'] = pts.astype('<i2')
        node.update(translation=origin.tolist(), scale=[step*32767]*3)

    @staticmethod
    def weld(a, triangles):
        # A complete match includes texture seams, colours and smooth normals.
        keys = np.hstack([np.ascontiguousarray(v).view('u1') for v in a.values()])
        _, pick, inv = np.unique(keys.view('V'+str(keys.shape[1])).ravel(),
                                 return_index=True, return_inverse=True)
        # Preserve first use, so neighbouring triangles remain cache-friendly.
        order = np.argsort(pick)
        out = {k: v[pick[order]] for k, v in a.items()}
        faces = np.argsort(order)[inv.ravel()[triangles]]
        return out, faces

    def primitive(self, q, node):
        assert q.get('mode', 4) == 4
        a = {k: self.read(v) for k, v in q['attributes'].items()}
        count = len(a['POSITION'])
        idx = self.read(q['indices']) if 'indices' in q else np.arange(count)
        idx = idx.reshape(-1, 3)
        self.stats['before'] += count
        self.stats['triangles'] += len(idx)
        verts = a['POSITION'][idx].astype('f8')
        cross = np.cross(verts[:, 1]-verts[:, 0], verts[:, 2]-verts[:, 0])
        ok = np.any(cross != 0, axis=1)
        self.stats['source_zero_area'] += np.count_nonzero(~ok)
        idx = idx[ok]
        # A shared prototype lives in tree-local space. Moving its node
        # would also transform all instance translations. Keep its original
        # coordinates, store the full placement transforms once per cell.
        if 'EXT_mesh_gpu_instancing' not in node.get('extensions', {}):
            self.localize(a, node, idx)
        # Recompute the final geometric normal from the packed coordinates.
        # Even on planar quads, the exporter has minute float32 deviations
        # at campus scale. Omit a normal only when *every* vertex is within
        # half one step of its signed-byte encoding. Keep genuine gradients
        # on curved walls, terrain, foliage, and panels bent by quantization.
        points = a['POSITION'][idx].astype('f8')
        vector = np.cross(points[:, 1]-points[:, 0], points[:, 2]-points[:, 0])
        vector /= np.linalg.norm(vector, axis=1)[:, None]
        error = np.max(np.abs(a['NORMAL'][idx] - vector[:, None]), axis=(1, 2))
        smooth = error > .5/127
        a['NORMAL'] = np.round(np.clip(a['NORMAL'], -1, 1)*127).astype('i1')
        if 'baseColorTexture' not in self.doc['materials'][q['material']]['pbrMetallicRoughness']:
            a.pop('TEXCOORD_0', None)
        uv = a.get('TEXCOORD_0')
        if uv is not None and uv.min() >= 0 and uv.max() <= 1:
            a['TEXCOORD_0'] = np.round(uv*65535).astype('<u2')
        if 'COLOR_0' in a and np.all(a['COLOR_0'] == 255):
            del a['COLOR_0']

        # Break a 513x513 ground mesh into bands. Repeated boundary vertices
        # have identical coordinates and normals. Indices now fit in 16 bits.
        parts = []
        def band(triangles, attr, data):
            selected, inv = np.unique(triangles, return_inverse=True)
            if len(selected) > 65535:
                mid = len(triangles)//2
                band(triangles[:mid], attr, data)
                band(triangles[mid:], attr, data)
                return
            self.stats['after'] += len(selected)
            attrs = {k: self.emit(k, v[selected]) for k, v in attr.items()}
            link = self.emit('indices', inv.reshape(-1, 1).astype('<u2'))
            parts.append(dict(data, attributes=attrs, indices=link))

        def group(triangles, attr):
            # Large single-colour runs can use the material base colour.
            # This keeps all triangle attributes, including texture seams.
            mat = self.doc['materials'][q['material']]
            values = attr.get('COLOR_0')
            # Preserve triangle order in transparent draws. Restrict the
            # factor conversion to normalized RGBA8, as emitted by the site.
            minimum = 900
            if (values is None or len(values) < minimum or values.dtype != np.uint8 or
                    mat.get('alphaMode') == 'BLEND' or values.shape[1] != 4):
                return band(triangles, attr, q)
            keys = np.ascontiguousarray(values).view('<u4').ravel()
            colors, reps = np.unique(keys, return_counts=True)
            colors = colors[reps >= minimum]
            if not len(colors):
                return band(triangles, attr, q)
            f = keys[triangles]
            flat = np.all(f == f[:, :1], axis=1)
            active = np.ones(len(f), bool)
            secondary = {k: v for k, v in attr.items() if k != 'COLOR_0'}
            for color in colors:
                mask = flat & (f[:, 0] == color)
                if np.count_nonzero(mask) < 120:
                    continue
                section = triangles[mask]
                active[mask] = False
                key = q['material'], int(color)
                if key not in self.palette:
                    factor = values[section[0, 0]].astype(float)/255
                    pbr = mat['pbrMetallicRoughness']
                    tint = factor*pbr.get('baseColorFactor', [1, 1, 1, 1])
                    base = dict(pbr, baseColorFactor=tint.tolist())
                    self.palette[key] = len(self.doc['materials'])
                    self.doc['materials'].append(dict(mat, pbrMetallicRoughness=base))
                self.stats['tints'] += 1
                band(section, secondary, dict(q, material=self.palette[key]))
            if active.any():
                band(triangles[active], attr, q)

        def section(triangles, keep):
            unique, inverse = np.unique(triangles, return_inverse=True)
            attrs = {k: v[unique] for k, v in a.items() if keep or k != 'NORMAL'}
            attr, faces = self.weld(attrs, inverse.reshape(-1, 3))
            assert np.all(faces != np.roll(faces, 1, axis=1))
            group(faces, attr)

        # A separate primitive is worthwhile only for sufficiently large
        # panels; otherwise keep a single draw call with all normals.
        if smooth.any() and np.count_nonzero(~smooth) >= 284 and np.mean(smooth) < .68:
            section(idx[~smooth], False)
            section(idx[smooth], True)
            self.stats['split_surfaces'] += 1
        else:
            section(idx, smooth.any())
        return parts

    def shared_views(self):
        """Reuse identical leading runs of indices and UVs, byte for byte.

        Different-sized tree cells and tiled façades often use the first N
        instances of the same quad strip. Each accessor keeps its own count
        and stride. The longest run stores all shorter matching prefixes.
        """
        buckets = {}
        original = self.views
        self.views = []
        source = self.binary
        self.binary = bytearray()
        translation = {}
        for i in sorted(range(len(original)), key=lambda i: -original[i]['byteLength']):
            view = original[i]
            start = view['byteOffset']
            raw = bytes(source[start:start+view['byteLength']])
            attrs = {k: view[k] for k in ('target', 'byteStride') if k in view}
            pool = buckets.setdefault((tuple(attrs.items()), raw[:12]), [])
            for previous, index in pool:
                if previous.startswith(raw):
                    self.stats['bytes_reused'] += len(raw)
                    break
            else:
                index = self.put(raw, **attrs)
                pool.append((raw, index))
            translation[i] = index
        for acc in self.accessors:
            acc['bufferView'] = translation[acc['bufferView']]

    def pack(self):
        used = set()
        for node in self.doc['nodes']:
            if 'mesh' not in node:
                continue
            inst = node.get('extensions', {}).get('EXT_mesh_gpu_instancing')
            if inst:
                arrays = {key: self.read(idx) for key, idx in inst['attributes'].items()}
                count = len(arrays['TRANSLATION'])
                assert all(len(v) == count and np.all(np.isfinite(v)) for v in arrays.values())
                assert np.all(arrays['SCALE'] > 0)
                assert np.allclose(np.linalg.norm(arrays['ROTATION'], axis=1), 1, atol=1e-5)
                self.stats['instances'] += count
                inst['attributes'] = {key: self.emit(key, value) for key, value in arrays.items()}
                # Both designed avenues and the surrounding forest share
                # their geometry between cells. Each is packed only once.
                if node['mesh'] in used:
                    continue
            assert node['mesh'] not in used
            used.add(node['mesh'])
            parts = self.doc['meshes'][node['mesh']]['primitives']
            assert len(parts) == 1
            parts[:] = self.primitive(parts[0], node)
        assert len(used) == len(self.doc['meshes'])
        self.shared_views()
        for img in self.doc['images']:
            original = self.stream(img['bufferView'])
            data = compact_png(original) if img['mimeType'] == 'image/png' else original
            self.stats['image_bytes_saved'] += len(original) - len(data)
            img['bufferView'] = self.put(data)
        for key in ['extensionsUsed', 'extensionsRequired']:
            self.doc.setdefault(key, []).append('KHR_mesh_quantization')
        self.doc.update(accessors=self.accessors, bufferViews=self.views, buffers=[dict(byteLength=len(self.binary))])
        self.binary.extend(b'\0'*(-len(self.binary) % 4))

    def write(self, out):
        body = json.dumps(self.doc, separators=(',', ':'), ensure_ascii=False).encode()
        body += b' '*(-len(body) % 4)
        length = 28 + len(body) + len(self.binary)
        with out.open('wb') as f:
            f.write(struct.pack('<4sIII4s', b'glTF', 2, length, len(body), b'JSON'))
            f.write(body)
            f.write(struct.pack('<I4s', len(self.binary), b'BIN\0'))
            f.write(self.binary)
        print(dict(self.stats), length, 'bytes')
        print('Maximum coordinate displacement, metres:', {k: float(v) for k, v in self.errors.items()})


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('input', type=Path)
    parser.add_argument('output', type=Path)
    opts = parser.parse_args()
    campus = Campus(opts.input)
    campus.pack()
    campus.write(opts.output)
