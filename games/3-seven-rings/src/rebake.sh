cd /tmp/g5 && PLAIN=1 bash go.sh && node dump.js 2>&1 | grep blocks && ./bake/bake bake ${1:-48} && python3 bake/pack.py && bash go.sh
