#!/usr/bin/env python3
"""在真 Mac 上安装并启动软件，写出检查报告。

用法：python3 real-mac/check.py 安装包或文件夹 [--out result] [--seconds 20]
会真的运行安装包里的程序，pkg 还会用 sudo 安装。请只在云端 Mac 或测试机上使用。
退出码：0 没有发现问题，1 有问题，2 没有找到安装包。
"""
import argparse
import os
import plistlib
import shutil
import signal
import subprocess
import sys
import tempfile
import time
from pathlib import Path

KINDS = {".zip", ".dmg", ".pkg", ".command"}
APPS = Path("/Applications")
CRASHES = [Path.home() / "Library/Logs/DiagnosticReports", Path("/Library/Logs/DiagnosticReports")]
LABEL = {"ok": "通过", "bad": "**问题**", "warn": "注意", "info": "信息"}


def sh(*cmd, timeout=300, stdin=None):
    """运行命令，返回（退出码，合并后的输出）。"""
    try:
        r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True, errors="replace",
                           timeout=timeout, input=stdin)
        return r.returncode, (r.stdout + r.stderr).strip()
    except subprocess.TimeoutExpired:
        return 124, "超时"


class Check:
    def __init__(self, package, out, seconds):
        self.package, self.out, self.seconds = package, out, seconds
        self.rows, self.work = [], Path(tempfile.mkdtemp(prefix="mac-test-"))

    def add(self, state, title, detail=""):
        self.rows.append((state, title, detail))
        print(f"[{LABEL[state].strip('*')}] {title}" + (f"\n    {detail}" if detail else ""), flush=True)

    # ---------- 安装 ----------
    def run(self):
        self.install(self.package)

    def install(self, path):
        kind = path.suffix.lower()
        if kind == ".zip":
            folder = Path(tempfile.mkdtemp(dir=self.work))
            if not self.unzip(path, folder):
                return self.add("bad", "解压失败", "文件可能损坏或没有下载完整。")
            self.contents(folder)
        elif kind == ".dmg":
            mount = Path(tempfile.mkdtemp(dir=self.work))
            # 带许可协议的 dmg 会等待输入 Y
            code, text = sh("hdiutil", "attach", "-nobrowse", "-readonly", "-mountpoint", mount, path, stdin="Y\n")
            if code:
                return self.add("bad", "打不开 dmg", text[-500:])
            self.add("ok", "dmg 可以打开")
            try:
                self.contents(mount)
            finally:
                sh("hdiutil", "detach", "-force", mount)
        elif kind == ".pkg":
            self.pkg(path)
        elif kind == ".command":
            self.script(path)

    def unzip(self, path, folder):
        """用“归档实用工具”解压，和客户双击一样。它和 ditto 对权限的处理不同。"""
        inside = folder / path.name
        shutil.copy(path, inside)
        last = None
        for _ in range(3):
            # 上一次解压后它会自己退出，正在退出时收到的请求会丢失
            for _ in range(30):
                if sh("pgrep", "-x", "Archive Utility")[0]:
                    break
                time.sleep(1)
            sh("open", "-a", "Archive Utility", inside, timeout=60)
            same, end = 0, time.time() + 30
            while same < 4 and time.time() < end:
                time.sleep(1)
                now = [(str(f), f.lstat().st_size) for f in sorted(folder.rglob("*")) if f != inside and f.name != ".DS_Store"]
                same = same + 1 if now and now == last else 0
                if now != last:
                    end = time.time() + 30  # 还在写文件，继续等
                last = now
            if last:
                break
        inside.unlink()
        if last:
            self.add("ok", "解压成功（和客户双击解压的方式相同）")
            return True
        code, _ = sh("ditto", "-x", "-k", path, folder)
        if not code:
            self.add("warn", "归档实用工具没有解压成功，改用了 ditto", "权限结果可能和客户看到的不同。")
        return not code

    def contents(self, folder):
        found = {".app": [], ".pkg": [], ".dmg": [], ".command": []}
        for root, dirs, files in os.walk(folder):
            depth = len(Path(root).relative_to(folder).parts)
            for name in list(dirs):
                if name.endswith((".app", ".pkg")):
                    found[Path(name).suffix].append(Path(root) / name)
                    dirs.remove(name)
                elif name == "__MACOSX" or name.startswith(".") or depth >= 4 or (Path(root) / name).is_symlink():
                    dirs.remove(name)
            for name in files:
                if Path(name).suffix in (".pkg", ".dmg", ".command") and not name.startswith("."):
                    found[Path(name).suffix].append(Path(root) / name)
        for app in found[".app"][:3]:
            target = APPS / app.name
            if target.exists():
                sh("rm", "-rf", target)
            code, text = sh("ditto", app, target)
            if code:
                self.add("bad", f"拷贝 {app.name} 到“应用程序”失败", text)
            else:
                self.add("ok", f"{app.name} 已拷贝到“应用程序”")
                self.app(target)
        if not found[".app"]:
            for item in (found[".pkg"] + found[".dmg"])[:3]:
                self.install(item)
            if not found[".pkg"] and not found[".dmg"]:
                for item in found[".command"][:3]:
                    self.script(item)
        if not any(found.values()):
            self.add("bad", "里面没有 .app、.pkg、.dmg 或 .command")

    def pkg(self, path):
        code, text = sh("pkgutil", "--check-signature", path)
        signed = "Developer ID Installer" in text
        stapled = sh("xcrun", "stapler", "validate", path)[0] == 0
        if signed and stapled:
            self.add("ok", "pkg 有 Developer ID 签名和公证票据")
        elif signed:
            self.add("warn", "pkg 有 Developer ID 签名，但没有附公证票据")
        else:
            self.add("warn", "pkg 没有 Developer ID 签名", "客户双击会被系统拦截，要手动放行。")
        apps, receipts = set(APPS.glob("*.app")), set(sh("pkgutil", "--pkgs")[1].split())
        code, text = sh("sudo", "-n", "installer", "-pkg", path, "-target", "/", timeout=600)
        if code:
            return self.add("bad", "pkg 安装失败", text[-800:])
        self.add("ok", "pkg 安装成功")
        new = sorted(set(APPS.glob("*.app")) - apps)
        for app in new[:3]:
            self.app(app)
        if not new:
            added = sorted(set(sh("pkgutil", "--pkgs")[1].split()) - receipts)
            self.add("info", "没有新增 .app，可能是命令行工具或覆盖安装", "、".join(added))

    # ---------- 检查 App ----------
    def app(self, app):
        try:
            info = plistlib.loads((app / "Contents/Info.plist").read_bytes())
            exe = app / "Contents/MacOS" / info["CFBundleExecutable"]
        except (OSError, KeyError, ValueError) as error:
            return self.add("bad", f"{app.name} 的 Info.plist 有问题", repr(error))
        self.add("info", f"{app.name} 版本 {info.get('CFBundleShortVersionString', '未知')}",
                 f"最低系统：macOS {info.get('LSMinimumSystemVersion', '没有声明')}")
        if not exe.exists():
            return self.add("bad", "App 里缺少主程序", str(exe.name))
        if not os.access(exe, os.X_OK):
            self.add("bad", "主程序没有执行权限", "重新打包时要保留权限，建议在 Mac 上用 ditto 压缩。")
        self.arch(exe)
        self.signature(app)
        self.launch(app)

    def arch(self, exe):
        code, text = sh("lipo", "-archs", exe)
        if code:
            return self.add("info", "主程序不是标准 Mac 程序", "可能是脚本启动器。")
        archs = set(text.split())
        if {"arm64", "x86_64"} <= archs:
            self.add("ok", "通用版，两种芯片都原生支持")
        elif "x86_64" in archs:
            self.add("warn", "只支持 Intel 芯片", "Apple 芯片的 Mac 要先装 Rosetta。")
        else:
            self.add("warn", "只支持 Apple 芯片", "Intel Mac 打不开。")

    def signature(self, app):
        code, text = sh("codesign", "--verify", "--deep", "--strict", app)
        if code:
            return self.add("bad", "签名无效或不完整", "客户很可能看到“已损坏”。\n" + text[-500:])
        detail = sh("codesign", "-dvv", app)[1]
        stapled = sh("xcrun", "stapler", "validate", app)[0] == 0
        # 加上“从互联网下载”的标记，再问系统会不会放行
        sh("xattr", "-w", "com.apple.quarantine", "0081;00000000;Safari;", app)
        verdict = sh("spctl", "-a", "-vv", "-t", "exec", app)[1]
        if "source=Notarized Developer ID" in verdict or stapled:
            self.add("ok", "已签名并公证，客户点一次“打开”就行")
        elif "Authority=Developer ID Application" in detail:
            self.add("warn", "有 Developer ID 签名，但没有公证", "客户第一次打开会被系统拦截。")
        elif "Signature=adhoc" in detail:
            self.add("warn", "只有临时签名", "客户第一次打开会被系统拦截，要手动放行。")
        else:
            self.add("warn", "签名不能用于商店以外分发", verdict[-300:])

    # ---------- 启动 ----------
    def screenshot(self, name):
        self.out.mkdir(parents=True, exist_ok=True)
        if sh("screencapture", "-x", self.out / f"{name}.png", timeout=30)[0]:
            self.add("info", "没有截到图")

    def new_crashes(self, since, name):
        return [f for d in CRASHES if d.is_dir() for f in d.iterdir()
                if f.suffix in (".ips", ".crash") and f.stat().st_mtime >= since and f.name.startswith(name[:20])]

    def launch(self, app):
        sh("xattr", "-dr", "com.apple.quarantine", app)  # 相当于客户已经放行
        exe = plistlib.loads((app / "Contents/Info.plist").read_bytes())["CFBundleExecutable"]
        start = time.time()
        code, text = sh("open", "-n", app, timeout=60)
        if code:
            return self.add("bad", f"{app.stem} 启动失败", text[-500:])
        alive = seen = False
        while time.time() - start < self.seconds:
            time.sleep(1)
            alive = sh("pgrep", "-f", f"{app}/Contents/")[0] == 0
            seen = seen or alive
            if seen and not alive:
                break
        time.sleep(3)  # 崩溃报告写入会晚一点
        self.screenshot(app.stem)
        crashes = self.new_crashes(start - 1, exe)
        for f in crashes:
            shutil.copy(f, self.out)
        if crashes:
            self.add("bad", f"{app.stem} 闪退", "崩溃报告：" + "、".join(f.name for f in crashes))
        elif alive:
            self.add("ok", f"{app.stem} 启动后运行了 {self.seconds} 秒，没有闪退")
        elif seen:
            self.add("bad", f"{app.stem} 启动后自己退出了", "没有崩溃报告。如果它本来就会自动退出，可以忽略。")
        else:
            self.add("bad", f"{app.stem} 没有启动起来", "没有看到它的进程。")
        sh("pkill", "-f", f"{app}/Contents/")

    def script(self, path):
        data = path.read_bytes()
        if b"\r\n" in data:
            self.add("bad", f"{path.name} 是 Windows 换行", "请改成 LF 换行。")
        if not os.access(path, os.X_OK):
            return self.add("bad", f"{path.name} 没有执行权限", "客户双击会提示没有访问权限。")
        self.add("ok", f"{path.name} 有执行权限")
        self.add("warn", "脚本没有签名", "客户第一次双击会被系统拦截，要手动放行。")
        log = self.out / f"{path.name}.log"
        self.out.mkdir(parents=True, exist_ok=True)
        with open(log, "wb") as f:
            try:
                p = subprocess.Popen([str(path)], stdout=f, stderr=subprocess.STDOUT, stdin=subprocess.DEVNULL,
                                     cwd=Path.home(), start_new_session=True)
            except OSError as error:
                return self.add("bad", f"{path.name} 无法运行", str(error))
            try:
                code = p.wait(self.seconds)
            except subprocess.TimeoutExpired:
                code = None
        self.screenshot(path.stem)
        tail = log.read_text(errors="replace")[-600:].strip()
        if code is None:
            self.add("ok", f"{path.name} 运行了 {self.seconds} 秒，没有报错退出", tail)
        elif code == 0:
            self.add("ok", f"{path.name} 正常结束", tail)
        else:
            self.add("bad", f"{path.name} 报错退出，退出码 {code}", tail)
        try:
            os.killpg(p.pid, signal.SIGTERM)
        except (ProcessLookupError, PermissionError):
            pass

    # ---------- 报告 ----------
    def report(self):
        mac = f"macOS {sh('sw_vers', '-productVersion')[1]}，{'Apple 芯片' if os.uname().machine == 'arm64' else 'Intel'}"
        bad = sum(r[0] == "bad" for r in self.rows)
        cell = lambda s: s.replace("&", "&amp;").replace("<", "&lt;").replace("|", "\\|").replace("`", "'").replace("\n", "<br>")
        lines = [f"## {cell(self.package.name)}", "", f"{mac}。" + (f"发现 {bad} 个问题。" if bad else "没有发现问题。"), "",
                 "| 结果 | 项目 | 说明 |", "|---|---|---|"]
        lines += [f"| {LABEL[s]} | {cell(t)} | {cell(d)} |" for s, t, d in self.rows]
        lines += ["", "截图和日志在本页底部的 Artifacts 里。界面和功能是否正常，仍要人工看一遍。", ""]
        return bad, "\n".join(lines)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("path", type=Path)
    a.add_argument("--out", type=Path, default=Path("result"))
    a.add_argument("--seconds", type=float, default=20)
    o = a.parse_args()
    if sys.platform != "darwin":
        sys.exit("这个脚本只能在 Mac 上运行。")
    o.seconds = int(min(max(o.seconds, 5), 300))
    files = sorted(f for f in o.path.rglob("*") if f.is_file() and f.suffix.lower() in KINDS) if o.path.is_dir() else [o.path]
    if not files or files[0].suffix.lower() not in KINDS:
        print("没有找到 zip、dmg、pkg 或 command 文件。")
        return 2
    total, text = 0, []
    for f in files:
        print(f"\n=== {f.name}", flush=True)
        c = Check(f.resolve(), o.out.resolve(), o.seconds)
        try:
            c.run()
        except Exception as error:  # 单个包出错也要写出报告
            c.add("bad", "检查过程出错", repr(error))
        bad, md = c.report()
        total += bad
        text.append(md)
    o.out.mkdir(parents=True, exist_ok=True)
    (o.out / "report.md").write_text("\n".join(text))
    if os.environ.get("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as f:
            f.write("\n".join(text))
    return 1 if total else 0


if __name__ == "__main__":
    sys.exit(main())
