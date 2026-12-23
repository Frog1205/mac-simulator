#!/bin/bash
# 把源文件合成单个 index.html，可离线双击打开
cd "$(dirname "$0")" && { cat src/page.html; echo '<script>'; echo '{'; cat src/inspect.js src/app.js src/coach.js; echo '}'; echo '</script>'; echo '</body>'; echo '</html>'; } > index.html
