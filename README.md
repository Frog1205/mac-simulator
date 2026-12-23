# Mac 安装练习机

浏览器里的轻量 Mac 桌面模拟器：练安装流程、练快捷键、静态检测自己的安装包。双击 `index.html` 就能离线使用，没有第三方依赖。

它不运行真正的 macOS，也不会运行安装包里的程序。发布前仍要在真 Mac 或云端 Mac 上测一次。

- `src/page.html`：界面和样式
- `src/app.js`：桌面、访达、终端、安装器、快捷键
- `src/coach.js`：课程、测验、检测界面
- `src/inspect.js`：zip、pkg、dmg 解析
- `./build.sh`：改完源文件后合成 `index.html`
- `test/all.sh`：全部测试，需要 playwright 和 python3

## 在真 Mac 上测试

练习机查安装包，真 Mac 测试查闪退。用法见 [real-mac/README.md](real-mac/README.md)。
