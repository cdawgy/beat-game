import collections
import glob
import os
import re
import sys

declaration = re.compile(r'^(?:const|let|var|function)\s+(\w+)|^(?:const|let)\s*[\{\[]([^\}\]]*)[\}\]]', re.M)


def names(path):
    found = []
    for match in declaration.finditer(open(path).read()):
        found += [match[1]] if match[1] else [part.strip().split(':')[-1].strip() for part in match[2].split(',') if part.strip()]
    return found


shared = collections.defaultdict(list)
for path in glob.glob('src/music/instruments/*.strudel'):
    for name in names(path):
        shared[name].append(os.path.basename(path))

clashes = [f'{name} is in {" and ".join(paths)}' for name, paths in shared.items() if len(paths) > 1]
scores = sorted(glob.glob('src/music/genres/*/*.strudel'))
for path in scores:
    declared = names(path)
    clashes += [f'{path}: {name} is also in {" and ".join(shared[name])}' for name in sorted(set(declared)) if name in shared]
    clashes += [f'{path}: {name} is declared twice' for name in sorted(set(declared)) if declared.count(name) > 1]

print('\n'.join(clashes) or f'{len(scores)} scores, no clashing names')
sys.exit(1 if clashes else 0)
