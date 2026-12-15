"""Refresh the scene cache and build a portable offline copy. Python 3, no dependencies."""
import base64, re
from pathlib import Path
root=Path(__file__).resolve().parent
def encode(name):
    return base64.b64encode((root/name).read_bytes()).decode()
def embed(match):
    name=match[1]
    folder,ext=name.split('/')[1],name.rsplit('.',1)[1]
    return 'data:'+folder[:-1]+'/'+ext+';base64,'+encode(name)
cache=root/'js/est-cache.js'
cache.write_text('const estBinary="'+encode('assets/models/EST.glb')+'";')
def inline(match):
    name=match[1] or match[2]
    tag='style' if name.endswith('.css') else 'script'
    code=(root/name).read_text(encoding='utf8')
    code=re.sub(r'(?:\.\./)?(assets/(?:images|videos|fonts)/[\w.-]+)',embed,code)
    return '<'+tag+'>'+code+'</'+tag+'>'
page=re.sub(r'<link rel="stylesheet" href="([^"]+)">|<script src="([^"]+)"></script>',inline,(root/'index.html').read_text(encoding='utf8'))
out=root/'dist/RAG-V43.html'
out.parent.mkdir(exist_ok=True)
out.write_text(page,encoding='utf8')
print(out)
