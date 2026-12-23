#!/bin/bash
# 并行跑全部测试
cd "$(dirname "$0")"; T=$(mktemp -d); for g in arm15 arm14 intel15 keys0 keys1 keys2 keys3 keys4 edit; do (timeout 100 node e2e.js $g >$T/$g 2>&1; echo "退出码 $?" >>$T/$g) & done; (timeout 60 node inspect.js >$T/z 2>&1; echo "退出码 $?" >>$T/z) & wait; cat $T/*; ! grep -L '退出码 0' $T/* | grep -q .
