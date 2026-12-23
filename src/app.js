const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const mac=$('#mac'),HOME='/Users/demo',DESK=HOME+'/Desktop',DOWN=HOME+'/Downloads',TRASH=HOME+'/.Trash',APPS='/Applications',PW='1234';

/* ---------- 图标 ---------- */
const G={folder:'<path d="M12 20h15l5 5h20v23H12z" fill="#fff"/><path d="M12 29h40v19H12z" fill="#fff" opacity=".6"/>',globe:'<g fill="none" stroke="#fff" stroke-width="3"><circle cx="32" cy="32" r="18"/><path d="M14 32h36M32 14c-12 10-12 26 0 36 12-10 12-26 0-36z"/></g>',term:'<path d="m16 22 9 9-9 9M30 42h15" fill="none" stroke="#fff" stroke-width="4.5"/>',set:'<g stroke="#fff" stroke-width="4"><path d="M13 21h38M13 32h38M13 43h38"/></g><g fill="#fff"><circle cx="40" cy="21" r="6"/><circle cx="23" cy="32" r="6"/><circle cx="36" cy="43" r="6"/></g>',edit:'<path d="M17 12h30v40H17z" fill="#fff"/><path d="M22 22h20M22 29h20M22 36h12" stroke="#777" stroke-width="2.5"/>',grid:'<g fill="#fff"><path d="M14 14h10v10H14zM27 14h10v10H27zM40 14h10v10H40zM14 27h10v10H14zM27 27h10v10H27zM40 27h10v10H40zM14 40h10v10H14zM27 40h10v10H27zM40 40h10v10H40z"/></g>',note:'<path d="M16 14h32v28L38 52H16z" fill="#fff"/><path d="M22 24h20M22 32h14" stroke="#c78a00" stroke-width="3"/>',print:'<path d="M20 12h24v12H20zM12 24h40v18H12z" fill="#fff"/><path d="M20 36h24v16H20z" fill="#fff" stroke="#3a6b52" stroke-width="2.5"/>',drop:'<path d="M32 11c10 13 15 19 15 27a15 15 0 0 1-30 0c0-8 5-14 15-27z" fill="#fff"/>',book:'<path d="M12 16c8-3 15-2 20 2v32c-5-4-12-5-20-2zM52 16c-8-3-15-2-20 2v32c5-4 12-5 20-2z" fill="#fff"/>',coin:'<circle cx="32" cy="32" r="18" fill="#fff"/><path d="M25 23l7 9 7-9M32 32v11M25 34h14" stroke="#555" stroke-width="3" fill="none"/>',shot:'<path d="M14 24V14h10M40 14h10v10M50 40v10H40M24 50H14V40" fill="none" stroke="#fff" stroke-width="4"/><circle cx="32" cy="32" r="8" fill="#fff"/>',cup:'<path d="M16 20h26v18a12 12 0 0 1-12 12h-2a12 12 0 0 1-12-12z" fill="#fff"/><path d="M42 25h7v11h-7" fill="none" stroke="#fff" stroke-width="4"/>',box:'<path d="M32 12l19 9v22l-19 9-19-9V21z" fill="#fff"/><path d="M13 21l19 9 19-9M32 30v22" stroke="#8a5a2b" stroke-width="2.5" fill="none"/>'};
const app=(c,g)=>`<svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="14" fill="${c}"/><path d="M5 18A13 13 0 0 1 18 5h28a13 13 0 0 1 13 13" fill="none" stroke="#fff" opacity=".45"/>${G[g]}</svg>`;
const doc=(i)=>`<svg viewBox="0 0 64 64"><path d="M14 5h25l12 12v42H14z" fill="#fff" stroke="#9aa1a9"/><path d="M39 5v12h12z" fill="#d5dadf"/>${i}</svg>`;
const IC={dir:'<svg viewBox="0 0 64 64"><path d="M5 14h20l6 6h28v32H5z" fill="#2f8fd0"/><path d="M5 25h54v27a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#62b9ee"/></svg>',
 dmg:doc('<rect x="19" y="26" width="27" height="19" rx="3" fill="#a9b1ba"/><circle cx="40" cy="39" r="2.5" fill="#0b7a55"/><path d="M23 32h19" stroke="#6b737c" stroke-width="2"/>'),vol:'<svg viewBox="0 0 64 64"><path d="M14 14h36l8 26H6z" fill="#d7dce1"/><rect x="6" y="39" width="52" height="13" rx="3" fill="#9ba4ae"/><circle cx="50" cy="45.5" r="2.5" fill="#0b7a55"/></svg>',
 zip:doc('<path d="M30 8v5h4v5h-4v5h4v5h-4v5h4v5h-6v-5h2" fill="none" stroke="#6b737c" stroke-width="3"/><rect x="27" y="38" width="10" height="13" rx="2" fill="#6b737c"/>'),pkg:'<svg viewBox="0 0 64 64"><path d="M32 6l25 12v28L32 58 7 46V18z" fill="#c99559"/><path d="M7 18l25 12v28L7 46z" fill="#b17c40"/><path d="M19 12l25 12v9l-6-3v-3L13 15z" fill="#f2dcbf"/></svg>',
 cmd:doc('<rect x="19" y="24" width="27" height="21" rx="3" fill="#222"/><path d="m24 30 4 4-4 4M31 39h8" fill="none" stroke="#fff" stroke-width="2"/>'),txt:doc('<path d="M21 26h22M21 33h22M21 40h15" stroke="#8b939c" stroke-width="2.5"/>'),img:doc('<rect x="19" y="25" width="26" height="20" fill="#e99a7a"/><path d="m19 45 9-11 6 6 4-4 7 9z" fill="#17323f"/>'),
 trash:'<svg viewBox="0 0 64 64"><path d="M14 17h36l-4 41H18z" fill="#e8ebee" stroke="#98a0a8" stroke-width="2"/><path d="M24 24l2 27M32 24v27M40 24l-2 27" stroke="#98a0a8" stroke-width="2"/><path d="M11 13h42v5H11zM26 8h12v5H26z" fill="#98a0a8"/></svg>'};
const SYS={finder:['访达','#1f7fc4','folder'],browser:['浏览器','#0c7f8c','globe'],term:['终端','#25282d','term'],settings:['系统设置','#6c737c','set'],edit:['文本编辑','#c98a12','edit']};
const LOGO='<svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 14 6 4l3 5 2-3 4 8z" fill="currentColor"/></svg>';

/* ---------- 示例安装包 ---------- */
const PK0=[
 {id:'note',name:'示例便签',file:'示例便签-2.1.dmg',kind:'dmg',sign:'ok',arch:'universal',ic:['#e0a008','note'],mb:46,d:'最常见：dmg 拖拽安装'},
 {id:'print',name:'示例打印',file:'示例打印-1.4.pkg',kind:'pkg',sign:'ok',arch:'universal',ic:['#2f7d5b','print'],mb:88,d:'pkg 安装向导'},
 {id:'color',name:'示例取色',file:'示例取色.zip',kind:'zip',sign:'unver',arch:'universal',ic:['#b5397c','drop'],mb:12,d:'没有公证，会被系统拦截'},
 {id:'shelf',name:'示例书架',file:'示例书架-arm64.dmg',kind:'dmg',sign:'broken',arch:'arm64',ic:['#7a4b2a','book'],mb:93,d:'会提示“已损坏”'},
 {id:'ledger',name:'示例账本',file:'示例账本-x64.dmg',kind:'dmg',sign:'ok',arch:'x64',ic:['#3c5f8a','coin'],mb:71,d:'只支持 Intel 芯片的老软件'},
 {id:'shot',name:'示例截图',file:'示例截图-3.0.dmg',kind:'dmg',sign:'ok',arch:'universal',perm:'屏幕录制',ic:['#c93a1e','shot'],mb:39,d:'需要授予屏幕录制权限'},
 {id:'tool',name:'示例脚本工具',file:'示例脚本工具.zip',kind:'zip',sign:'unver',arch:'universal',script:'run.command',py:true,ic:['#25282d','term'],mb:1,d:'双击 run.command 启动'},
 {id:'cup',name:'示例茶杯',file:'',kind:'brew',sign:'ok',arch:'universal',ic:['#8a5a2b','cup'],mb:20,cask:'demo-cup',d:'用 Homebrew 安装'}];

/* ---------- 状态 ---------- */
const KEY='mac-sim-v1';
const dir=(n,c=[],o={})=>({n,k:'dir',c,...o});
const freshFS=()=>dir('',[
 dir('Applications',Object.entries(SYS).filter(([k])=>k!=='finder').map(([k,v])=>({n:v[0]+'.app',k:'app',sys:k})),{l:'应用程序'}),
 dir('Users',[dir('demo',[
  dir('Desktop',[dir('客户资料',[{n:'安装记录.txt',k:'txt',t:'客户姓名：\n电脑芯片：\n系统版本：\n已安装软件：\n'}]),{n:'练习文稿.txt',k:'txt',t:'这份文稿用来练习编辑快捷键。\n\n把第一行复制到最后一行，再撤销一次。\n用查找功能找到“快捷键”三个字。\n试试一次跳到行首、行尾，再删掉一个词。\n'}],{l:'桌面'}),
  dir('Documents',[{n:'报价单.txt',k:'txt',t:'上门安装服务\n远程协助服务\n'}],{l:'文稿'}),dir('Downloads',[],{l:'下载'}),dir('.Trash',[],{l:'废纸篓',hid:1}),{n:'.zprofile',k:'txt',hid:1,t:'# 终端启动配置\n'}])],{l:'用户'}),
 dir('Volumes',[],{l:'磁盘'})]);
const fresh=()=>({fs:freshFS(),pk:[],chip:'arm',os:'15',cmd:/Mac/.test(navigator.platform)?'mac':'alt',rosetta:false,brew:false,brewPath:false,clt:false,allowed:{},opened:{},perms:{},blocked:null,done:{},kdone:{},ime:'拼',hidden:false});
let S=fresh();try{const o=JSON.parse(localStorage.getItem(KEY));if(o?.fs)S={...S,...o}}catch{}
let svT;const save=()=>{clearTimeout(svT);svT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}},200)};
const pkOf=id=>PK0.find(p=>p.id===id)||S.pk.find(p=>p.id===id);
const VER={14:'14.7',15:'15.6'},chipName=()=>S.chip==='arm'?'Apple 芯片（M 系列）':'Intel 芯片';

/* ---------- 文件系统 ---------- */
const N=p=>p.split('/').filter(Boolean).reduce((n,s)=>n?.c?.find(x=>x.n===s),S.fs);
const up=p=>p.replace(/\/[^/]*$/,'')||'/',base=p=>p.split('/').pop(),J=(a,b)=>(a==='/'?'':a)+'/'+b;
const lab=n=>n.l||n.n.replace(/\.app$/,'')||'Macintosh HD';
const rm=p=>{const d=N(up(p)),i=d.c.findIndex(x=>x.n===base(p));return i<0?null:d.c.splice(i,1)[0]};
const uniq=(d,n)=>{if(!d.c.some(x=>x.n===n))return n;const m=n.match(/^(.*?)(\.[^.]+)?$/);for(let i=2;;i++){const t=`${m[1]} ${i}${m[2]||''}`;if(!d.c.some(x=>x.n===t))return t}};
const put=(p,n)=>{const d=N(p);n.n=uniq(d,n.n);d.c.push(n);return J(p,n.n)};
const icon=n=>n.k==='app'?(n.sys?app(SYS[n.sys][1],SYS[n.sys][2]):app(...(pkOf(n.id)?.ic||['#59636e','box']))):n.vol?IC.vol:IC[n.k]||IC.txt;
const redraw=()=>{W.forEach(w=>w.app==='finder'&&w.draw());drawDesk();save()};

/* ---------- 窗口 ---------- */
const W=[];let act=null,front='finder',zi=10,wid=0;const run=new Map([['finder',{}]]);
const D={app:'finder',desk:true,path:DESK,sel:[]};
const appName=a=>SYS[a]?.[0]||run.get(a)?.name||a;
const appIcon=a=>SYS[a]?app(SYS[a][1],SYS[a][2]):run.get(a)?.icon||IC.pkg;
function win(o){const w=Object.assign({id:++wid,w:560,h:380},o);if(!run.has(w.app))run.set(w.app,{});
 const el=w.el=document.createElement('section');el.className='win';el.innerHTML=`<header><div class="tl"><button data-a="close" data-g="×" aria-label="关闭"></button><button data-a="min" data-g="−" aria-label="最小化"></button><button data-a="zoom" data-g="+" aria-label="全屏"></button></div><b></b></header><div class="body"></div>`;
 const mw=mac.clientWidth,mh=mac.clientHeight-28-76,k=W.length%5*22;el.style.width=Math.min(w.w,mw-12)+'px';el.style.height=Math.min(w.h,mh-8)+'px';
 el.style.left=Math.max(6,(mw-Math.min(w.w,mw-12))/3+k)+'px';el.style.top=34+Math.max(0,Math.min((mh-w.h)/3,60))+k/2+'px';
 w.body=$('.body',el);w.title=t=>$('header b',el).textContent=t;el._w=w;$('#wins').append(el);W.push(w);w.draw();focusW(w);return w}
function focusW(w){act=w;front=w?w.app:front;if(w){w.el.style.zIndex=++zi;w.el.hidden=false}W.forEach(x=>x.el.classList.toggle('on',x===w));chrome();
 const t=w&&$('textarea,.term input',w.body);if(t)t.focus({preventScroll:true});else if(!$('.ov input'))mac.focus({preventScroll:true})}
const topOf=(a)=>W.filter(w=>!w.el.hidden&&(!a||w.app===a)).sort((x,y)=>y.el.style.zIndex-x.el.style.zIndex)[0];
function closeW(w){if(!w)return false;w.el.remove();W.splice(W.indexOf(w),1);w.onclose?.();const n=topOf(w.app);if(n)focusW(n);else{act=null;W.forEach(x=>x.el.classList.remove('on'));if(w.app==='inst'){run.delete('inst');front='finder'}chrome();mac.focus()}return true}
function activate(a){front=a;run.get(a)&&(run.get(a).hide=false);const L=W.filter(w=>w.app===a);L.forEach(w=>w.el.hidden=false);const t=topOf(a);if(t)focusW(t);else{act=null;W.forEach(x=>x.el.classList.remove('on'));chrome()}return !!t}
function quit(a){if(a==='finder')return toast('访达一直在运行，不能退出。');W.filter(w=>w.app===a).forEach(w=>{w.el.remove();W.splice(W.indexOf(w),1);w.onclose?.()});run.delete(a);if(a.startsWith('/'))emit('quit:'+a.split('#')[1]);const t=topOf();if(t)focusW(t);else{front='finder';act=null;chrome()}}
const OPEN={finder:p=>finder(p||HOME),browser:()=>browser(),term:()=>term(),settings:s=>settings(s),edit:()=>edit()};
const openSys=a=>{if(run.has(a)&&W.some(w=>w.app===a))return activate(a);OPEN[a]()};

/* ---------- 弹窗与提示 ---------- */
function ov(html,cls=''){const o=document.createElement('div');o.className='ov '+cls;o.innerHTML=html;mac.append(o);return o}
function dlg({ic,t,m,b,input,hint}){return new Promise(res=>{const o=ov(`<div class="dlg" role="dialog" aria-modal="true">${ic||IC.pkg}<h3>${esc(t)}</h3>${m?`<p>${esc(m)}</p>`:''}${input!=null?`<input id="dlg-in" class="${hint?'secret':''}" autocomplete="off" placeholder="${esc(hint||'')}" value="${esc(input)}">`:''}${b.map((x,i)=>`<button class="btn ${i===0?'p':''}" data-i="${i}">${esc(x)}</button>`).join('')}</div>`);
 const i=$('input',o),end=v=>{o.remove();if(act)focusW(act);else mac.focus();res(input!=null?{i:v,v:i.value}:v)};o._end=end;o._n=b.length;
 o.onclick=e=>{const x=e.target.closest('[data-i]');if(x)end(+x.dataset.i)};(i||$('.btn',o)).focus()})}
async function askPw(m){for(let bad=false;;bad=true){const p=dlg({ic:app('#6c737c','set'),t:m,m:'练习用密码固定是 1234，请不要输入你的真实密码。',input:'',hint:'练习密码 1234',b:['好','取消']});if(bad)$('.ov:last-of-type .dlg')?.classList.add('shake');const r=await p;if(r.i!==0)return false;if(r.v===PW)return true}}
let toT;function toast(m){$('.toast')?.remove();const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;mac.append(t);clearTimeout(toT);toT=setTimeout(()=>t.remove(),4200)}
async function progress(title,ic,ms=1100){const o=ov(`<div class="dlg">${ic}<h3>${esc(title)}</h3><div class="prog"><i></i></div></div>`);const i=$('i',o);for(let k=1;k<=5;k++){await wait(ms/5);i.style.width=k*20+'%'}await wait(150);o.remove()}

/* ---------- 能不能打开 ---------- */
const vc=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){const d=(x[i]||0)-(y[i]||0);if(d)return d}return 0};
function gate(p,e){ /* e: chip, os, q, allowed, opened, rosetta */
 if(p.none||p.broken)return'nope';if(p.arch==='arm64'&&e.chip==='intel')return'arch';if(p.min&&vc(p.min,VER[e.os])>0)return'os';if(p.noexec)return'noexec';
 if(e.q&&!(p.kind==='pkg'&&p.sign==='ok')){if(p.sign==='broken'||p.sign==='unsigned'&&e.chip==='arm')return'damaged';if(p.sign==='ok'?!e.opened:!e.allowed)return p.sign==='ok'?'confirm':'blocked'}
 if(p.sign==='unsigned'&&e.chip==='arm'&&!p.script)return'dead';if(p.arch==='x64'&&e.chip==='arm'&&!e.rosetta)return'rosetta';return'run'}
const envNow=(n)=>({chip:S.chip,os:S.os,q:n.q,allowed:S.allowed[n.id],opened:S.opened[n.id],rosetta:S.rosetta});
const cut=p=>N(p)&&toTrash(p);
async function openApp(path,rc){const n=N(path);if(!n)return;if(n.sys)return openSys(n.sys);const p={...pkOf(n.id),...(n.fix||{})},key=path+'#'+n.id,isPkg=n.k==='pkg',isCmd=n.k==='cmd',ic=icon(n),nm=n.n.replace(/\.app$/,'');
 if(run.has(key))return activate(key);
 if(n.x&&p.noexec)p.noexec=false;if(isPkg){p.arch='universal';p.noexec=false;p.min=null}
 const g=gate(p,envNow(n));
 const go=()=>isPkg?installer(path):isCmd?runScript(path):launch(path);
 if(g==='nope')return dlg({ic,t:`应用程序“${nm}”无法打开。`,b:['好']});
 if(g==='arch')return dlg({ic,t:`你无法打开应用程序“${nm}”，因为此 Mac 不支持该应用程序。`,m:'练习说明：这个 App 只有 Apple 芯片版，这台是 Intel 芯片。',b:['好']});
 if(g==='os')return dlg({ic,t:`你无法打开此版本的“${nm}”。`,m:`需要 macOS ${p.min} 或更高版本，这台 Mac 是 macOS ${VER[S.os]}。`,b:['好']});
 if(g==='noexec')return isCmd?dlg({ic,t:`无法执行文件“${n.n}”，因为你没有正确的访问权限。`,m:'要查看或更改访问权限，请在“访达”中选择文件，然后选取“文件”>“显示简介”。',b:['好']}):dlg({ic,t:`应用程序“${nm}”无法打开。`,m:'练习说明：主程序没有执行权限，需要用终端 chmod +x 修复。',b:['好']});
 if(g==='damaged'){emit('damaged:'+n.id);if(await dlg({ic,t:`“${nm}”已损坏，无法打开。你应该将它移到废纸篓。`,m:'此文件是从互联网下载的。',b:['取消','移到废纸篓']})===1)cut(path);return}
 if(g==='dead')return dlg({ic,t:`“${nm}”意外退出。`,m:'练习说明：Apple 芯片拒绝运行没有签名的程序。请用 codesign --force --deep -s - 做临时签名。',b:['好']});
 if(g==='confirm'){if(await dlg({ic,t:`“${nm}”是从互联网下载的 App。你确定要打开吗？`,m:'Apple 已检查此 App，未发现恶意软件。',b:['打开','取消']})!==0)return;S.opened[n.id]=true}
 if(g==='blocked'){emit('block:'+n.id);S.blocked={path,id:n.id,nm};save();
  if(S.os==='14'&&rc){if(await dlg({ic,t:`macOS 无法验证“${nm}”的开发者。你确定要打开它吗？`,m:'打开后，它会被保存为例外，以后可以直接双击。',b:['取消','打开','移到废纸篓']})!==1)return;S.allowed[n.id]=true;emit('allow:'+n.id)}
  else{const r=S.os==='14'?await dlg({ic,t:`无法打开“${nm}”，因为 Apple 无法检查其是否包含恶意软件。`,m:'此软件需要更新。请联系开发者了解更多信息。',b:['好','移到废纸篓']}):await dlg({ic,t:`未打开“${nm}”`,m:`Apple 无法验证“${nm}”是否包含可能危害 Mac 安全或泄漏隐私的恶意软件。`,b:['完成','移到废纸篓']});if(r===1)cut(path);return}}
 if(g==='rosetta'){if(await dlg({ic:app('#6c737c','set'),t:`若要打开“${nm}”，你需要安装 Rosetta。`,m:'Rosetta 能让为 Intel 芯片制作的软件在 Apple 芯片上运行。',b:['安装','以后']})!==0)return;if(!await askPw('“安装器”想要进行更改。'))return;await progress('正在安装 Rosetta…',app('#6c737c','set'));S.rosetta=true;emit('rosetta')}
 save();const again=gate(p,envNow(n));again==='run'?go():openApp(path)}
function launch(path){const n=N(path),p=pkOf(n.id),key=path+'#'+n.id;run.set(key,{name:n.n.replace(/\.app$/,''),icon:icon(n),path});emit('open:'+n.id);
 const vol=path.startsWith('/Volumes/');win({app:key,w:440,h:300,draw(){this.title(run.get(key).name);const ok=S.perms[n.id];
  this.body.innerHTML=`<div class="pad"><h2>${esc(run.get(key).name)}已经正常打开</h2><p>运行方式：${p.arch==='x64'&&S.chip==='arm'?'通过 Rosetta 转译':'原生运行'}</p><p>所在位置：${esc(up(path))}</p>${vol?'<p class="warn"><b>你正在从磁盘映像里直接运行。</b>推出映像后它就会消失，请先拖到“应用程序”。</p>':''}${p.perm?`<p>${esc(p.perm)}权限：<b class="${ok?'good':'bad'}">${ok?'已允许':'未允许'}</b></p><button class="btn p" data-a="useperm:${n.id}">开始截图</button>`:'<p>点左上角红色按钮只会关闭窗口，App 仍在运行。要真正退出，请按 ⌘Q。</p>'}</div>`}})}
async function runScript(path){const n=N(path),p=pkOf(n.id),w=term();emit('script:'+n.id);await wait(200);out(w,`demo@Mac ~ % ${path.replace(/ /g,'\\ ')} ; exit;`);await wait(400);
 if(p.crlf&&!n.lf){out(w,`zsh: ${path}: bad interpreter: /bin/bash^M: no such file or directory`);return}
 if(p.py&&!S.clt){out(w,'xcode-select: note: No developer tools were found, requesting install.');return clt()}
 out(w,'正在启动…');await wait(500);out(w,`${p.name} 已启动，关闭这个终端窗口就会停止。`);S.opened[n.id]=true;save();emit('open:'+n.id)}
async function clt(){if(S.clt)return;if(await dlg({ic:app('#6c737c','set'),t:'“python3”命令需要使用命令行开发者工具。你要现在安装该工具吗？',m:'真机上下载约需几分钟到几十分钟，取决于网速。',b:['安装','取消']})!==0)return;await progress('正在下载命令行开发者工具…',app('#6c737c','set'),1600);S.clt=true;save();emit('clt');toast('命令行开发者工具已安装，请重新打开刚才的脚本。')}

/* ---------- 打开文件 ---------- */
function openPath(p,rc){const n=N(p);if(!n)return;
 if(n.k==='dir'){if(act?.app==='finder'){act.path=p;act.sel=[];act.draw();chrome()}else finder(p);return}
 if(['app','pkg','cmd'].includes(n.k))return openApp(p,rc);if(n.k==='dmg')return mount(p);if(n.k==='zip')return unzip(p);if(n.k==='txt')return edit(p);quick(p)}
async function mount(p){const n=N(p),k=pkOf(n.id),v='/Volumes/'+k.name;if(!N(v)){await progress(`正在打开“${n.n}”…`,IC.dmg,700);if(!N(p))return;N('/Volumes').c.push(dir(k.name,[{n:k.name+'.app',k:'app',id:k.id,q:n.q}],{vol:1,id:k.id}));emit('mount:'+k.id);redraw()}finder(v)}
function eject(p){const v='/'+p.split('/').slice(1,3).join('/'),n=N(v);if(!n?.vol)return toast('请先选中一个已打开的磁盘映像。');if([...run.keys()].some(k=>k.startsWith(v+'/')))return dlg({ic:IC.vol,t:`磁盘“${n.n}”未推出，因为一个或多个程序正在使用它。`,m:'先退出正在运行的 App，再推出。',b:['好']});rm(v);W.filter(w=>w.app==='finder'&&w.path?.startsWith(v)).forEach(closeW);emit('eject:'+n.id);redraw()}
async function unzip(p){const n=N(p),k=pkOf(n.id);await progress(`正在解压缩“${n.n}”…`,IC.zip,600);const d=up(p);if(k.none)toast('解压完成，但里面没有 Mac 能打开的程序。');put(d,k.script?dir(k.name,[{n:k.script,k:'cmd',id:k.id,q:n.q},{n:'说明.txt',k:'txt',t:'双击 '+k.script+' 启动。\n'}]):k.none?dir(k.name,[]):{n:k.name+'.app',k:'app',id:k.id,q:n.q});emit('unzip:'+k.id);redraw()}
async function moveTo(src,dst,copy){const n=N(src),d=N(dst);if(!n||d?.k!=='dir'||up(src)===dst&&!copy||dst===src||dst.startsWith(src+'/'))return;
 if(dst===TRASH)return toTrash(src);if(src.startsWith('/Volumes/'))copy=true;if(dst.startsWith('/Volumes'))return toast('磁盘映像是只读的，不能往里放东西。');
 if(n.sys)return toast('系统自带的 App 不能移动。');
 if(d.c.some(x=>x.n===n.n)&&up(src)!==dst){if([...run.keys()].some(k=>k.startsWith(J(dst,n.n)+'#')))return dlg({ic:icon(n),t:`无法完成此操作，因为项目“${lab(n)}”正在使用。`,m:'更新 App 之前，要先按 ⌘Q 退出旧版本。',b:['好']});if(await dlg({ic:icon(n),t:`此位置已有名为“${lab(n)}”的项目。你要用正在移动的项目替换它吗？`,b:['替换','停止']})!==0)return;rm(J(dst,n.n))}
 if(copy&&n.k==='app')await progress(`正在将“${lab(n)}”拷贝到“${lab(d)}”`,icon(n));
 const c=copy?JSON.parse(JSON.stringify(N(src))):rm(src);if(c.vol){delete c.vol}put(dst,c);if(dst===APPS&&c.id)emit('copy:'+c.id);redraw()}
function toTrash(p){const n=N(p);if(!n||[APPS,DESK,DOWN,TRASH,HOME,HOME+'/Documents','/Users','/Volumes'].includes(p))return toast('这个项目不能删除。');if(n.vol)return eject(p);if(p.startsWith('/Volumes/'))return toast('磁盘映像是只读的。');if(n.sys)return toast('系统自带的 App 不能删除。');
 if([...run.keys()].some(k=>k.startsWith(p+'#')))return dlg({ic:icon(n),t:`项目“${lab(n)}”不能移到废纸篓，因为它正在打开。`,m:'关闭窗口不等于退出。请先按 ⌘Q 退出它。',b:['好']});
 if(p.startsWith(TRASH+'/'))return;put(TRASH,rm(p));if(n.k==='app')emit('trash:'+n.id);redraw()}
async function emptyTrash(){const t=N(TRASH);if(!t.c.length)return toast('废纸篓是空的。');if(await dlg({ic:IC.trash,t:'你确定要永久抹掉废纸篓中的项目吗？',m:'此操作不能撤销。',b:['清倒废纸篓','取消']})===0){t.c=[];emit('empty');redraw()}}

/* ---------- 访达 ---------- */
const view=()=>act?.app==='finder'?act:front==='finder'&&!act?D:null;
const itemHTML=(n,p,sel)=>`<div class="it ${sel?'sel':''} ${n.hid||n.n[0]==='.'?'hid':''}" data-p="${esc(p)}" ${n.k==='dir'?`data-drop="${esc(p)}"`:''}>${icon(n)}<span>${esc(lab(n))}</span></div>`;
const kids=p=>(N(p)?.c||[]).filter(n=>S.hidden||!(n.hid||n.n[0]==='.'));
function drawDesk(){const v=N('/Volumes').c.map(n=>itemHTML(n,'/Volumes/'+n.n,D.sel.includes('/Volumes/'+n.n)));$('#desk').innerHTML=v.concat(kids(DESK).map(n=>itemHTML(n,J(DESK,n.n),D.sel.includes(J(DESK,n.n))))).join('')}
function finder(path){return win({app:'finder',path,sel:[],w:600,h:370,draw(){let n=N(this.path);if(!n){this.path=HOME;n=N(HOME)}const P=this.path;this.title(lab(n));
 const s=[[APPS,app('#3b7dd8','grid')],[DESK,IC.dir],[HOME+'/Documents',IC.dir],[DOWN,IC.dir],[TRASH,IC.trash]],sb=([p,i])=>`<button class="${p===P?'on':''}" data-a="cd:${esc(p)}" data-drop="${esc(p)}">${i}${esc(lab(N(p)))}</button>`;
 const list=n.vol?`<div class="grid dmg">${itemHTML(n.c[0],J(P,n.c[0].n),this.sel.includes(J(P,n.c[0].n)))}<i>→</i><div class="it" data-drop="${APPS}" data-p="${APPS}">${app('#3b7dd8','grid')}<span>应用程序</span></div><p>把左边的图标拖到右边的“应用程序”</p></div>`
 :`<div class="grid" data-drop="${esc(P)}">${P===TRASH&&n.c.length?'<div style="width:100%;text-align:right"><button class="btn" data-a="empty">清倒</button></div>':''}${kids(P).map(c=>itemHTML(c,J(P,c.n),this.sel.includes(J(P,c.n)))).join('')||'<p>这里没有项目</p>'}</div>`;
 this.body.innerHTML=`<div class="fd"><div class="side"><small>个人收藏</small>${s.map(sb).join('')}${N('/Volumes').c.length?'<small>位置</small>'+N('/Volumes').c.map(v=>sb(['/Volumes/'+v.n,IC.vol])+`<button data-a="eject:/Volumes/${esc(v.n)}">⏏ 推出</button>`).join(''):''}</div>${list}</div>`}})}
function select(p,el){const v=el.closest('#desk')?D:act;if(!v)return;v.sel=[p];$$('.it.sel',v.desk?$('#desk'):v.body).forEach(e=>e.classList.remove('sel'));el.classList.add('sel')}
const sel1=()=>{const v=view();return v?.sel.find(p=>N(p))};const needSel=()=>{const p=sel1();if(!p)toast('先点一下要操作的文件，再按快捷键。');return p};
function rename(p){const n=N(p),el=$$('.it').find(e=>e.dataset.p===p);if(!el||n.sys||n.vol||n.l)return toast('这个项目不能改名。');const i=document.createElement('input');i.value=n.n;$('span',el).replaceWith(i);i.focus();const d=n.n.lastIndexOf('.');i.setSelectionRange(0,d>0?d:n.n.length);let end=false;
 const ok=()=>{if(end)return;end=true;const v=i.value.trim().replace(/\//g,'-');if(v&&v!==n.n){if(N(up(p)).c.some(x=>x.n===v))toast('已有同名项目。');else{n.n=v;const w=view();if(w)w.sel=[J(up(p),v)]}}redraw()};i.onblur=ok;i.onkeydown=e=>{e.stopPropagation();if(e.isComposing)return;if(e.key==='Enter')i.blur();if(e.key==='Escape'){end=true;redraw()}}}
function newFolder(){const v=view()||D;if(v.path.startsWith('/Volumes'))return toast('磁盘映像是只读的。');const p=put(v.path,dir('未命名文件夹'));v.sel=[p];redraw();rename(p)}
function info(p){const n=N(p),k=pkOf(n.id),ty={dir:'文件夹',app:'应用程序',dmg:'磁盘映像',zip:'ZIP 归档',pkg:'安装器软件包',cmd:'终端脚本',txt:'纯文本文稿',img:'PNG 图像'}[n.k];emit('info');dlg({ic:icon(n),t:lab(n)+' 简介',m:[`种类：${ty}${n.k==='app'&&k?'（'+({universal:'通用',arm64:'Apple 芯片',x64:'Intel',unknown:'架构未知'}[k.arch])+'）':''}`,`位置：${up(p)}`,k?.mb?`大小：${k.mb} MB`:'',n.q?'来源：从互联网下载':''].filter(Boolean).join('　'),b:['好']})}
function quick(p){const n=N(p),o=ov(`<div class="dlg" style="width:min(420px,94%)">${icon(n)}<h3>${esc(lab(n))}</h3>${n.t?`<p style="white-space:pre-wrap;text-align:left">${esc(n.t.slice(0,400))}</p>`:''}<button class="btn" data-i="0">关闭（空格）</button></div>`,'quick');o._end=()=>o.remove();o.onclick=()=>o.remove()}

/* ---------- 浏览器 ---------- */
function browser(){return win({app:'browser',w:620,h:420,tabs:['下载中心'],cur:0,shut:[],draw(){this.title('浏览器');const t=this.tabs[this.cur];
 this.body.innerHTML=`<div class="tabs">${this.tabs.map((x,i)=>`<button class="${i===this.cur?'on':''}" data-a="tab:${i}">${esc(x)}</button>`).join('')}</div><div class="tabs"><input class="url" aria-label="地址栏" value="${t==='下载中心'?'下载中心.示例':''}" placeholder="输入网址"></div>${t==='下载中心'?`<div class="pad"><h2>下载中心</h2><p>这些都是练习用的假软件，每个对应一种真实情况。</p>${[...PK0.filter(p=>p.file),...S.pk].map(p=>`<div class="dl">${app(...p.ic)}<div><b>${esc(p.file)}</b><small>${esc(p.d)}</small></div><button class="btn p" data-a="dl:${p.id}">下载</button></div>`).join('')}</div>`:'<div class="pad"><h2>新标签页</h2><p>按 ⌘W 关闭它，再按 ⇧⌘T 找回来。</p></div>'}`}})}
async function download(id){const p=pkOf(id);await progress(`正在下载“${p.file}”…`,IC[p.kind]||IC.zip,700);const path=put(DOWN,{n:p.file,k:p.kind,id,q:true});emit('dl:'+id);redraw();const w=W.find(w=>w.app==='finder'&&!w.path.startsWith('/Volumes'));if(w){w.path=DOWN;w.sel=[path];w.draw();focusW(w)}else finder(DOWN).sel=[path];toast('下载完成，文件在“下载”文件夹里。')}

/* ---------- 文本编辑 ---------- */
function edit(path){return win({app:'edit',w:520,h:360,path,find:false,draw(){const n=path&&N(path);this.title(n?n.n:'未命名');this.body.innerHTML=`<div class="ed"><label hidden>查找<input class="url" aria-label="查找"></label><textarea spellcheck="false" aria-label="文稿内容">${esc(n?n.t:'')}</textarea></div>`;
 const f=$('input',this.body),t=$('textarea',this.body);f.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.stopPropagation();const i=t.value.indexOf(f.value,t.selectionEnd),k=i<0?t.value.indexOf(f.value):i;if(k<0||!f.value)return toast('没有找到。');t.focus();t.setSelectionRange(k,k+f.value.length)}}}})}
function saveDoc(){if(act?.app!=='edit')return toast('这个窗口没有需要保存的内容。');const v=$('textarea',act.body).value;let n=act.path&&N(act.path);if(!n){act.path=put(HOME+'/Documents',{n:'未命名.txt',k:'txt',t:''});n=N(act.path);act.title(n.n)}n.t=v;redraw();toast(`已保存“${n.n}”。`)}

/* ---------- 安装器 ---------- */
function installer(path){const n=N(path),p=pkOf(n.id),ST=['介绍','许可','目的宗卷','安装类型','安装','摘要'];emit('pkgopen:'+p.id);
 return win({app:'inst',w:560,h:350,i:0,p,path,draw(){this.title('安装“'+p.name+'”');const T=[`<h2>欢迎使用“${esc(p.name)}”安装器</h2><p>你将被引导完成安装此软件所需的步骤。</p>`,'<h2>软件许可协议</h2><p>这是练习用的示例协议。真实安装时，点“继续”后还要再点一次“同意”。</p>','<h2>选择目的宗卷</h2><p>你要将软件安装到哪里？</p><p><b>Macintosh HD</b>，为这台电脑上的所有用户安装</p>',`<h2>在“Macintosh HD”上进行标准安装</h2><p>这将占用你电脑上 ${p.mb||60} MB 的空间。</p>`,'<h2>正在安装</h2><div class="prog"><i></i></div><p>正在写入文件…</p>','<h2>安装成功</h2><p>软件已安装到“应用程序”文件夹。</p>'][this.i];
  this.body.innerHTML=`<div class="inst"><ol>${ST.map((s,i)=>`<li class="${i===this.i?'on':''}">${s}</li>`).join('')}</ol><section><div>${T}</div><footer>${this.i>0&&this.i<4?'<button class="btn" data-a="inst:-1">返回</button>':''}${this.i===4?'':`<button class="btn p" data-a="inst:1">${this.i===3?'安装':this.i===5?'关闭':'继续'}</button>`}</footer></section></div>`}})}
async function instGo(w,d){if(w.i===1&&d>0&&await dlg({ic:IC.pkg,t:'若要继续安装软件，你必须同意软件许可协议中的条款。',b:['同意','不同意']})!==0)return;
 if(w.i===3&&d>0){if(!await askPw('“安装器”正在尝试安装新软件。'))return;w.i=4;w.draw();for(let k=1;k<=5;k++){await wait(260);const b=$('.prog i',w.body);if(b)b.style.width=k*20+'%'}const a=N(APPS);a.c=a.c.filter(x=>x.id!==w.p.id);put(APPS,{n:w.p.name+'.app',k:'app',id:w.p.id});w.i=5;w.draw();emit('pkg:'+w.p.id);redraw();return}
 if(w.i===5){closeW(w);if(await dlg({ic:IC.pkg,t:`你想要将“${w.p.name}”安装器移到废纸篓吗？`,b:['移到废纸篓','保留']})===0&&N(w.path)){put(TRASH,rm(w.path));redraw()}return}w.i+=d;w.draw()}

/* ---------- 系统设置 ---------- */
function settings(tab='通用'){const o=W.find(w=>w.app==='settings');if(o){o.tab=tab;o.draw();return focusW(o)}
 return win({app:'settings',w:580,h:400,tab,draw(){this.title(this.tab);const b=S.blocked&&N(S.blocked.path)&&!S.allowed[S.blocked.id]?S.blocked:null,pl=PK0.concat(S.pk).filter(p=>p.perm&&S.perms[p.id]!=null);
 const C={通用:`<div class="card"><div class="row"><div>芯片</div><b>${chipName()}</b></div><div class="row"><div>macOS</div><b>${VER[S.os]}</b></div><div class="row"><div>内存</div><b>16 GB</b></div></div><p>帮客户装软件前，先确认“芯片”和“macOS”这两行。右侧“这台 Mac”里可以更换。</p>`,
 隐私与安全性:`<h2>隐私</h2><div class="card"><div class="row"><div>屏幕录制<small>允许下面的 App 录制屏幕</small></div></div>${pl.map(p=>`<div class="row">${app(...p.ic).replace('<svg','<svg width="28"')}<div>${esc(p.name)}</div><button class="sw ${S.perms[p.id]?'on':''}" data-a="perm:${p.id}" aria-label="允许${esc(p.name)}录制屏幕" aria-pressed="${!!S.perms[p.id]}"></button></div>`).join('')||'<div class="row"><small>还没有 App 申请过这个权限</small></div>'}</div><h2>安全性</h2><div class="card"><div class="row"><div>允许以下来源的应用程序</div><b>App Store 与已知开发者</b></div>${b?`<div class="row"><div>已阻止“${esc(b.nm)}”以保护 Mac。</div><button class="btn" data-a="allow">仍要打开</button></div>`:''}</div>${b?'':'<p>有软件被拦截后，这里会出现“仍要打开”按钮。</p>'}`,
 键盘:`<div class="card"><div class="row"><div>输入法<small>按 ⌃空格 切换</small></div><b>${S.ime==='拼'?'简体拼音':'ABC'}</b></div></div><p>真机上可在“键盘快捷键”里修改聚焦搜索和截屏的组合键。</p>`};
 this.body.innerHTML=`<div class="fd"><div class="side">${Object.keys(C).map(k=>`<button class="${k===this.tab?'on':''}" data-a="stab:${k}">${k}</button>`).join('')}</div><div class="pad" style="overflow:auto">${C[this.tab]}</div></div>`}})}
async function allowBlocked(){const b=S.blocked;if(!b)return;if(await dlg({ic:icon(N(b.path)),t:`打开“${b.nm}”？`,m:'Apple 无法验证它是否包含恶意软件。请确认你信任它的来源。',b:['仍要打开','完成']})!==0)return;if(!await askPw('“隐私与安全性”正在尝试修改系统设置。'))return;S.allowed[b.id]=true;S.blocked=null;save();emit('allow:'+b.id);W.find(w=>w.app==='settings')?.draw();openApp(b.path)}

/* ---------- 终端 ---------- */
function term(){return win({app:'term',w:570,h:350,cwd:HOME,hist:[],hi:0,draw(){this.title('终端 — zsh');if($('.term',this.body))return;this.body.innerHTML='<div class="term" data-drop="@term"><div class="o"></div><label><span></span><input aria-label="终端命令" autocomplete="off" autocapitalize="off" spellcheck="false"></label></div>';out(this,'输入 help 查看可用命令。把文件拖进来会自动填入路径。');this.ps();
  const i=$('input',this.body);i.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();e.stopPropagation();const v=i.value;i.value='';if(this.ask){const f=this.ask;this.ask=null;i.classList.remove('secret');f(v)}else if(!this.busy)exec(this,v)}
   else if(!e.altKey&&!e.metaKey&&(e.key==='ArrowUp'||e.key==='ArrowDown')&&!this.ask){e.preventDefault();this.hi=Math.max(0,Math.min(this.hist.length,this.hi+(e.key==='ArrowUp'?-1:1)));i.value=this.hist[this.hi]||''}
   else if(e.key==='Tab'&&!e.altKey&&!e.metaKey){e.preventDefault();e.stopPropagation();complete(this,i)}}},ps(t){$('label span',this.body).textContent=t??`demo@Mac ${this.cwd===HOME?'~':base(this.cwd)||'/'} %`}})}
function out(w,t,c){const o=$('.o',w.body);if(!o)return;const d=document.createElement('div');d.textContent=t;if(c)d.className=c;o.append(d);const s=$('.term',w.body);s.scrollTop=s.scrollHeight}
const tok=s=>{const r=[];let c='',q='',on=false;for(let i=0;i<s.length;i++){const h=s[i];if(q){if(h===q)q='';else c+=h}else if(h==='"'||h==="'"){q=h;on=true}else if(h==='\\'){c+=s[++i]||'';on=true}else if(/\s/.test(h)){if(c||on)r.push(c);c='';on=false}else{c+=h}}if(c||on)r.push(c);return r};
const abs=(w,p)=>{p=p.replace(/^~/,HOME);if(p[0]!=='/')p=J(w.cwd,p);const r=[];for(const s of p.split('/'))s==='..'?r.pop():s&&s!=='.'&&r.push(s);return'/'+r.join('/')};
const shq=p=>p.replace(/([ ()'"&])/g,'\\$1');
function complete(w,i){const m=i.value.match(/^(.*?)((?:\\.|[^\s\\])*)$/),raw=tok(m[2])[0]||'';const first=!m[1].trim();if(first&&!raw.includes('/')){const c=Object.keys(CMDS).filter(x=>x.startsWith(raw));if(c.length===1)i.value=c[0]+' ';else if(c.length)out(w,c.join('  '));return}
 const cut=raw.lastIndexOf('/')+1,d=N(abs(w,raw.slice(0,cut)||'.')),c=(d?.c||[]).filter(x=>x.n.startsWith(raw.slice(cut)));if(c.length===1)i.value=m[1]+shq(raw.slice(0,cut)+c[0].n)+(c[0].k==='dir'?'/':' ');else if(c.length)out(w,c.map(x=>x.n).join('  '))}
const ask=(w,t,sec)=>new Promise(r=>{w.ps(t);if(sec)$('input',w.body).classList.add('secret');w.ask=r});
async function exec(w,line){out(w,$('label span',w.body).textContent+' '+line);if(!line.trim())return;w.hist.push(line);w.hi=w.hist.length;w.busy=true;w.stop=false;w.ps('');
 try{if(line.includes('Homebrew/install'))await brewInstall(w);else if(line.includes('brew shellenv')){if(!S.brew)throw'zsh: no such file or directory: /opt/homebrew/bin/brew';S.brewPath=true;save();emit('brewpath')}
  else for(const part of line.split('&&')){let a=tok(part);if(!a.length)continue;if(a[0]==='sudo'){a.shift();if(!w.su){for(let k=0;;k++){const v=await ask(w,'Password:',true);if(w.stop)throw'';if(v===PW)break;if(k===2)throw'sudo: 3 incorrect password attempts';out(w,'Sorry, try again.（练习密码 1234，输入时屏幕不显示是正常的）')}w.su=true;w.ps('')}}
   const f=CMDS[a[0]];if(f)await f(w,a.slice(1));else if(/^[.~/]/.test(a[0])){const p=abs(w,a[0]),n=N(p);if(!n)throw`zsh: no such file or directory: ${a[0]}`;if(n.k!=='cmd'||pkOf(n.id).noexec&&!n.x)throw`zsh: permission denied: ${a[0]}`;runScript(p)}else throw`zsh: command not found: ${a[0]}`;if(w.stop)break}}
 catch(e){if(typeof e==='string'){if(e)out(w,e)}else throw e}finally{w.busy=false;if($('.term',w.body)){w.ps();$('input',w.body).focus()}}}
const need=(w,p)=>{const a=abs(w,p||''),n=N(a);if(!p||!n)throw`${p||'路径'}: No such file or directory`;return[a,n]};
const walk=(n,f)=>{f(n);n.c?.forEach(x=>walk(x,f))};
const CMDS={
 help:w=>out(w,`常用命令\n  uname -m                 看芯片，arm64 是 Apple 芯片，x86_64 是 Intel\n  sw_vers                  看系统版本\n  ls  cd  pwd  cat  open   浏览和打开文件\n  xattr -cr 路径           去掉“从互联网下载”的标记，解决“已损坏”\n  chmod +x 路径            给脚本执行权限\n  codesign --force --deep -s - 路径   临时签名\n  spctl -a -vv 路径        检查系统是否放行\n  hdiutil attach 路径      打开 dmg\n  sudo installer -pkg 路径 -target /   安装 pkg\n  softwareupdate --install-rosetta     安装 Rosetta\n  xcode-select --install   安装命令行工具\n  brew                     Homebrew 软件管理\n  clear                    清屏`),
 clear:w=>{$('.o',w.body).textContent=''},pwd:w=>out(w,w.cwd),echo:(w,a)=>out(w,a.join(' ')),whoami:w=>out(w,'demo'),
 uname:(w,a)=>out(w,a.includes('-m')?S.chip==='arm'?'arm64':'x86_64':'Darwin'),arch:w=>out(w,S.chip==='arm'?'arm64':'i386'),sw_vers:w=>out(w,`ProductName:\t\tmacOS\nProductVersion:\t\t${VER[S.os]}`),
 cd:(w,a)=>{const p=abs(w,a[0]||'~'),n=N(p);if(!n)throw`cd: no such file or directory: ${a[0]}`;if(n.k!=='dir')throw`cd: not a directory: ${a[0]}`;w.cwd=p},
 ls:(w,a)=>{const f=a.filter(x=>x[0]==='-').join(''),p=a.find(x=>x[0]!=='-'),n=p?need(w,p)[1]:N(w.cwd);const c=(n.k==='dir'?n.c:[n]).filter(x=>f.includes('a')||x.n[0]!=='.');out(w,f.includes('l')?c.map(x=>`${x.k==='dir'||x.k==='app'?'drwxr-xr-x':x.k==='cmd'&&(x.x||!pkOf(x.id).noexec)?'-rwxr-xr-x':'-rw-r--r--'}${x.q&&f.includes('@')?'@':' '} demo  ${x.n}`).join('\n'):c.map(x=>x.n).join('    '))},
 cat:(w,a)=>{const[,n]=need(w,a[0]);if(n.k==='dir')throw`cat: ${a[0]}: Is a directory`;out(w,n.t||'（二进制文件）')},
 open:(w,a)=>{const i=a.indexOf('-a');if(i>=0){const p=J(APPS,a[i+1]?.replace(/\.app$/,'')+'.app');if(!N(p))throw`Unable to find application named '${a[i+1]}'`;return void openApp(p)}const p=need(w,a[0])[0];N(p).k==='dir'?finder(p):openPath(p)},
 xattr:(w,a)=>{const p=a.filter(x=>x[0]!=='-'&&x!=='com.apple.quarantine').pop(),f=a.filter(x=>x[0]==='-').join('');if(!p)throw'usage: xattr -cr 路径（可以直接把 App 拖进终端）';const[,n]=need(w,p);if(n.sys)throw`xattr: [Errno 1] Operation not permitted: '${p}'`;if(!f)return out(w,n.q?'com.apple.quarantine':'');if(/[cd]/.test(f)){walk(n,x=>delete x.q);save();if(n.id)emit('xattr:'+n.id)}else if(f.includes('l'))out(w,n.q?'com.apple.quarantine: 0083;来自浏览器下载':'')},
 chmod:(w,a)=>{const[,n]=need(w,a[a.length-1]);if(a.length<2)throw'usage: chmod +x 路径';if(/\+x|7\d\d/.test(a.join(' ')))walk(n,x=>x.x=true);save();if(n.id)emit('chmod:'+n.id)},
 codesign:(w,a)=>{const[p,n]=need(w,a[a.length-1]);if(n.sys)return;const k={...pkOf(n.id),...n.fix};if(a.includes('-s')||a.includes('--sign')){n.fix={...n.fix,sign:'unver'};save();out(w,`${p}: replacing existing signature`)}else out(w,{ok:'Authority=Developer ID Application（示例）',maybe:'Authority=Developer ID Application（示例）',unver:'Signature=adhoc',broken:`${p}: code has no resources but signature indicates they must be present`,unsigned:`${p}: code object is not signed at all`}[k.sign])},
 spctl:(w,a)=>{const[p,n]=need(w,a[a.length-1]);const k={...pkOf(n.id),...n.fix};out(w,n.sys||k.sign==='ok'?`${p}: accepted\nsource=${n.sys?'Apple System':'Notarized Developer ID'}`:`${p}: rejected`)},
 hdiutil:async(w,a)=>{if(a[0]==='attach'){const[p,n]=need(w,a[1]);if(n.k!=='dmg')throw'hdiutil: attach failed - image not recognized';await mount(p);out(w,'/dev/disk4s1    /Volumes/'+pkOf(n.id).name)}else if(a[0]==='detach'){eject(need(w,a[1])[0]);out(w,'"disk4" ejected.')}else throw'用法：hdiutil attach 文件.dmg，或 hdiutil detach /Volumes/名称'},
 installer:async(w,a)=>{if(!w.su)throw'installer: Must be run as root to install this package.（前面加 sudo）';const[,n]=need(w,a[a.indexOf('-pkg')+1]);if(n.k!=='pkg')throw'installer: Error - the package path specified was invalid';out(w,'installer: Installing…');await wait(900);const k=pkOf(n.id),A=N(APPS);A.c=A.c.filter(x=>x.id!==k.id);put(APPS,{n:k.name+'.app',k:'app',id:k.id});out(w,'installer: The install was successful.');emit('pkgopen:'+k.id);emit('pkg:'+k.id);redraw()},
 cp:(w,a)=>{const b=a.filter(x=>x[0]!=='-');return moveTo(need(w,b[0])[0],need(w,b[1])[0],true)},mv:(w,a)=>moveTo(need(w,a[0])[0],need(w,a[1])[0]),
 mkdir:(w,a)=>{const p=abs(w,a.pop()||'');if(N(p))throw'mkdir: File exists';if(!N(up(p)))throw'mkdir: No such file or directory';N(up(p)).c.push(dir(base(p)));redraw()},
 rm:async(w,a)=>{const p=a.filter(x=>x[0]!=='-')[0],[q,n]=need(w,p);if(q.split('/').length<4&&up(q)!==APPS||n.sys||n.l)throw`rm: ${p}: Operation not permitted`;if(n.c&&!a.some(x=>/^-.*r/i.test(x)))throw`rm: ${p}: is a directory`;rm(q);redraw()},
 softwareupdate:async(w,a)=>{if(!a.includes('--install-rosetta'))throw'练习机只支持 softwareupdate --install-rosetta';if(S.chip!=='arm')throw'Installing Rosetta 2 on this system is not supported.';if(!a.includes('--agree-to-license')){const r=await ask(w,'输入 A 同意许可协议，然后按回车：');if(!/^a$/i.test(r.trim()))throw'已取消。'}w.ps('');out(w,'正在安装 Rosetta 2…');await wait(900);S.rosetta=true;save();out(w,'Install of Rosetta 2 finished successfully');emit('rosetta')},
 'xcode-select':async w=>{if(S.clt)throw'xcode-select: note: Command line tools are already installed.';out(w,'xcode-select: note: install requested for command line developer tools');clt()},
 python3:w=>{if(!S.clt){clt();throw'xcode-select: note: No developer tools were found, requesting install.'}out(w,'Python 3.9.6')},
 brew:async(w,a)=>{if(!S.brew||!S.brewPath)throw'zsh: command not found: brew';if(a[0]==='install'){const nm=a.filter(x=>x[0]!=='-')[1],p=PK0.find(x=>x.cask===nm);if(!p)throw`Warning: No available formula or cask with the name "${nm||''}".（练习机里只有 demo-cup）`;out(w,`==> Downloading ${nm}`);await wait(700);if(w.stop)throw'';out(w,`==> Installing Cask ${nm}`);await wait(600);const A=N(APPS);A.c=A.c.filter(x=>x.id!==p.id);put(APPS,{n:p.name+'.app',k:'app',id:p.id,q:true});out(w,`==> Moving App '${p.name}.app' to '/Applications/${p.name}.app'\n${nm} was successfully installed!`);emit('cask');redraw()}else if(a[0]==='uninstall'){const p=PK0.find(x=>a.includes(x.cask));if(!p)throw'Error: 没有安装这个软件';N(APPS).c=N(APPS).c.filter(x=>x.id!==p.id);out(w,'==> Uninstalled');redraw()}else out(w,a[0]==='list'?(N(APPS).c.some(x=>x.id==='cup')?'==> Casks\ndemo-cup':''):'Homebrew 4.x\n用法：brew install --cask demo-cup')}};
async function brewInstall(w){if(S.brew)return out(w,'==> Homebrew 已经安装。');out(w,'==> Checking for `sudo` access (which may request your password)…');for(;;){const v=await ask(w,'Password:',true);if(w.stop)return;if(v===PW)break;out(w,'Sorry, try again.（练习密码 1234）')}w.ps('');for(const t of['==> This script will install Homebrew…','==> Downloading and installing Homebrew…','==> Installation successful!']){await wait(600);if(w.stop)return;out(w,t)}
 S.brew=true;S.brewPath=S.chip!=='arm';save();emit('brew');if(S.chip==='arm')out(w,'==> Next steps:\n- 运行下面这条命令，把 Homebrew 加入 PATH：\n    eval "$(/opt/homebrew/bin/brew shellenv)"');else emit('brewpath')}

/* ---------- 聚焦搜索、切换、截屏等 ---------- */
function spot(){const x=$('.ov .spot');if(x)return x.parentNode.remove();$('.menu')?.remove();const o=ov('<div class="spot"><input placeholder="聚焦搜索" aria-label="聚焦搜索"><div></div></div>'),i=$('input',o),L=$('.spot div',o);let R=[],k=0;
 const all=[['访达',app(...SYS.finder.slice(1)),()=>openSys('finder')]];const scan=(p)=>N(p).c.forEach(n=>{const q=J(p,n.n);if(n.hid)return;all.push([lab(n),icon(n),()=>openPath(q)]);if(n.k==='dir'&&!n.vol)scan(q)});scan(APPS);scan(DESK);scan(HOME+'/Documents');scan(DOWN);
 const EN={terminal:'终端',finder:'访达',safari:'浏览器',settings:'系统设置',textedit:'文本编辑'};
 const dr=()=>{const v=i.value.trim().toLowerCase(),e=v.length>1?Object.entries(EN).filter(([a])=>a.startsWith(v)).map(x=>x[1]):[];R=v?all.filter(a=>a[0].toLowerCase().includes(v)||e.includes(a[0])).slice(0,7):[];if(/^[\d.+\-*/() ]+$/.test(v)&&/\d[^\d.]+\d/.test(v))try{R=[['= '+Function('return ('+v+')')(),app('#c98a12','coin'),()=>{}]]}catch{}k=0;L.innerHTML=R.map((r,j)=>`<button class="${j===k?'on':''}" data-j="${j}">${r[1]}${esc(r[0])}</button>`).join('')};
 const go=j=>{o.remove();act?focusW(act):mac.focus();R[j]?.[2]()};i.oninput=dr;o._end=()=>{o.remove();mac.focus()};
 i.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();e.stopPropagation();if(R[k])go(k)}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();k=(k+(e.key==='ArrowDown'?1:-1)+R.length)%(R.length||1);$$('button',L).forEach((b,j)=>b.classList.toggle('on',j===k))}};
 o.onclick=e=>{const b=e.target.closest('[data-j]');if(b)go(+b.dataset.j);else if(e.target===o)o._end()};i.focus()}
let swT,swI=0,swO=null;function switcher(){const L=[...run.keys()].sort((a,b)=>(b===front)-(a===front)||((topOf(b)?.el.style.zIndex||0)-(topOf(a)?.el.style.zIndex||0)));if(!swO){swI=0;swO=ov('<div class="sw2"></div>');swO._l=L}swI=(swI+1)%swO._l.length;$('.sw2',swO).innerHTML=swO._l.map((a,i)=>`<div class="${i===swI?'on':''}">${appIcon(a)}${esc(appName(a))}</div>`).join('');clearTimeout(swT);swT=setTimeout(swEnd,1100)}
function swEnd(){if(!swO)return;held.clear();paintK();clearTimeout(swT);const a=swO._l[swI];swO.remove();swO=null;run.has(a)&&activate(a)}
const stamp=()=>{const d=new Date(),z=n=>String(n).padStart(2,'0');return`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())} ${z(d.getHours())}.${z(d.getMinutes())}.${z(d.getSeconds())}`};
function shoot(){const f=document.createElement('div');f.className='flash';mac.append(f);setTimeout(()=>f.remove(),400);put(DESK,{n:`截屏 ${stamp()}.png`,k:'img'});redraw();toast('截屏已保存到桌面。')}
function cross(){const o=ov('','cross');let x,y,b;o._end=()=>o.remove();toast('按住拖出一块区域，松手就截好。按 Esc 取消。');o.onpointerdown=e=>{o.setPointerCapture(e.pointerId);const r=o.getBoundingClientRect();x=e.clientX-r.left;y=e.clientY-r.top;b=document.createElement('i');o.append(b)};o.onpointermove=e=>{if(!b)return;const r=o.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;b.style.cssText=`left:${Math.min(x,X)}px;top:${Math.min(y,Y)}px;width:${Math.abs(X-x)}px;height:${Math.abs(Y-y)}px`};o.onpointerup=()=>{o.remove();shoot()}}
function shotBar(){const o=ov('<div class="shotbar"><button class="btn p" data-s="1">截取整个屏幕</button><button class="btn" data-s="2">截取所选部分</button><button class="btn" data-s="0">取消</button></div>');o._end=()=>o.remove();o.onclick=e=>{const s=e.target.dataset.s;if(s==null)return;o.remove();s==='1'?shoot():s==='2'&&cross()}}
function lock(){const o=ov(`<div><strong>${clock().split(' ').pop()}</strong><p>demo</p><input class="secret" placeholder="练习密码 1234" aria-label="练习密码" autocomplete="off"></div>`,'lock'),i=$('input',o);i.onkeydown=e=>{if(e.key!=='Enter')return;e.stopPropagation();if(i.value===PW){o.remove();act?focusW(act):mac.focus()}else{i.value='';i.classList.remove('shake');void i.offsetWidth;i.classList.add('shake')}};i.focus()}
function force(){const o=ov('<div class="dlg"></div>');o._end=()=>o.remove();const dr=()=>{$('.dlg',o).innerHTML=`<h3>强制退出应用程序</h3><p>App 卡住没反应时，在这里选中它并强制退出。</p>${[...run.keys()].map(a=>`<button class="btn" data-f="${esc(a)}">${a==='finder'?'重新开启访达':'强制退出“'+esc(appName(a))+'”'}</button>`).join('')}<button class="btn p" data-f="">关闭</button>`};dr();o.onclick=e=>{const f=e.target.dataset.f;if(f==null)return;if(!f)return o.remove();if(f==='finder')return toast('访达已重新开启。');quit(f);dr()}}
function emoji(){const t=txt(),o=ov('<div class="emo">'+[...'😀😂😊😍👍👏🙏💪🎉🔥✨✅❌⭐💡📌📎💻'].map(e=>`<button>${e}</button>`).join('')+'</div>');o._end=()=>o.remove();o.onclick=e=>{const b=e.target.closest('button');o.remove();if(b&&t){t.focus();ins(b.textContent)}else if(b)toast('先点到能输入文字的地方，再插入表情。')}}
function mission(){const on=mac.classList.toggle('mc'),L=W.filter(w=>!w.el.hidden);if(on&&!L.length){mac.classList.remove('mc');return toast('还没有打开的窗口。')}const c=Math.ceil(Math.sqrt(L.length)),r=Math.ceil(L.length/c),cw=mac.clientWidth/c,ch=(mac.clientHeight-110)/r;L.forEach((w,i)=>{if(!on)return w.el.style.transform='';const e=w.el,s=Math.min((cw-24)/e.offsetWidth,(ch-20)/e.offsetHeight,1);e.style.transformOrigin='0 0';e.style.transform=`translate(${i%c*cw+(cw-e.offsetWidth*s)/2-e.offsetLeft}px,${34+Math.floor(i/c)*ch-e.offsetTop}px) scale(${s})`})}

/* ---------- 文字编辑 ---------- */
const txt=()=>{const a=document.activeElement;return a&&mac.contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName)?a:null};
let clip={};const ins=s=>document.execCommand('insertText',false,s);
function copy(cut){const t=txt();if(t){const s=t.value.slice(t.selectionStart,t.selectionEnd);if(!s)return toast('先选中文字，再复制。');clip={text:s};navigator.clipboard?.writeText(s).catch(()=>{});if(cut)document.execCommand('delete');return}if(cut)return toast('访达里不能剪切文件。先 ⌘C 拷贝，再用 ⌥⌘V 移动。');const p=needSel();if(p){clip={files:view().sel.slice()};toast('已拷贝'+(clip.files.length>1?clip.files.length+' 个项目':`“${lab(N(p))}”`)+'。')}}
async function paste(move){const t=txt();if(t)return clip.text?ins(clip.text):toast('剪贴板里没有文字。');const v=view();if(!v)return;if(!clip.files)return toast('先用 ⌘C 拷贝一个文件。');for(const f of clip.files)if(N(f))await moveTo(f,v.path,!move);if(move)clip={}}
function caret(how,del){const t=txt();if(!t)return toast('先点到文字里，再按这个组合键。');const v=t.value,e=t.selectionEnd;let k;if(how==='ls')k=v.lastIndexOf('\n',e-1)+1;if(how==='le'){k=v.indexOf('\n',e);if(k<0)k=v.length}
 if(how==='wl'||how==='wr'){k=how==='wl'?0:v.length;const S=[...new Intl.Segmenter('zh',{granularity:'word'}).segment(v)].filter(s=>s.isWordLike);if(how==='wl'){for(const s of S)if(s.index<e)k=s.index}else for(const s of S)if(s.index+s.segment.length>e){k=s.index+s.segment.length;break}}
 if(del){t.setSelectionRange(k,e);document.execCommand('delete')}else t.setSelectionRange(k,k)}

/* ---------- 快捷键总表：组合键、名称、Windows 对应、分类、动作 ---------- */
const inFinder=()=>!txt()&&view();
const K=[
['⌘Space','聚焦搜索，找软件和文件','Win 键','系统',spot],['⌘Tab','切换正在运行的 App','Alt + Tab','系统',switcher],['⌘Q','退出整个 App','Alt + F4','系统',()=>quit(front)],['⌘W','只关闭当前窗口','Ctrl + W','系统',()=>act?.app==='browser'&&act.tabs.length>1?(act.shut.push(act.tabs.splice(act.cur,1)[0]),act.cur=Math.max(0,act.cur-1),act.draw()):closeW(act)],['⌘H','隐藏当前 App','无','系统',()=>{W.filter(w=>w.app===front).forEach(w=>w.el.hidden=true);run.get(front)&&(run.get(front).hide=true);const t=topOf();t?focusW(t):(act=null,front='finder',chrome())}],['⌘M','最小化窗口','Win + ↓','系统',()=>{if(!act)return;act.el.hidden=true;const t=topOf();t?focusW(t):(act=null,chrome());toast('窗口已收进程序坞，点图标可以恢复。')}],['⌘`','切换同一 App 的窗口','无','系统',()=>{const L=W.filter(w=>w.app===front&&!w.el.hidden).sort((a,b)=>a.el.style.zIndex-b.el.style.zIndex);L.length>1?focusW(L[0]):toast('这个 App 只有一个窗口。')}],['⌘,','打开当前 App 的设置','无','系统',()=>openSys('settings')],['⌥⌘Esc','强制退出卡死的 App','Ctrl + Alt + Del','系统',force],['⌃⌘Q','锁定屏幕','Win + L','系统',lock],['⌃Space','切换中英文输入法','Win + 空格','系统',()=>{S.ime=S.ime==='拼'?'A':'拼';save();chrome()}],['⌃⌘Space','打开表情与符号','Win + .','系统',emoji],['⌃↑','调度中心，看所有窗口','Win + Tab','系统',mission],['⌃⌘F','窗口全屏','F11','系统',()=>act?act.el.classList.toggle('full'):toast('先打开一个窗口。')],
['⇧⌘3','截取整个屏幕','PrtSc','截屏',shoot],['⇧⌘4','截取选中的一块','Win + Shift + S','截屏',cross],['⇧⌘5','打开截屏和录屏工具栏','Win + Shift + S','截屏',shotBar],
['⌘C','拷贝','Ctrl + C','编辑',()=>copy()],['⌘V','粘贴','Ctrl + V','编辑',()=>paste()],['⌘X','剪切文字','Ctrl + X','编辑',()=>copy(true)],['⌘Z','撤销','Ctrl + Z','编辑',()=>txt()?document.execCommand('undo'):toast('练习机里只有文字可以撤销。')],['⇧⌘Z','重做','Ctrl + Y','编辑',()=>txt()&&document.execCommand('redo')],['⌘A','全选','Ctrl + A','编辑',()=>{const t=txt();if(t)return t.select();const v=view();if(v){v.sel=kids(v.path).map(n=>J(v.path,n.n));v.desk?drawDesk():v.draw()}}],['⌘S','保存','Ctrl + S','编辑',saveDoc],['⌘F','查找','Ctrl + F','编辑',()=>{if(act?.app!=='edit')return spot();$('label',act.body).hidden=false;$('input',act.body).focus()}],['⌘←','跳到行首','Home','编辑',()=>caret('ls')],['⌘→','跳到行尾','End','编辑',()=>caret('le')],['⌥←','向左跳一个词','Ctrl + ←','编辑',()=>caret('wl')],['⌥→','向右跳一个词','Ctrl + →','编辑',()=>caret('wr')],['⌥⌫','删除前一个词','Ctrl + Backspace','编辑',()=>caret('wl',1)],
['Space','快速查看文件','无','访达',()=>{const p=needSel();p&&quick(p)}],['↩','给文件改名','F2','访达',()=>{const p=needSel();p&&rename(p)}],['⌘↓','打开选中的项目','Enter','访达',()=>{const p=needSel();p&&openPath(p)}],['⌘↑','回到上一层文件夹','Alt + ↑','访达',()=>{const v=view();if(v&&!v.desk&&v.path!=='/'){v.path=up(v.path);v.sel=[];v.draw()}else finder(HOME)}],['⌘⌫','移到废纸篓','Delete','访达',()=>{if(needSel())view().sel.slice().forEach(toTrash)}],['⇧⌘⌫','清倒废纸篓','无','访达',emptyTrash],['⇧⌘N','新建文件夹','Ctrl + Shift + N','访达',newFolder],['⌥⌘V','把拷贝的文件移动到这里','Ctrl + X 再 Ctrl + V','访达',()=>paste(true)],['⌘I','显示简介','Alt + Enter','访达',()=>{const p=needSel();p&&info(p)}],['⌘E','推出磁盘映像','无','访达',()=>{const v=view();eject(sel1()||v?.path||'')}],['⇧⌘A','打开“应用程序”文件夹','无','访达',()=>openPath(APPS)],['⇧⌘.','显示或隐藏隐藏文件','无','访达',()=>{S.hidden=!S.hidden;redraw();toast(S.hidden?'已显示隐藏文件。':'已隐藏。')}],['⇧⌘G','前往文件夹，输入路径','在地址栏输入','访达',async()=>{const r=await dlg({ic:IC.dir,t:'前往文件夹',input:'~/Downloads',b:['前往','取消']});if(r.i===0){const p=abs({cwd:HOME},r.v);N(p)?openPath(p):toast('找不到这个文件夹。')}}],['⌘N','新建窗口','Ctrl + N','访达',()=>OPEN[SYS[front]?front:'finder']()],
['⌘T','新建标签页','Ctrl + T','浏览器与终端',()=>{if(front!=='browser')return openSys('browser');act?(act.tabs.push('新标签页'),act.cur=act.tabs.length-1,act.draw()):browser()}],['⇧⌘T','找回刚关掉的标签页','Ctrl + Shift + T','浏览器与终端',()=>{if(act?.app==='browser'&&act.shut.length){act.tabs.push(act.shut.pop());act.cur=act.tabs.length-1;act.draw()}else toast('没有刚关掉的标签页。')}],['⌘L','跳到地址栏','Ctrl + L','浏览器与终端',()=>{if(front!=='browser'||!act)openSys('browser');const u=$('.url',topOf('browser').body);u.focus();u.select()}],['⌘R','重新载入网页','F5','浏览器与终端',()=>{if(act?.app==='browser'){act.draw();toast('网页已重新载入。')}}],['⌘K','清空终端屏幕','cls','浏览器与终端',()=>act?.app==='term'?CMDS.clear(act):toast('先打开终端。')],['⌃C','停止正在运行的命令','Ctrl + C','浏览器与终端',()=>{if(act?.app!=='term')return toast('先打开终端。');out(act,'^C');act.stop=true;$('input',act.body).value='';if(act.ask){const f=act.ask;act.ask=null;$('input',act.body).classList.remove('secret');f('')}}]];
const KM=new Map(K.map(k=>[k[0],k])),CATS=['系统','访达','编辑','截屏','浏览器与终端'];
const parts=c=>{const m=c.match(/^([⌃⌥⇧⌘]*)(.+)$/);return[...m[1],m[2]==='Space'?'空格':m[2]]};
const caps=c=>`<span class="keys">${parts(c).map(k=>`<kbd>${esc(k)}</kbd>`).join('')}</span>`;
const GRAB={alt:['⌘Space','⌘Tab','⌥⌘Esc','⌃⌘Space','⌃Space','⌥⌘V','⌥←','⌥→','⌥⌫','⌃⌘Q'],ctrl:['⌘T','⌘W','⌘N','⇧⌘N','⇧⌘T','⌘Tab','⌥⌘Esc','⌃⌘Q','⌃⌘Space','⌃Space','⌃⌘F','⌃↑','⌃C','⌥⌘V'],mac:['⌘Space','⌘Tab','⌘Q','⌘H','⌘M','⌘`','⌘W','⌘T','⌘N','⇧⌘T','⇧⌘N','⌥⌘Esc','⌃⌘Q','⇧⌘3','⇧⌘4','⇧⌘5','⌃↑','⌃Space','⌃⌘Space','⌃⌘F','⌘,']};

const CODE={Space:'Space',Tab:'Tab',Escape:'Esc',Backspace:'⌫',Delete:'⌫',Enter:'↩',NumpadEnter:'↩',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Backquote:'`',Comma:',',Period:'.',Slash:'/',Minus:'-',Equal:'=',Semicolon:';',Quote:"'",BracketLeft:'[',BracketRight:']',Backslash:'\\'};
const kname=c=>CODE[c]||(/^Key/.test(c)?c[3]:/^Digit/.test(c)?c[5]:'');
const mods=e=>S.cmd==='mac'?{c:e.metaKey,o:e.altKey,t:e.ctrlKey}:S.cmd==='alt'?{c:e.altKey,o:e.metaKey,t:e.ctrlKey}:{c:e.ctrlKey,o:e.altKey,t:e.metaKey};
const combo=(m,sh,k)=>(m.t?'⌃':'')+(m.o?'⌥':'')+(sh?'⇧':'')+(m.c?'⌘':'')+k;
/* 返回 true 表示已处理 */
function press(c,native){const quiz=judge(c);const o=$$('.ov',mac).pop();
 if(o&&!swO){if(c==='Esc'||o.classList.contains('quick')&&c==='Space'){o._n?o._end(o._n===1?0:$$('[data-i]',o).findIndex(b=>/取消|完成|好|以后|停止|保留|不同意/.test(b.textContent))):o._end?.();return true}if(c==='↩'&&o._n){const f=document.activeElement?.dataset?.i;o._end(f?+f:0);return true}if(c==='⌘Space'&&$('.spot',o)){spot();return true}if(!/⌘[CVXA]$/.test(c))return quiz}
 if(c==='Esc'){if($('.menu')){$('.menu').remove();return true}if(mac.classList.contains('mc')){mission();return true}if(act?.el.classList.contains('full')){act.el.classList.remove('full');return true}return quiz}
 const k=KM.get(c);if(!k)return quiz;const T=txt();if(['Space','↩'].includes(c)&&(T||!sel1()))return quiz;if(T&&['⌘⌫','⌘↑','⌘↓'].includes(c))return quiz;
 if(native&&T&&['⌘C','⌘V','⌘X','⌘A','⌘Z','⇧⌘Z'].includes(c)){if(c==='⌘C'||c==='⌘X')clip={text:T.value.slice(T.selectionStart,T.selectionEnd)};return false}
 $('.menu')?.remove();k[4]();return true}

/* ---------- 屏幕键盘 ---------- */
const ROWS=[['Esc','`',...'1234567890-=','⌫'],['Tab',...'QWERTYUIOP[]\\'],['中/英',...'ASDFGHJKL;\'','↩'],['⇧',...'ZXCVBNM,./','⇧'],['⌃','⌥','⌘','Space','⌘','⌥','←','↑','↓','→']];
const WD={'⌫':1.6,Tab:1.5,'中/英':1.7,'↩':1.8,'⇧':2.2,Space:5.5,'⌘':1.35,'⌥':1.2,'⌃':1.2,Esc:1.2};
const held=new Set(),NM={'⌘':'⌘ 命令','⌥':'⌥ 选项','⌃':'⌃ 控制','⇧':'⇧ 上档','↩':'↩ 回车','Space':'空格'};
$('#kb').innerHTML=ROWS.map(r=>`<div>${r.map(k=>`<button data-k="${esc(k)}" style="flex-grow:${WD[k]||1}">${NM[k]||esc(k)}</button>`).join('')}</div>`).join('');
const paintK=(hint)=>$$('#kb button').forEach(b=>{b.classList.toggle('held',held.has(b.dataset.k));if(hint!==undefined)b.classList.toggle('hint',!!hint&&(hint.includes(b.dataset.k)))});
$('#kb').addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});$('#kb').addEventListener('mousedown',e=>e.preventDefault());
$('#kb').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;if('⌘⌥⌃⇧'.includes(k)){held.has(k)?held.delete(k):held.add(k);return paintK()}
 if(k==='中/英'){S.ime=S.ime==='拼'?'A':'拼';save();return chrome()}
 const sh=held.has('⇧'),c=combo({c:held.has('⌘'),o:held.has('⌥'),t:held.has('⌃')},sh,k),plain=!/[⌘⌥⌃]/.test(c);if(k!=='Tab')held.clear();paintK();
 if(press(c)||!plain)return;const t=txt();if(!t)return;const n={'⌫':'Backspace','↩':'Enter','Tab':'Tab','Esc':'Escape','↑':'ArrowUp','↓':'ArrowDown'}[k];if(n&&!t.dispatchEvent(new KeyboardEvent('keydown',{key:n,bubbles:true,cancelable:true})))return;
 if(k==='⌫')document.execCommand('delete');else if(k==='↩')t.tagName==='TEXTAREA'&&ins('\n');else if(k==='←'||k==='→'){const p=Math.max(0,t.selectionEnd+(k==='←'?-1:1));t.setSelectionRange(p,p)}else if(k==='Space')ins(' ');else if(k.length===1&&!'↑↓'.includes(k))ins(sh?({1:'!',2:'@',3:'#',4:'$',5:'%',6:'^',7:'&',8:'*',9:'(',0:')','-':'_','=':'+','/':'?',';':':',"'":'"',',':'<','.':'>','`':'~','[':'{',']':'}','\\':'|'}[k]||k):k.toLowerCase())});
addEventListener('keydown',e=>{if(!e.isTrusted||e.isComposing)return;const a=document.activeElement;if(a&&!mac.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;if(['Alt','Meta','Control','Shift'].includes(e.key)){if(e.key==='Alt')e.preventDefault();return}
 const m=mods(e),k=kname(e.code);if(!k)return;const c=combo(m,e.shiftKey,k);const b=$$('#kb button').find(x=>x.dataset.k===k);if(b){b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),120)}
 if(!/[⌘⌥⌃]/.test(c)&&a?.tagName==='BUTTON'&&(c==='Space'||c==='↩')&&!$('.ov .dlg [data-i]'))return;if(e.repeat&&c!=='⌘Tab'&&/⌘/.test(c))return e.preventDefault();
 const native=S.cmd!=='alt';if(press(c,native)||(m.c&&KM.has(c)&&!(native&&txt()&&/^⇧?⌘[CVXAZ]$/.test(c)))){e.preventDefault();e.stopPropagation()}},true);
addEventListener('keyup',e=>{if(e.key==='Alt')e.preventDefault();if(swO&&({mac:'Meta',alt:'Alt',ctrl:'Control'})[S.cmd]===e.key)swEnd()},true);

/* ---------- 菜单栏与程序坞 ---------- */
const clock=()=>{const d=new Date();return`${d.getMonth()+1}月${d.getDate()}日 周${'日一二三四五六'[d.getDay()]} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
const MENU=()=>({logo:[['关于本机',()=>settings('通用')],['系统设置…',()=>openSys('settings')],0,'⌥⌘Esc','⌃⌘Q'],app:['⌘,',0,'⌘H','⌘Q'],文件:front==='finder'?['⌘N','⇧⌘N','⌘↓','⌘I','⌘⌫',0,'⌘E','⇧⌘⌫']:front==='browser'?['⌘N','⌘T','⇧⌘T','⌘W']:front==='edit'?['⌘N','⌘S','⌘W']:['⌘N','⌘W'],编辑:['⌘Z','⇧⌘Z',0,'⌘X','⌘C','⌘V','⌘A',0,'⌘F','⌃⌘Space'],前往:['⌘↑','⇧⌘A','⇧⌘G',['下载',()=>openPath(DOWN)],'⇧⌘.'],窗口:['⌘M','⌘`','⌃⌘F','⌃↑']});
function chrome(){$('#bar').innerHTML=`<button data-m="logo" aria-label="系统菜单">${LOGO}</button><button data-m="app"><b>${esc(appName(front)==='inst'?'安装器':appName(front))}</b></button>${['文件','编辑','前往','窗口'].map(m=>`<button data-m="${m}" class="${m==='前往'||m==='窗口'?'mm':''}">${m}</button>`).join('')}<span class="sp"></span><button data-a="k:⌃Space" aria-label="输入法">${S.ime}</button><button data-a="k:⌘Space" aria-label="聚焦搜索"><svg width="15" height="15" viewBox="0 0 16 16"><circle cx="6.5" cy="6.5" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m10 10 5 5" stroke="currentColor" stroke-width="2"/></svg></button><span id="clk">${clock()}</span>`;
 const b=(a,i,l,r)=>`<button data-a="${a}" class="${r?'run':''}" title="${esc(l)}" aria-label="${esc(l)}" ${a.startsWith('dir')?`data-drop="${a.slice(4)}"`:''}>${i}</button>`;
 $('#dock').innerHTML=b('sys:finder',appIcon('finder'),'访达',1)+b('dir:'+APPS,app('#3b7dd8','grid'),'应用程序')+['browser','term','edit','settings'].map(a=>b('sys:'+a,appIcon(a),SYS[a][0],run.has(a))).join('')+[...run.keys()].filter(a=>!SYS[a]).map(a=>b('act:'+esc(a),appIcon(a),a==='inst'?'安装器':appName(a),1)).join('')+'<hr>'+b('dir:'+DOWN,IC.dir,'下载')+b('dir:'+TRASH,IC.trash,'废纸篓')}
setInterval(()=>{const c=$('#clk');if(c)c.textContent=clock()},15000);
let MF=[];function menu(items,x,y){$('.menu')?.remove();const m=document.createElement('div');m.className='menu';MF=items;m.innerHTML=items.map((t,i)=>{if(!t)return'<hr>';const k=typeof t==='string'?KM.get(t):null;return`<button data-mi="${i}"><span>${esc(k?k[1].split('，')[0]:t[0])}</span><span>${k?esc(parts(t).join('')):''}</span></button>`}).join('');mac.append(m);const r=mac.getBoundingClientRect();m.style.left=Math.max(4,Math.min(x-r.left,r.width-m.offsetWidth-6))+'px';m.style.top=Math.max(4,Math.min(y-r.top,r.height-m.offsetHeight-6))+'px'}
function ctxMenu(p,x,y){const n=N(p),L=[['打开',()=>openPath(p,true)]];if(n.vol)L.push(['推出',()=>eject(p)]);else L.push('Space','⌘I','↩','⌘C',0,['移到废纸篓',()=>toTrash(p)]);menu(L,x,y)}

/* ---------- 点击、双击、拖拽 ---------- */
const A={close:(_,el)=>closeW(el.closest('.win')._w),min:()=>KM.get('⌘M')[4](),zoom:()=>KM.get('⌃⌘F')[4](),cd:p=>{act.path=p;act.sel=[];act.draw()},eject,empty:emptyTrash,tab:i=>{act.cur=+i;act.draw()},dl:download,inst:d=>instGo(act,+d),stab:t=>{act.tab=t;act.draw()},allow:allowBlocked,sys:a=>a==='finder'&&!W.some(w=>w.app==='finder')?finder(HOME):openSys(a),act:a=>activate(a)||(a.includes('#')&&launch(a.split('#')[0])),dir:p=>{const w=W.find(w=>w.app==='finder'&&w.path===p);w?focusW(w):finder(p)},k:c=>press(c),
 perm:id=>{S.perms[id]=!S.perms[id];save();act.draw();if(S.perms[id]){emit('perm:'+id);toast('已允许。App 需要退出后重新打开才会生效。');for(const r of run.values())if(r.path)r.stale=true}},
 useperm:async id=>{const r=run.get(act.app);if(S.perms[id]&&!r.stale){shoot();emit('use:'+id);return}if(S.perms[id])return dlg({ic:r.icon,t:`“${r.name}”需要退出并重新打开，才能录制屏幕。`,b:['好']});S.perms[id]=false;save();emit('ask:'+id);if(await dlg({ic:r.icon,t:`“${r.name}”想要录制此电脑的屏幕和音频。`,m:'在“系统设置”的“隐私与安全性”中，授予此 App 访问权限。',b:['打开系统设置','拒绝']})===0)settings('隐私与安全性')},
 kb:()=>setKb($('#kb').hidden),full:()=>{const d=document;if(d.fullscreenElement)return d.exitFullscreen();d.documentElement.requestFullscreen?.().then(()=>navigator.keyboard?.lock?.()).catch(()=>toast('这里不允许全屏，可以把页面单独打开再试。'))}};
const setKb=v=>{$('#kb').hidden=!v;$('#kbt').textContent=v?'收起键盘':'键盘'};
let lastC={},drag=null,skip=false;
mac.addEventListener('pointerdown',e=>{const we=e.target.closest('.win');if(mac.classList.contains('mc')){e.preventDefault();const w=we?._w;mission();if(w)focusW(w);skip=true;return}skip=false;
 if(!e.target.closest('.menu,.bar'))$('.menu')?.remove();if(we&&act!==we._w&&!e.target.closest('.tl'))focusW(we._w);
 if(we&&e.target.closest('header')&&!e.target.closest('button')&&!we.classList.contains('full')){const r=we.getBoundingClientRect();drag={w:we,dx:e.clientX-r.left,dy:e.clientY-r.top};mac.setPointerCapture(e.pointerId);return}
 const it=e.target.closest('.it');if(it&&e.button===0&&!e.target.closest('input')){const v=it.closest('#desk')?D:it.closest('.win')._w;if(v.desk&&act){focusW(null);front='finder';chrome()}if(!v.sel.includes(it.dataset.p)||v.sel.length<2)select(it.dataset.p,it);if(it.dataset.p!==APPS)drag={it,p:it.dataset.p,x:e.clientX,y:e.clientY}}
 else if(e.target.id==='desk'){focusW(null);front='finder';D.sel=[];drawDesk();chrome()}else if(e.target.classList.contains('grid')&&act?.sel?.length){act.sel=[];$$('.it.sel',act.body).forEach(x=>x.classList.remove('sel'))}});
const dropAt=e=>{const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop]');return z&&z.dataset.drop!==drag?.p?z:null};
addEventListener('pointermove',e=>{if(!drag)return;const r=mac.getBoundingClientRect();if(drag.w){drag.w.style.left=Math.max(60-drag.w.offsetWidth,Math.min(e.clientX-r.left-drag.dx,r.width-60))+'px';drag.w.style.top=Math.max(28,Math.min(e.clientY-r.top-drag.dy,r.height-60))+'px';return}
 if(!drag.g){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;drag.g=document.createElement('div');drag.g.className='ghost';drag.g.innerHTML=icon(N(drag.p));document.body.append(drag.g)}
 drag.g.style.left=e.clientX+'px';drag.g.style.top=e.clientY+'px';$$('.drop').forEach(x=>x.classList.remove('drop'));dropAt(e)?.classList.add('drop')});
const endDrag=e=>{if(!drag)return;const d=drag;if(d.g){const z=e.type==='pointerup'&&dropAt(e);d.g.remove();$$('.drop').forEach(x=>x.classList.remove('drop'));drag=null;skip=true;setTimeout(()=>skip=false,60);if(z){if(z.dataset.drop==='@term'){const w=z.closest('.win')._w;focusW(w);const i=$('input',w.body);i.value+=(i.value&&!i.value.endsWith(' ')?' ':'')+shq(d.p)}else moveTo(d.p,z.dataset.drop)}}drag=null};
addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
mac.addEventListener('click',e=>{if(skip){skip=false;return}const mb=e.target.closest('[data-m]');if(mb){const r=mb.getBoundingClientRect(),o=$('.menu');if(o?._m===mb.dataset.m)return o.remove();menu(MENU()[mb.dataset.m],r.left,r.bottom+3);$('.menu')._m=mb.dataset.m;return}
 const mi=e.target.closest('[data-mi]');if(mi){const t=MF[mi.dataset.mi];$('.menu').remove();typeof t==='string'?KM.get(t)[4]():t[1]();return}
 if(e.target.closest('.term')&&!String(getSelection()))$('.term input',act?.body||mac)?.focus();
 const it=e.target.closest('.it');if(it&&!e.target.closest('input')){const p=it.dataset.p,n=Date.now();if(lastC.p===p&&n-lastC.t<480){lastC={};openPath(p)}else lastC={p,t:n}}});
mac.addEventListener('mousedown',e=>{if(e.target.closest('.menu,.bar'))e.preventDefault()});
mac.addEventListener('contextmenu',e=>{const it=e.target.closest('.it');if(e.target.closest('input,textarea'))return;e.preventDefault();drag?.g?.remove();drag=null;if(it){select(it.dataset.p,it);ctxMenu(it.dataset.p,e.clientX,e.clientY)}else if(e.target.closest('#desk,.grid'))menu(['⇧⌘N','⌘V','⌥⌘V'],e.clientX,e.clientY)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||skip&&mac.contains(b))return;const s=b.dataset.a,i=s.indexOf(':');(A[i<0?s:s.slice(0,i)]||C[i<0?s:s.slice(0,i)])?.(i<0?'':s.slice(i+1),b)});
