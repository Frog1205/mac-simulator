// 安装包检测的坏样本测试：node test/inspect.js（需要 playwright、python3）
const {chromium}=require('playwright'),{execFileSync}=require('child_process'),path=require('path'),fs=require('fs'),os=require('os');
const T=fs.mkdtempSync(path.join(os.tmpdir(),'pk-'));execFileSync('python3',['-I','-c',String.raw`
import zipfile,struct,sys,os
os.chdir(sys.argv[1])
def macho(cpu,sig=None,linker=False):
    cmds=struct.pack('<IIIIII',0x32,24,1,0x000d0000,0,0);n=1;size=24+(16 if sig is not None else 0);off=32+size
    if sig is not None: cmds+=struct.pack('<IIII',0x1d,16,off,len(sig));n=2
    return struct.pack('<IIIIIIII',0xfeedfacf,cpu,0,2,n,size,0,0)+cmds+(sig or b'')
cd=struct.pack('>IIII',0xfade0c02,16,0x20400,0x20002)
adhoc=struct.pack('>IIIII',0xfade0cc0,20+16,1,0,20)+cd
A=0x100000c;X=0x1000007
def pack(f,files,host=3):
    z=zipfile.ZipFile(f,'w',zipfile.ZIP_DEFLATED)
    for n,d,m in files:
        i=zipfile.ZipInfo(n);i.create_system=host;i.external_attr=(0o100000|m)<<16;i.compress_type=8;z.writestr(i,d)
    z.close()
pl='<?xml version="1.0"?><plist><dict><key>CFBundleExecutable</key><string>t</string><key>CFBundleIdentifier</key><string>a.b</string>%s</dict></plist>'
def app(f,b,seal=False,mode=0o755,host=3,extra=''):
    L=[('T.app/Contents/Info.plist',pl%extra,0o644),('T.app/Contents/MacOS/t',b,mode)]
    if seal:L.append(('T.app/Contents/_CodeSignature/CodeResources','x',0o644))
    pack(f,L,host)
app('unsigned.zip',macho(A));app('broken.zip',macho(A,adhoc));app('adhoc.zip',macho(A,adhoc),True);app('intel.zip',macho(X,adhoc),True)
app('winzip.zip',macho(A,adhoc),True,0o755,0);app('newos.zip',macho(A,adhoc),True,extra='<key>LSMinimumSystemVersion</key><string>15.0</string>')
app('xss<img src=x onerror=window.X=1>.zip'.replace('/',''),macho(A,adhoc),True,extra='<key>CFBundleShortVersionString</key><string>&lt;img src=x onerror=window.X=1&gt;</string>')
pack('crlf.zip',[('d/run.command','#!/bin/bash\r\npython3 a.py\r\n',0o755)]);pack('good.zip',[('d/run.command','#!/bin/bash\necho hi\n',0o755)]);pack('win.zip',[('a.exe','MZ',0o644)])
open('bad.zip','wb').write(b'x'*900);open('bad.dmg','wb').write(b'x'*900);open('bad.pkg','wb').write(b'x'*900);open('setup.exe','wb').write(b'MZ')
`,T]);
const E={'unsigned.zip':['完全没有签名','提示“已损坏”','芯片不支持'],'broken.zip':['签名不完整','提示“已损坏”'],'adhoc.zip':['临时签名','被拦截，要手动放行','最低系统：macOS 13.0'],'intel.zip':['只支持 Intel','还要装 Rosetta'],'winzip.zip':['标记为 Windows 来源','没有执行权限'],'newos.zip':['系统版本太低'],'crlf.zip':['Windows 换行','依赖 python3','脚本报错'],'good.zip':['有执行权限','换行格式正确'],'win.zip':['没有找到 .app','里面有 .exe'],'bad.zip':['不是有效的 zip'],'bad.dmg':['不是完整的 dmg'],'bad.pkg':['不是有效的 pkg'],'setup.exe':['这是 Windows 程序']};
(async()=>{let fail=0;const b=await chromium.launch(),p=await b.newPage({viewport:{width:1300,height:860}});p.setDefaultTimeout(5000);p.on('pageerror',e=>{fail++;console.log('脚本错误',e.message)});await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.click('[data-a="ctab:chk"]');
const run=async f=>{await p.setInputFiles('#pkgfile',f);await p.locator('.rp,.bad[role=alert]').first().waitFor();return p.locator('#cb').innerText()};
for(const[f,w]of Object.entries(E)){const t=await run(path.join(T,f)),m=w.filter(x=>!t.includes(x));if(m.length)fail++;console.log((m.length?'  失败 ':'  通过 ')+f+(m.length?' 缺少 '+m+'\n'+t:''))}
const x=fs.readdirSync(T).find(f=>f.startsWith('xss'));await run(path.join(T,x));await p.waitForTimeout(100);const inj=await p.evaluate(()=>window.X);if(inj)fail++;console.log(inj?'  失败 文件名注入':'  通过 文件名和版本号按文本显示');
await run(path.join(T,'unsigned.zip'));await p.click('[data-a=tryit]');const it=n=>p.locator(`.win.on .it:has(span:text-is("${n}"))`);await it('unsigned.zip').dblclick();await it('T').dblclick();const d=await p.locator('.dlg h3').innerText();const g=d.includes('已损坏');if(!g)fail++;console.log((g?'  通过 ':'  失败 ')+'试装自己的包会得到对应提示');
for(const f of process.argv.slice(2)){const t=await run(f);console.log('# '+t.replace(/\n+/g,' | ').slice(60,900))}
await b.close();console.log(fail?`失败 ${fail} 项`:'全部通过');process.exit(fail?1:0)})().catch(e=>{console.error(e);process.exit(1)});
