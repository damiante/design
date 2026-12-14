#!/usr/bin/env python3
"""Regenerate tokens.css from tokens.json. Run from the repo root: python3 scripts/build-tokens.py"""
import json, re
T = json.load(open('tokens.json'))
def cv(v):
    m = re.fullmatch(r'\{(.+)\}', v)
    return f'var(--{m.group(1)})' if m else v
day, night = [], []
for t in T['color']['tokens'] + T.get('shadow', {}).get('tokens', []):
    v = t['value'] if isinstance(t['value'], dict) else {'day': t['value']}
    day.append(f"  --{t['name']}: {cv(v['day'])};")
    if 'night' in v:
        night.append(f"  --{t['name']}: {cv(v['night'])};")
root = [f"  --{t['name']}: {t['value']};" for f in ('spacing', 'radius', 'size') for t in T.get(f, {}).get('tokens', [])]
root += [f"  --font-{k}: {v};" for k, v in T['type']['families'].items()]
cls = []
for g in T['type']['groups']:
    for s in g['styles']:
        p = [f"font-family: var(--font-{s.get('family', g['family'])})", f"font-size: {s['fontSize']}",
             f"line-height: {s['lineHeight']}", f"font-weight: {s['fontWeight']}"]
        if 'letterSpacing' in s: p.append(f"letter-spacing: {s['letterSpacing']}")
        if g['name'] == 'Label': p.append('text-transform: uppercase')
        cls.append(f".{s['name']} {{ {'; '.join(p)}; }}")
css = ('/* Neon Riviera — generated from tokens.json. Do not edit by hand; edit tokens.json and regenerate. */\n'
       ':root, [data-theme="day"] {\n' + '\n'.join(day) + '\n}\n[data-theme="night"] {\n' + '\n'.join(night) + '\n}\n:root {\n'
       + '\n'.join(root) + '\n}\n' + '\n'.join(cls) + '\n')
open('tokens.css', 'w').write(css)
print('tokens.css written')
