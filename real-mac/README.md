# 真 Mac 测试

在 GitHub 的云端 Mac 上安装并启动你的软件，然后给出报告、截图和崩溃日志。默认同时测 Apple 芯片和 Intel。

能查出：装不上、闪退、启动后退出、芯片不对、签名损坏、没有公证、没有执行权限、脚本报错。
查不出：界面错乱、功能是否正确、权限弹窗之后的行为。这些要人工在真 Mac 上点一遍。

## 方法一：手动测一个安装包

1. 打开本仓库的 Actions，选“真 Mac 测试”，点 Run workflow。
2. 填安装包的下载地址，比如 GitHub Release 里的文件链接。支持 zip、dmg、pkg。
3. 跑完后打开这次运行，页面上就是报告，底部的 Artifacts 里有截图和日志。

地址必须不用登录就能下载。本仓库是公开的，下载地址和报告任何人都能看到；没公开的软件请用方法二，放在它自己的私有仓库里跑。

## 方法二：每次打包后自动测

在你的软件仓库里，先把安装包上传成 artifact，再调用这个模板：

```yaml
jobs:
  build:
    runs-on: macos-15
    steps:
      - uses: actions/checkout@v4
      # ……这里是你的打包步骤……
      - uses: actions/upload-artifact@v4
        with:
          name: mac-package
          path: dist/*.dmg
          if-no-files-found: error

  mac-test:
    needs: build
    uses: Frog1205/mac-simulator/.github/workflows/mac-test.yml@main
    with:
      artifact: mac-package
```

可选参数：`macs`（`两种都测`、`只测 Apple 芯片`、`只测 Intel`）和 `seconds`（启动后观察几秒，默认 20）。

有“问题”时这次运行会显示失败，“注意”不会。公开仓库免费，私有仓库会消耗 Actions 额度。Mac 机器有时要排队，超时被取消的话重跑即可。
