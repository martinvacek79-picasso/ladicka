#!/usr/bin/env python3
"""Složí src/ do jednoho souboru index.html, který běží na GitHub Pages."""
from pathlib import Path

ROOT = Path(__file__).parent
src = lambda name: (ROOT / 'src' / name).read_text(encoding='utf-8')

app = src('app.js').replace('/*SLOVA*/', src('slova.js'))
page = src('shell.html')
for mark, code in {'/*EAR*/': src('ear.js'), '/*VETY*/': src('vety.js'), '/*APP*/': app}.items():
    assert page.count(mark) == 1, f'{mark} má být v shell.html právě jednou'
    page = page.replace(mark, code)
(ROOT / 'index.html').write_text(page, encoding='utf-8')
print('index.html', len(page.encode()), 'bajtů')
