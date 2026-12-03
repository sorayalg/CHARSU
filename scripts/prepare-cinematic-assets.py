"""Optimize the licensed Shopify shoe without changing mesh geometry or PBR channels.

Usage: venv/Scripts/python.exe scripts/prepare-cinematic-assets.py source.glb
The source URL and license are recorded in static/cinematic/ATTRIBUTION.md.
"""
import hashlib
import io
import json
from pathlib import Path
import struct
import sys

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'static' / 'cinematic'


def decode(raw):
    magic, version, total = struct.unpack_from('<4sII', raw)
    assert magic == b'glTF' and version == 2 and total == len(raw)
    size, kind = struct.unpack_from('<II', raw, 12)
    assert kind == 0x4E4F534A
    document = json.loads(raw[20:20 + size])
    binary_size, binary_kind = struct.unpack_from('<II', raw, 20 + size)
    assert binary_kind == 0x004E4942
    return document, raw[28 + size:28 + size + binary_size]


def optimize(source, max_edge):
    document, binary = decode(source)
    color_images = set()
    for material in document['materials']:
        texture = material.get('pbrMetallicRoughness', {}).get('baseColorTexture')
        if texture:
            color_images.add(document['textures'][texture['index']]['source'])
    replacements, dimensions = {}, []
    for index, image in enumerate(document['images']):
        view = document['bufferViews'][image['bufferView']]
        start = view.get('byteOffset', 0)
        original = binary[start:start + view['byteLength']]
        picture = Image.open(io.BytesIO(original))
        original_size = picture.size
        original_mime = image['mimeType']
        jpeg_source = picture.format == 'JPEG'
        picture.thumbnail((max_edge, max_edge), Image.Resampling.LANCZOS)
        encoded = io.BytesIO()
        if jpeg_source or (index in color_images and 'A' not in picture.getbands()):
            picture.convert('RGB').save(encoded, 'JPEG', quality=92 if index in color_images else 96, subsampling=0, optimize=True)
            image['mimeType'] = 'image/jpeg'
        else:
            picture.save(encoded, 'PNG', optimize=True)
            image['mimeType'] = 'image/png'
        content = encoded.getvalue()
        if picture.size == original_size and len(original) < len(content):
            content = original
            image['mimeType'] = original_mime
        replacements[image['bufferView']] = content
        dimensions.append({'image': index, 'size': picture.size, 'bytes': len(content)})
    output = bytearray()
    for index, view in enumerate(document['bufferViews']):
        offset = view.get('byteOffset', 0)
        content = replacements.get(index, binary[offset:offset + view['byteLength']])
        output.extend(b'\0' * (-len(output) % 4))
        view['byteOffset'] = len(output)
        view['byteLength'] = len(content)
        output.extend(content)
    document['buffers'] = [{'byteLength': len(output)}]
    document['asset']['extras'] = {'CHARSU': 'Texture resizing/re-encoding only; Shopify mesh and PBR channels retained.'}
    encoded_json = json.dumps(document, separators=(',', ':')).encode()
    encoded_json += b' ' * (-len(encoded_json) % 4)
    output.extend(b'\0' * (-len(output) % 4))
    size = 12 + 8 + len(encoded_json) + 8 + len(output)
    result = struct.pack('<4sII', b'glTF', 2, size)
    result += struct.pack('<II', len(encoded_json), 0x4E4F534A) + encoded_json
    result += struct.pack('<II', len(output), 0x004E4942) + output
    decode(result)
    return result, dimensions


if __name__ == '__main__':
    source = Path(sys.argv[1]).read_bytes()
    OUTPUT.mkdir(parents=True, exist_ok=True)
    report = {'source_sha256': hashlib.sha256(source).hexdigest(), 'source_bytes': len(source), 'outputs': {}}
    for name, edge in [('shoe-desktop.glb', 2048), ('shoe-mobile.glb', 1024)]:
        result, dimensions = optimize(source, edge)
        (OUTPUT / name).write_bytes(result)
        report['outputs'][name] = {'bytes': len(result), 'sha256': hashlib.sha256(result).hexdigest(), 'images': dimensions}
    (OUTPUT / 'manifest.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(report))
