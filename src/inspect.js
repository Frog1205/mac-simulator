/* ---------- 安装包静态检测：只在本机读取，不上传 ---------- */
const Inspect=(()=>{
const u8=async(f,o,n)=>new Uint8Array(await f.slice(o,o+n).arrayBuffer());
const dv=b=>new DataView(b.buffer,b.byteOffset,b.byteLength);
const lat=b=>new TextDecoder('latin1').decode(b),utf=b=>new TextDecoder().decode(b);
const inflate=async(b,how)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream(how))).arrayBuffer());
const u64=(d,o)=>Number(d.getBigUint64(o));
const xmlPlist=t=>{const o={};for(const m of t.matchAll(/<key>([^<]+)<\/key>\s*<(string|integer)>([^<]*)</g))o[m[1]]??=m[3].replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');return o};
function binPlist(b){const d=dv(b),n=b.length,os=b[n-26],rs=b[n-25],top=u64(d,n-16),tab=u64(d,n-8);
 const int=(o,s)=>{let v=0;for(let i=0;i<s;i++)v=v*256+b[o+i];return v};
 const obj=i=>{let o=int(tab+i*os,os),t=b[o]>>4,l=b[o]&15;o++;if(l===15&&t>3){const s=1<<(b[o]&15);l=int(o+1,s);o+=1+s}
  if(t===5)return lat(b.subarray(o,o+l));if(t===6){let s='';for(let k=0;k<l;k++)s+=String.fromCharCode(int(o+k*2,2));return s}
  if(t===13){const r={};for(let k=0;k<l;k++)r[obj(int(o+k*rs,rs))]=obj(int(o+(l+k)*rs,rs));return r}
  if(t===1)return int(o,1<<l);return null};return obj(top)}
const plist=b=>lat(b.subarray(0,6))==='bplist'?binPlist(b):xmlPlist(utf(b));
/* 代码签名 SuperBlob */
function sig(b){if(b.length<12)return null;const d=dv(b);if(d.getUint32(0)!==0xfade0cc0)return null;const r={cms:false,linker:false,ticket:false,devid:false},n=d.getUint32(8);
 for(let i=0;i<n&&12+i*8+8<=b.length;i++){const t=d.getUint32(12+i*8),o=d.getUint32(16+i*8);if(o+16>b.length)continue;const len=d.getUint32(o+4);
  if(t===0)r.linker=!!(d.getUint32(o+12)&0x20000);
  if(t===0x10000&&len>8){r.cms=true;r.devid=lat(b.subarray(o,o+len)).includes('Developer ID Application')}
  if(t===0x10002)r.ticket=true}
 return r}
function macho(b){const d=dv(b),out=[];if(b.length<32)return out;const m=d.getUint32(0);
 const one=o=>{if(o+32>b.length||d.getUint32(o)!==0xcffaedfe)return;const cpu=d.getUint32(o+4,true),r={arch:cpu===0x100000c?'arm64':cpu===0x1000007?'x64':'其他',sig:null,min:null};
  let p=o+32;for(let i=d.getUint32(o+16,true);i>0&&p+16<=b.length;i--){const c=d.getUint32(p,true),s=d.getUint32(p+4,true);
   if(c===0x1d)r.sig=sig(b.subarray(o+d.getUint32(p+8,true),o+d.getUint32(p+8,true)+d.getUint32(p+12,true)))||{};
   if(c===0x32||c===0x24){const v=d.getUint32(p+(c===0x32?12:8),true);r.min=(v>>>16)+'.'+(v>>>8&255)}
   if(!s)break;p+=s}out.push(r)};
 if(m===0xcafebabe){const n=d.getUint32(4);if(n<20)for(let i=0;i<n;i++)one(d.getUint32(8+i*20+8))}else one(0);return out}
async function zipList(f){const tl=Math.min(f.size,65557),t=await u8(f,f.size-tl,tl),d=dv(t);let e=-1;for(let i=t.length-22;i>=0;i--)if(d.getUint32(i,true)===0x06054b50){e=i;break}
 if(e<0)throw Error('不是有效的 zip，文件可能没下载完整');const n=d.getUint16(e+10,true),sz=d.getUint32(e+12,true),off=d.getUint32(e+16,true);if(off===0xffffffff)throw Error('zip64 格式暂不支持');
 const c=await u8(f,off,sz),q=dv(c),L=[];L.back=false;let p=0;for(let i=0;i<n&&p+46<=c.length;i++){const nl=q.getUint16(p+28,true),xl=q.getUint16(p+30,true),cl=q.getUint16(p+32,true),host=c[p+5];
  let nm=utf(c.subarray(p+46,p+46+nl));if(nm.includes('\\')){L.back=true;nm=nm.replace(/\\/g,'/')}const hi=q.getUint32(p+38,true)>>>16;
  L.push({n:nm,win:host!==3&&host!==19&&!!(hi&0o111),m:q.getUint16(p+10,true),cs:q.getUint32(p+20,true),us:q.getUint32(p+24,true),mode:host===3||host===19?hi:null,o:q.getUint32(p+42,true)});p+=46+nl+xl+cl}
 return L}
async function zipRead(f,e){const h=dv(await u8(f,e.o,30)),s=e.o+30+h.getUint16(26,true)+h.getUint16(28,true),b=await u8(f,s,e.cs);return e.m===8?inflate(b,'deflate-raw'):b}
const guessArch=n=>/universal/i.test(n)?'universal':/arm64|aarch64|apple.?silicon|[-_ ]m\d\b/i.test(n)?'arm64':/x64|x86_64|intel|amd64/i.test(n)?'x64':null;
const AN={arm64:'只支持 Apple 芯片',x64:'只支持 Intel 芯片',universal:'通用版，两种芯片都原生支持'};
async function run(f){
 const R=[],add=(s,t,d='')=>R.push({s,t,d}),ext=(f.name.match(/\.([^.]+)$/)||[])[1]?.toLowerCase()||'',pk={file:f.name,name:f.name.replace(/\.[^.]+$/,''),kind:ext,sign:'unver',arch:'universal',mine:true};
 const WINP='包里写了 755，但 zip 标记为 Windows 来源，在 Mac 上双击解压时权限会被忽略（macOS 15 实测）。用 Python 打包的话，加一行 info.create_system = 3。',NOX='多半是在 Windows 上打的包，权限位丢了。请在 Mac 或 Linux 上重新压缩，或在打包脚本里设成 755。';
 const scr=(txt,name,exec,win)=>{if(exec===false){pk.noexec=true;add('bad',name+' 解压后没有执行权限','双击会提示没有访问权限。'+(win?WINP:NOX))}
  else if(exec)add('ok',name+' 有执行权限');
  if(/^#!.*\r|\r\n/.test(txt)){pk.crlf=true;add('bad',name+' 是 Windows 换行（CRLF）','Mac 会报 bad interpreter 或 command not found。请改成 LF 换行。')}else add('ok',name+' 换行格式正确');
  if(!txt.startsWith('#!'))add('warn',name+' 第一行没有 #!','建议第一行写 #!/bin/bash。');
  if(/python3?\b/.test(txt)){pk.py=true;add('warn',name+' 依赖 python3','干净的 Mac 上没有 python3，第一次运行会弹出“命令行开发者工具”安装窗口。')}
  if(/\/usr\/local\/bin/.test(txt)&&!/\/opt\/homebrew/.test(txt))add('warn',name+' 写死了 /usr/local/bin','Apple 芯片的 Homebrew 在 /opt/homebrew/bin。')};
 if(ext==='zip'){
  const L=await zipList(f),info=L.filter(e=>/(^|\/)[^/]+\.app\/Contents\/Info\.plist$/.test(e.n)&&!e.n.startsWith('__MACOSX')).sort((a,b)=>a.n.length-b.n.length)[0];
  const cmds=L.filter(e=>/\.(command|sh)$/.test(e.n)&&!e.n.startsWith('__MACOSX'));
  if(L.back)add('warn','zip 里的路径用了反斜杠','在 macOS 15 上双击解压正常，但用 ditto 命令解压会没有文件夹，只剩名字很长的文件。旧版 PowerShell 的 Compress-Archive 会这样，同时也存不了执行权限。');
  if(info){const root=info.n.slice(0,-'Contents/Info.plist'.length),P=plist(await zipRead(f,info));pk.name=root.replace(/\/$/,'').split('/').pop().replace(/\.app$/,'');pk.app=true;
   add('ok','找到 App：'+pk.name+'.app',[P.CFBundleIdentifier,P.CFBundleShortVersionString&&'版本 '+P.CFBundleShortVersionString].filter(Boolean).join('，'));
   const ex=L.find(e=>e.n===root+'Contents/MacOS/'+P.CFBundleExecutable)||L.find(e=>e.n.startsWith(root+'Contents/MacOS/')&&!e.n.endsWith('/'));
   const sealed=L.some(e=>e.n===root+'Contents/_CodeSignature/CodeResources'),staple=L.some(e=>e.n===root+'Contents/CodeResources');
   pk.min=P.LSMinimumSystemVersion||null;
   if(!ex){pk.broken=true;add('bad','App 里缺少主程序','Info.plist 指定的可执行文件不在包里，装上也打不开。')}
   else{if(ex.mode===null||!(ex.mode&0o111)){pk.noexec=true;add('bad','主程序解压后没有执行权限','双击会打不开。'+(ex.win?WINP:NOX))}
    if(ex.us>3e8)add('warn','主程序太大，没有读取芯片和签名信息');
    else{const M=macho(await zipRead(f,ex));
     if(!M.length)add('warn','主程序不是标准 Mac 程序','可能是脚本启动器，无法判断芯片架构。');
     else{const a=M.map(x=>x.arch);pk.arch=a.includes('arm64')&&a.includes('x64')?'universal':a.includes('arm64')?'arm64':'x64';
      add(pk.arch==='universal'?'ok':'warn',AN[pk.arch],pk.arch==='x64'?'Apple 芯片的 Mac 要先装 Rosetta。':pk.arch==='arm64'?'Intel Mac 打不开，需要另外提供 Intel 版。':'');
      pk.min??=M[0].min;const s=M.every(x=>x.sig)?M[0].sig:null;
      if(!s){pk.sign='unsigned';add('bad','完全没有签名','Apple 芯片拒绝运行没有签名的程序。至少要做一次临时签名：codesign --force --deep -s - 你的.app')}
      else if(!sealed){pk.sign='broken';add('bad','签名不完整','主程序有签名但 App 整体没有封装，下载后很可能提示“已损坏”。')}
      else if(s.devid&&staple){pk.sign='ok';add('ok','Developer ID 签名，并附带公证票据')}
      else if(s.devid){pk.sign='maybe';add('warn','有 Developer ID 签名，但包里没有公证票据','如果已经公证，联网时系统能在线查到；没有公证就会被拦。请在 Mac 上用 spctl -a -vv 确认。')}
      else if(s.cms)add('warn','有签名，但不是 Developer ID','在商店以外分发会被拦截。');
      else add('warn','只有临时签名（ad-hoc）','下载后第一次打开会被系统拦截，客户要去“隐私与安全性”里放行。')}}}
   if(pk.min)add('info','最低系统：macOS '+pk.min)}
  else if(cmds.length){pk.script=cmds[0].n.split('/').pop();add('info','这是脚本工具，没有 .app','入口：'+cmds.map(c=>c.n.split('/').pop()).join('、'));
   for(const c of cmds.slice(0,4))scr(utf(await zipRead(f,c)),c.n.split('/').pop(),c.mode===null?false:!!(c.mode&0o100),c.win);
   add('warn','脚本没有签名','下载后第一次双击会被系统拦截，需要手动放行。')}
  else if(L.some(e=>/\.(dmg|pkg)$/.test(e.n)))throw Error('zip 里面装的是 dmg 或 pkg。请解压后直接检测里面那个文件');
  else{add('bad','没有找到 .app 或 .command','这个 zip 里没有 Mac 能直接打开的程序。'+(L.some(e=>/\.exe$/i.test(e.n))?'里面有 .exe，看起来是 Windows 版。':''));pk.none=true}}
 else if(ext==='pkg'){
  const h=await u8(f,0,28),d=dv(h);if(lat(h.subarray(0,4))!=='xar!')throw Error('不是有效的 pkg，文件可能没下载完整');
  const hs=d.getUint16(4),cl=u64(d,8),x=new DOMParser().parseFromString(utf(await inflate(await u8(f,hs,cl),'deflate')),'text/xml'),kid=(n,t)=>[...n.children].find(c=>c.tagName===t);
  add('ok','有效的安装器包');const certs=[...x.getElementsByTagName('X509Certificate')].map(c=>atob(c.textContent.replace(/\s/g,''))).join(''),tr=lat(await u8(f,f.size-16,16)).includes('t8lr');
  if(certs.includes('Developer ID Installer')){pk.sign=tr?'ok':'maybe';add(tr?'ok':'warn','Developer ID Installer 签名'+(tr?'，并附带公证票据':'，但没有附公证票据'),tr?'':'如果没有做过公证，双击会被拦截。')}
  else if(certs)add('warn','有签名，但不是 Developer ID Installer');else add('bad','没有签名','下载后双击会被系统拦截，需要手动放行。');
  const ds=[...x.getElementsByTagName('file')].find(n=>kid(n,'name')?.textContent==='Distribution');
  if(ds){const da=kid(ds,'data'),o=+kid(da,'offset').textContent,l=+kid(da,'length').textContent,enc=kid(da,'encoding')?.getAttribute('style')||'';let b=await u8(f,hs+cl+o,l);if(enc.includes('gzip'))b=await inflate(b,'deflate');const t=utf(b);
   const ha=(t.match(/hostArchitectures="([^"]+)"/)||[])[1];if(ha){const A=ha.includes('arm64'),I=ha.includes('x86_64');pk.arch=A&&I?'universal':A?'arm64':'x64';add('info','安装器声明的芯片：'+ha,'这是安装器自己的声明，不代表里面程序的真实架构。')}else add('warn','没有声明支持的芯片','不声明 arm64 时，Apple 芯片可能要求先装 Rosetta。');
   const mi=(t.match(/<os-version[^>]*min="([^"]+)"/)||[])[1];if(mi){pk.min=mi;add('info','最低系统：macOS '+mi)}
   const ti=(t.match(/<title>([^<]+)/)||[])[1];if(ti&&!/[_{]/.test(ti))pk.name=ti}}
 else if(ext==='dmg'){
  const k=await u8(f,f.size-512,512),d=dv(k);if(f.size<512||lat(k.subarray(0,4))!=='koly')throw Error('不是完整的 dmg，文件可能没下载完，或者是特殊格式');add('ok','磁盘映像完整');
  const xo=u64(d,216),xl=u64(d,224),so=u64(d,296),sl=u64(d,304),t=xl&&xl<5e7?utf(await u8(f,xo,xl)):'';
  if(/Apple_APFS|Apple_HFS/.test(t))add('info','文件系统：'+(/Apple_APFS/.test(t)?'APFS':'HFS+'));
  const s=so&&sl&&sl<5e7?sig(await u8(f,so,sl)):null;
  if(s?.ticket){pk.sign='ok';add('ok','dmg 已签名，并附带公证票据')}
  else if(s?.devid){pk.sign='maybe';add('warn','dmg 有 Developer ID 签名，但没有附公证票据')}
  else{pk.sign='maybe';add('info','dmg 本身没有 Developer ID 签名','这很常见。关键看里面的 App 有没有签名和公证。')}
  const g=guessArch(f.name);if(g){pk.arch=g;add('info','文件名显示：'+AN[g],'根据文件名推测，没有读取程序本身。')}else{pk.arch='unknown';add('info','看不出支持哪种芯片')}
  add('warn','没有检查里面的 App','dmg 只能查外壳。想查芯片、签名和最低系统，请把里面的 .app 压成 zip 再拖进来。');pk.app=true;pk.name=pk.name.replace(/[-_ .]?(v?\d[\d.]*|arm64|aarch64|x64|x86_64|intel|universal|macos|mac|darwin).*$/i,'')||pk.name}
 else if(ext==='command'||ext==='sh'){pk.kind='zip';pk.script=f.name;add('info','单个脚本','只看文件无法知道执行权限，下载后通常会丢失，建议打成 zip 分发。');scr(await f.text(),f.name);add('warn','脚本没有签名','第一次双击会被系统拦截。')}
 else if(['exe','msi','msix'].includes(ext)){add('bad','这是 Windows 程序','Mac 不能直接安装，需要单独打 Mac 版。');pk.none=true}
 else if(ext==='app')throw Error('.app 其实是文件夹，请先压缩成 zip 再拖进来');
 else throw Error('只支持 zip、pkg、dmg、command、sh');
 return{name:f.name,size:f.size,rows:R,pk}}
return{run,macho,sig,plist}})();
