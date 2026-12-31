import re, sys
conflict = re.compile(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n', re.S)
literal = re.compile(r'^((?:export )?const .*?= \{ )(.*?)( \}.*)$')

def join(match):
    ours, theirs = match[1].splitlines(), match[2].splitlines()
    imports, consts, others = [], {}, []
    for line in ours + theirs:
        found = literal.match(line)
        if line.startswith('import '):
            imports += [line] if line not in imports else []
        elif found:
            entries = consts.setdefault(found[1], ([], found[3]))[0]
            entries += [entry for entry in found[2].split(', ') if entry not in entries]
        elif line.strip() and line not in others:
            others.append(line)
    lines = imports + ([''] if imports and (consts or others) else []) + [head + ', '.join(entries) + tail for head, (entries, tail) in consts.items()] + others
    return '\n'.join(lines) + '\n'

for path in sys.argv[1:]:
    text = open(path).read()
    open(path, 'w').write(conflict.sub(join, text))
