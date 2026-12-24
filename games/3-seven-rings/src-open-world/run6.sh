cd /tmp/g6; bash go.sh && node st.js "$@" 2>&1 | grep -v "GPU stall\|ERR_FAILED\|agent-proxy\|accounts.google\|If a host\|Use the Read\|^$"
