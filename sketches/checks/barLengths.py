import glob
import re
import sys

near = {14, 15, 17, 18, 7, 9, 13, 19, 31, 33}
string = re.compile(r'"([^"]*)"|\'([^\'\n]*)\'|`([^`]*)`')


def steps_of(text):
    parts, depth, current = [], 0, ''
    for letter in text:
        if letter in '[<({':
            depth += 1
        elif letter in '])>}':
            depth -= 1
        if letter.isspace() and depth == 0:
            parts, current = parts + ([current] if current else []), ''
        else:
            current += letter
    return parts + ([current] if current else [])


def weight_of(step):
    after = re.search(r'[\])>}]?([^\[\]<>(){}]*)$', step)[1]
    stretched, repeated = re.search(r'@(\d*\.?\d+)', after), re.search(r'!(\d+)', after)
    return (float(stretched[1]) if stretched else 1) * (int(repeated[1]) if repeated else 1)


def bars_of(text):
    body = text.strip()
    if not (body.startswith('<') and body.endswith('>')):
        return []
    return [step[1:-1] for step in steps_of(body[1:-1]) if step.startswith('[') and step.endswith(']')]


found = 0
scores = sorted(glob.glob('src/music/**/*.strudel', recursive=True))
for path in scores:
    for number, line in enumerate(open(path), 1):
        for match in string.finditer(line):
            text = match[1] or match[2] or match[3] or ''
            for index, bar in enumerate(bars_of(text), 1):
                weight = sum(map(weight_of, steps_of(bar)))
                if weight in near and '@' in bar:
                    found += 1
                    print(f'{path}:{number} bar {index} is {weight:g} steps long: {bar[:80]}')
print(f'{len(scores)} files, {found} bars off the grid')
sys.exit(1 if found else 0)
