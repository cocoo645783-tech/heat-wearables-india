#!/bin/sh
# Rebuild dist/ pages with asset links pinned to commit $1 on jsDelivr.
set -e
cd "$(dirname "$0")"
for f in index shop about partners; do
python3 - "$f" "$1" <<'PY'
import sys,re
f,A=sys.argv[1],sys.argv[2]
s=open(f+'.html').read()
base='https://cdn.jsdelivr.net/gh/cocoo645783-tech/heat-wearables-india@'+A+'/site/assets/'
s=s.replace('"assets/','"'+base).replace("'assets/","'"+base)
s=re.sub(r'\n\s+','\n',s)
open('dist/'+f+'.html','w').write(s)
PY
done
