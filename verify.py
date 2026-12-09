"""Check source coverage and manifest consistency for secondary HOSA events."""

import csv
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent
EVENTS = json.loads((ROOT / 'events.json').read_text())
with (ROOT / 'manifest.csv').open(newline='') as stream:
    MANIFEST = list(csv.DictReader(stream))
ALLOWED = {'downloaded', 'converted', 'needs-manual', 'failed'}
LICENSES = {'CC BY', 'public domain', 'copyrighted', 'unknown'}
errors = []

for event in EVENTS:
    slug = event['slug']
    if event.get('event_type') not in {'test', 'test+skill', 'presentation', 'speech', 'recognition'}:
        errors.append(f'{slug}: invalid event type')
    base = ROOT / 'events' / slug
    for required in ('sources/raw', 'sources/markdown'):
        if not (base / required).is_dir():
            errors.append(f'{slug}: missing {required}')
    if not (base / 'INDEX.md').is_file():
        errors.append(f'{slug}: missing INDEX.md')
        index_text = ''
    else:
        index_text = (base / 'INDEX.md').read_text()
    for resource in event['resources']:
        matches = [row for row in MANIFEST if row['event'] == slug
                   and row['source_url'] == resource['url']
                   and '/sources/raw/' in row['file']]
        if len(matches) != 1:
            errors.append(f'{slug}: expected one raw manifest row for {resource["url"]}, found {len(matches)}')
        elif matches[0]['status'] == 'converted' and not any(
            row['event'] == slug and row['source_url'] == resource['url']
            and '/sources/markdown/' in row['file'] and row['status'] == 'converted'
            for row in MANIFEST
        ):
            errors.append(f'{slug}: converted resource has no Markdown manifest row: {resource["url"]}')
    tracked = {row['file'] for row in MANIFEST if row['event'] == slug}
    for chapter in (base / 'sources/markdown').glob('*.md'):
        if str(chapter.relative_to(ROOT)) not in tracked:
            errors.append(f'{slug}: Markdown file missing from manifest: {chapter.name}')
        if chapter.name not in index_text:
            errors.append(f'{slug}: Markdown file missing from INDEX.md: {chapter.name}')
    for row in (r for r in MANIFEST if r['event'] == slug):
        if row['status'] not in ALLOWED:
            errors.append(f'{slug}: invalid status {row["status"]}')
        if slug != 'medical-terminology' and row['license'].strip().lower() not in {s.lower() for s in LICENSES}:
            errors.append(f'{slug}: invalid license {row["license"]} for {row["file"]}')
        if row['status'] == 'downloaded' and slug != 'medical-terminology':
            errors.append(f'{slug}: downloaded but unconverted {row["file"]}')
        if row['status'] == 'converted' and not (ROOT / row['file']).is_file():
            errors.append(f'{slug}: missing converted file {row["file"]}')

counts = Counter(row['status'] for row in MANIFEST if row['event'])
print(f'{len(EVENTS)} events, {sum(len(e["resources"]) for e in EVENTS)} resources')
print('Manifest statuses:', dict(counts))
if errors:
    print(f'FAIL: {len(errors)} issue(s)')
    for error in errors:
        print('-', error)
    raise SystemExit(1)
print('PASS: all event folders, indexes, resource rows, Markdown tracking, licenses, and conversion statuses checked')
