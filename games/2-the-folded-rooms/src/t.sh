cd /tmp/g4; rm -f o_*; for k in "$@";do (timeout 170 node run.js $k 2>&1 | grep -v "GPU\|ERR_F" >"o_$k")& done;wait;cat o_*
