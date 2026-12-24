# sh.sh "land specs" "port specs"
bash go.sh && rm -f a_*.jpg b_*.jpg;(node shot3.js 1280x720 a $1 |grep -v "Driver\|Failed"|head -20)& (node shot3.js 390x780 b $2|grep -v "Driver\|Failed"|head -5) ; wait; python3 sh.py a 2 960; python3 sh.py b 4 480
