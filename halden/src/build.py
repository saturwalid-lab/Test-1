#!/usr/bin/env python3
"""Build halden/index.html: expand U()/M() units, embed fonts, write the still layers."""
import base64, re, sys, pathlib
here = pathlib.Path(__file__).resolve().parent
fonts = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else here / 'fonts'
s = (here / 'template.html').read_text()
s = re.sub(r'\bU\((-?[\d.]+)\)', r'calc(\1 * var(--u))', s)
s = re.sub(r'\bM\((-?[\d.]+)\)', r'calc(\1 * var(--m))', s)
b64 = lambda f: base64.b64encode((fonts / f).read_bytes()).decode()
s = s.replace('{{FONT_PF}}', b64('playfair-display-latin-var.woff2')).replace('{{FONT_MS}}', b64('montserrat-latin-var.woff2'))
CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/'
STILLS = [
 'hf_20261213_152412_901ef06a-c597-4535-8085-8ac8a08beb68.png',
 'hf_20261213_152503_26bcfbd7-42a8-4f87-86dd-382db13582c7.png',
 'hf_20261213_152602_97a67783-cae7-4c36-b3ae-458e4c6949a0.png',
 'hf_20261213_152505_d2b56638-548d-4a55-8c4b-aac2d9bdf57e.png',
 'hf_20261213_155001_c4056915-14ea-4636-9e7e-05c4fbf296a9.png',
 'hf_20261213_152652_cbe78d90-364b-4c1e-869a-817819435823.png',
 'hf_20261213_152510_24a549a4-c8ef-4000-88b8-059e24f5d0ed.png',
]
from urllib.parse import quote
def img(f): return 'https://images.higgs.ai/?default=1&amp;output=webp&amp;url=' + quote(CDN + f, safe='') + '&amp;w=2400&amp;q=85'
layers = '\n'.join(f'  <div class="layer" data-k="{k}"><img alt="" src="{img(f)}"' + (' fetchpriority="high"' if k == 0 else '') + ' decoding="async"></div>' for k, f in enumerate(STILLS))
s = s.replace('{{LAYERS}}', layers)
assert '{{' not in s
(here.parent / 'index.html').write_text(s)
print('wrote', here.parent / 'index.html', len(s), 'bytes')
