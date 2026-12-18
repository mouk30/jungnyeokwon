#!/usr/bin/env python3
"""Check generated HTML, JSON, internal links, final local assets and unique metadata."""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
errors = []

class Document(HTMLParser):
    def __init__(self):
        super().__init__()
        self.title = ''
        self.title_open = False
        self.descriptions = []
        self.ids = set()
        self.links = []
        self.images = []
        self.h1s = 0
        self.lang = ''
        self.visible = []
        self.ignore = 0
        self.script_open = False
        self.script_kind = ''
        self.script_text = ''
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html': self.lang = a.get('lang','')
        if tag == 'title': self.title_open = True
        if tag in ('script','style'): self.ignore += 1
        if tag == 'script':
            self.script_open = True
            self.script_kind = a.get('type','')
            self.script_text = ''
        if tag == 'h1': self.h1s += 1
        if a.get('id'):
            if a['id'] in self.ids: errors.append('Duplicate id: '+a['id'])
            self.ids.add(a['id'])
        if tag == 'meta' and a.get('name') == 'description': self.descriptions.append(a.get('content',''))
        if tag == 'a' and a.get('href'): self.links.append(a['href'])
        if tag in ('img','script','link'):
            ref = a.get('src') if tag != 'link' else a.get('href')
            if ref: self.links.append(ref)
        if tag == 'img': self.images.append(a)
    def handle_endtag(self, tag):
        if tag == 'title': self.title_open = False
        if tag in ('script','style'): self.ignore = max(0,self.ignore-1)
        if tag == 'script' and self.script_open:
            if self.script_kind in ('application/json','application/ld+json'):
                try: json.loads(self.script_text)
                except Exception as exc: errors.append('Invalid embedded JSON: '+str(exc))
            self.script_open = False
    def handle_data(self,data):
        if self.title_open: self.title += data
        if self.script_open: self.script_text += data
        if not self.ignore: self.visible.append(data)

pages = {}
for path in sorted(SITE.glob('*.html')):
    doc = Document()
    doc.feed(path.read_text(encoding='utf-8'))
    pages[path.name] = doc
    if doc.lang != 'ko': errors.append(path.name+': lang must be ko')
    if doc.h1s != 1: errors.append(path.name+': requires one h1')
    if not doc.title: errors.append(path.name+': empty title')
    if len(doc.descriptions) != 1 or not doc.descriptions[0]: errors.append(path.name+': requires one nonempty description')
    if len(''.join(doc.visible).strip()) < 200: errors.append(path.name+': insufficient static body')
    for image in doc.images:
        if not image.get('alt'): errors.append(path.name+': image alt missing')
    for forbidden in ('구매하기','주문하기','당일발송','초특가','1+1','100% 정품'):
        if forbidden in ''.join(doc.visible): errors.append(path.name+': forbidden promotion '+forbidden)

if pages.get('index.html') and pages['index.html'].title != '정력원 | 남성활력건강 매거진': errors.append('Main title not exact')
titles = [d.title for d in pages.values()]
if len(titles) != len(set(titles)): errors.append('Duplicate page titles')
descriptions = [d.descriptions[0] for d in pages.values() if d.descriptions]
if len(descriptions) != len(set(descriptions)): errors.append('Duplicate descriptions')
for name, doc in pages.items():
    for ref in doc.links:
        u = urlparse(ref)
        if u.scheme or u.netloc: continue
        if u.path.startswith('/manus-storage/'):
            errors.append(name+': final delivery must use local asset '+ref)
            continue
        target = (SITE / unquote(u.path)).resolve() if u.path else SITE / name
        if not target.is_relative_to(SITE.resolve()): errors.append(name+': invalid internal link '+ref); continue
        if not target.exists(): errors.append(name+': missing '+ref); continue
        if u.fragment and target.suffix == '.html':
            target_doc = pages.get(target.name)
            if not target_doc or unquote(u.fragment) not in target_doc.ids: errors.append(name+': missing fragment '+ref)
manifest = json.loads((SITE/'manus-routes.json').read_text(encoding='utf-8'))
for route in manifest['routes']:
    name = 'index.html' if route['path'] == '/' else route['path'].lstrip('/')
    if name not in pages: errors.append('Missing route '+route['path'])
print(f'Checked {len(pages)} HTML files, {len(manifest["routes"])} content routes, unique titles/descriptions and internal references.')
if errors:
    print('\n'.join(errors))
    sys.exit(1)
print('PASS: static bodies, metadata, local assets, links, fragments and promotion exclusions.')
