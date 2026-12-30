'use strict';
// All geometry is in design pixels, measured from the canvas top-left to each layer's centre.
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const paths={
 folder:'M2 7V5h7l3 3h10v12H2z',out:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 undo:'M8 5 3 10l5 5M4 10h10q7 0 7 6v3',redo:'M16 5l5 5-5 5m4-5H10q-7 0-7 6v3',
 eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 hide:'M3 3l18 18M3 12q2-4 4-4m4-3Q18 4 22 12l-3 4M5 15q5 6 11 3',
 plus:'M12 4v16M4 12h16',minus:'M4 12h16',close:'M5 5l14 14M19 5 5 19',
 photo:'M3 4h18v16H3zM4 17l6-6 5 5 3-3 3 4M16 8h.1',
 cloud:'M7 18a5 5 0 0 1-1-10 6 6 0 0 1 12 1 4.5 4.5 0 0 1 0 9ZM9 13l3-3 3 3m-3-3v7',
 link:'M9 15l6-6M8 11l-3 3a4 4 0 1 0 5 6l4-4M10 8l4-4a4 4 0 1 1 6 5l-4 4',
 text:'M4 7V4h16v3M12 4v16M8 20h8',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 adjust:'M4 7h4m4 0h8M4 17h10m4 0h2M8 4h4v6H8zM14 14h4v6h-4z',
 canvas:'M4 2v20M2 5h20M20 2v20M2 19h20',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3l-1 2m0 3h.1',
 lock:'M5 10h14v10H5zM8 10V7a4 4 0 0 1 8 0v3',unlock:'M5 10h14v10H5zM8 10V7a4 4 0 0 1 8-1',
 up:'M6 14l6-6 6 6',down:'M6 10l6 6 6-6',copy:'M9 9h11v12H9zM15 5V3H3v12h2',
 trash:'M3 6h18M9 6V3h6v3m-10 0 2 15h10l2-15M10 10v7m4-7v7'
};
const icon=k=>'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>';
all('[data-icon]').forEach(b=>{b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon));if(b.title)b.setAttribute('aria-label',b.title)});
const svg=(art,w=100,h=100)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
function portrait(second){
 const hair=second?'#845446':'#39434a';
 return svg('<rect width="100" height="100" fill="'+(second?'#ffe1d9':'#d1e8ef')+'"/><path fill="'+hair+'" d="M15 90Q8 48 22 28Q55 -1 79 28Q93 41 90 94Z"/><path fill="'+(second?'#efa28b':'#729bb4')+'" d="M11 104Q17 74 50 74T90 104"/><rect x="42" y="66" width="16" height="19" rx="7" fill="#f6c5a6"/><ellipse cx="50" cy="52" rx="30" ry="27" fill="#ffdec3"/><path fill="'+hair+'" d="'+(second?'M13 60Q9 4 53 13Q85 10 85 59Q68 51 57 31Q53 41 29 49L39 37Q26 48 13 60':'M17 65L9 42L16 43L12 30L20 31Q15 22 31 21L26 12L42 16Q60 2 76 20L85 17L82 28L91 39L82 37L81 59L70 40L71 50L53 36L44 47L43 38L29 53L28 45Z')+'"/><path d="M35 55v3m30-3v3m-19 8q4 4 8 0" stroke="#533d33" fill="none" stroke-width="3.2"/><path d="M27 63h8m30 0h8" stroke="#f5a49a" stroke-width="4"/>'+(second?'<path d="M72 27q18-13 13 3 10 18-13 2-21 12-11-3-7-15 11-2" fill="#fff5cb" stroke="#ca8a64"/>':''));
}
const art={
 left:portrait(false),right:portrait(true),
 back:svg('<path d="M66 17 31 50l35 33" fill="none" stroke="#675b50" stroke-width="10"/>'),
 search:svg('<circle cx="42" cy="42" r="29" fill="#d4ebf7" stroke="#675b50" stroke-width="8"/><path d="M64 64l24 24" stroke="#675b50" stroke-width="10"/><path d="M25 40q2-10 11-13" fill="none" stroke="white" stroke-width="6"/>'),
 more:svg('<path d="M15 50h1m34 0h1m34 0h1" stroke="#675b50" stroke-width="18"/>'),
 bird:svg('<g stroke="#786457" stroke-width="3.1"><path d="M30 48Q1 20 9 48Q-2 61 31 64" fill="#a3cfe5"/><path d="M17 54Q28 6 61 10Q89 11 87 48Q85 70 53 71Q18 71 17 54" fill="#b9def2"/><path d="M34 65Q49 37 85 39Q87 79 34 65" stroke="none" fill="#fff9e9"/><path d="M41 38Q3 57 34 58Q51 52 41 38" fill="#98c9e6"/><path d="M83 32l14 6-13 6Z" fill="#ffc450"/><path d="M46 71v4m12-4v4" stroke-width="4"/><circle cx="71" cy="29" r="3.5" fill="#493933" stroke="none"/><ellipse cx="64" cy="39" rx="7" ry="4" stroke="none" fill="#efa59b"/></g>',100,80),
 heart:svg('<path d="M50 90C28 76 -5 43 13 22Q33 3 50 31Q72 1 89 24Q106 46 50 90Z" stroke="#c67d6f" stroke-width="6" fill="#ffafa4"/>'),
 spark:svg('<path d="M48 5Q53 46 91 50Q54 54 50 96Q43 57 7 50Q43 45 48 5" fill="#ffd571" stroke="#dcb354" stroke-width="4"/>'),
 flower:svg('<path d="M48 27C58-17 98 8 76 38C115 39 97 83 67 68C80 106 34 108 38 76C9 101-8 56 25 53C-10 34 25 3 48 27Z" fill="#ffdad0" stroke="#d48b83" stroke-width="4"/><circle cx="51" cy="51" r="12" fill="#ffca61"/>'),
 leaf:svg('<path d="M10 78Q31 62 86 22" stroke="#82ab84" fill="none" stroke-width="5"/><path d="M26 65Q0 14 35 11Q53 33 26 65M49 49Q68 8 92 14Q88 38 49 49M31 63Q73 40 86 69Q69 90 31 63" fill="#a9d3a4"/>'),
 line:svg('<path d="M0 5Q41 2 100 5" fill="none" stroke="#a4bbac" stroke-width="2"/>',100,10),
 image:svg('<rect width="100" height="100" rx="16" fill="#d6e4dd"/><path d="M15 75 42 40 55 60 68 48 86 75Z" fill="#82ab95"/>')
};
const names={left:'左头像',right:'右头像',back:'返回',search:'搜索',more:'更多',bird:'青鸟',heart:'爱心',flower:'小花',leaf:'枝叶',spark:'星光',line:'分隔线',text:'备注',image:'素材'};
const effects={none:'静止',bob:'上下浮动',pulse:'呼吸',sway:'轻晃',turn:'旋转'};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),round=v=>Math.round(v*100)/100;
const uid=()=>Math.random().toString(36).slice(2,12);
function layer(kind,x,y,w,extras={}){
 const ratio=kind==='bird'?.8:kind==='line'?.1:kind==='text'?.25:1;
 return {id:uid(),kind,name:names[kind],x,y,w,h:round(w*ratio),angle:0,opacity:100,flip:false,locked:false,hidden:false,
  circle:['left','right'].includes(kind),effect:'none',seconds:3,src:'',text:'备注',color:'#574d42',...extras};
}
function template(type){
 const layers=[],add=(...args)=>layers.push(layer(...args));
 if(type!=='blank'){
  add('back',23,68,22);add('search',323,68,22);add('more',364,68,22);
  if(type==='single'){add('left',195,51,56);add('text',195,97,115,{h:16})}
  else if(type==='title')add('text',195,66,156,{h:18});
  else{
   add('left',169,73,59);add('right',221,73,59);
   if(type==='spring'){
    add('bird',167,35,34,{effect:'bob'});add('bird',223,35,34,{flip:true,effect:'bob',seconds:3.6});
    add('heart',195,32,13,{effect:'pulse'});add('leaf',249,90,23);add('flower',245,95,18,{effect:'sway'});
    add('spark',120,63,11);add('spark',268,51,9);
   }
  }
 }
 return {version:1,width:390,height:124,background:'#fffaf1',transparent:false,layers};
}
let ratioLock=true;
// Two original gallery placeholders. The user replaces these with their own photos.
function vista(side){
 const snow=side==='snow';
 const content=snow?
 '<rect width="200" height="200" fill="#bedae8"/><circle cx="51" cy="45" r="18" fill="#fff4cb"/><path fill="#8fbccf" d="M0 100 44 69 101 111 158 58 200 104V200H0Z"/><path fill="#6289a5" d="M0 141 42 103 66 109 117 44 200 138V200H0Z"/><path fill="#f8fcff" d="M72 101 117 44 165 98 145 87 136 89 109 66 99 91 95 83Z"/><path fill="#96bcd1" d="M116 47 162 108 193 134H154Z"/><path fill="#e4f2f4" d="M0 129 Q82 143 200 123V200H0Z"/><path fill="#639eb2" d="M0 144H200V200H0Z"/><path stroke="#e9fcff" stroke-width="3" d="M21 155h61m12 0h24m-57 14h56m20-10h45"/>':
 '<rect width="200" height="200" fill="#c1e4e9"/><circle cx="129" cy="65" r="20" fill="#ffefbf"/><path fill="#f4faf8" d="M0 111Q30 106 68 110T200 108V200H0Z"/><path fill="#70b5c0" d="M0 113H200V200H0Z"/><path fill="#b7dce2" d="M0 142Q45 120 103 141T200 127V200H0Z"/><path fill="#fcf2da" d="M0 173Q103 164 200 145V200H0Z"/><path fill="none" stroke="#fff" stroke-width="4" d="M0 168Q103 159 200 140m-93-20h46m-32 6h17M26 60q7-5 14 3 5-8 12-5m8-12q7-3 10 3 4-7 11-4"/>';
 return '<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" stroke-linecap="round">'+content+'</svg>';
}
const layouts={
 prints:{title:'拍立得',bg:'#f1f6f5',tip:'大图放远景，小图放细节。',frames:[[155,56,83,83,-7],[224,73,78,60,7]],decor:[['bird',236,32,30,{effect:'bob',flip:true}],['spark',94,72,10],['spark',277,55,8]]},
 film:{title:'双格胶片',bg:'#f8f6ef',tip:'把两张照片的地平线对齐。',frames:[[138,62,103,66,0],[246,62,103,66,0]]},
 stamp:{title:'山海邮局',bg:'#f6f2e9',tip:'左边放远山，右边留白给邮戳。',frames:[[149,58,63,76,-8],[225,67,77,59,6]],decor:[['heart',186,28,14,{effect:'pulse'}]]},
 book:{title:'旅行手账',bg:'#f2f5ec',tip:'一页一景，把右页留给近照。',frames:[[146,58,80,63,-2],[237,58,80,63,2]],decor:[['leaf',272,94,26,{angle:-18}],['flower',262,99,17],['spark',104,27,10]]},
 arch:{title:'向海的窗',bg:'#eef7fa',tip:'试试同一片天空的清晨和黄昏。',frames:[[150,64,67,87,0],[235,64,67,87,0]],decor:[['bird',193,93,23],['spark',100,42,9],['spark',285,76,11]]},
 disc:{title:'私人珍藏',bg:'#f6f0ea',tip:'左图做封套，右图放在唱片中心。',frames:[[157,62,86,86,-5],[233,62,42,42,0]],decor:[['heart',119,95,18,{angle:12}],['spark',283,34,11]]}
};
const styleKeys=Object.keys(layouts);
function albumPair(){
 const pair=['snow','sea'].map(key=>doc.layers.find(l=>l.album===key&&!l.extraCopy));
 return pair.every(Boolean)?pair:null;
}
function albumLayout(mode,slots=null){
 const spec=layouts[mode],d=template('blank');
 d.background=spec.bg;
 for(const [i,kind] of ['snow','sea'].entries()){
  const prev=slots?.[i], [x,y,w,h,angle]=spec.frames[i];
  d.layers.push(layer('image',x,y,w,{name:i?'右图':'左图',album:kind,mat:mode,h,angle,framed:true,
   cropX:prev?.cropX??50,cropY:prev?.cropY??50,cropZoom:prev?.cropZoom??1,src:prev?.src||'',flip:prev?.flip||false,
   opacity:prev?.opacity??100}));
 }
 if(['disc','book'].includes(mode))d.layers.reverse();
 for(const [k,x,y,w,extra] of spec.decor||[])d.layers.push(layer(k,x,y,w,{...extra,albumAccent:true,locked:true}));
 for(const [kind,x] of [['back',22],['search',326],['more',364]])d.layers.push(layer(kind,x,62,21));
 return d;
}
function switchAlbum(mode){
 const slots=albumPair();
 if(!slots)return loadDoc(albumLayout(mode));
 closeDialog();
 if(slots[0].mat===mode)return;
 const next=albumLayout(mode,slots);
 const fresh=next.layers.filter(l=>l.album||l.albumAccent);
 const retained=doc.layers.filter(l=>!slots.includes(l)&&!l.albumAccent);
 if(fresh.length+retained.length>100)return tip('图层太多，请先精简到 95 层');
 change(()=>{
  const k=Math.min(doc.width/390,doc.height/124);
  for(const l of fresh){
   l.x=round(doc.width/2+(l.x-195)*k);l.y=round(doc.height/2+(l.y-62)*k);
   l.w=round(l.w*k);l.h=round(l.h*k);
  }
  const first=doc.layers.findIndex(l=>slots.includes(l)||l.albumAccent);
  retained.splice(first,0,...fresh);doc.layers=retained;
  if(styleKeys.some(k=>layouts[k].bg===doc.background))doc.background=next.background;
  chosen='';tab='layers';
 });
}
function quickAlbum(){
 const slots=albumPair();
 $('albumBar').hidden=!slots;
 if(!slots)return;
 const mode=slots[0].mat,i=styleKeys.indexOf(mode);
 $('albumMode').textContent=layouts[mode].title+' ▾';
 $('albumMode').onclick=()=>$('templates').click();
 $('nextMode').onclick=()=>switchAlbum(styleKeys[(i+1)%styleKeys.length]);
 $('swapPhotos').onclick=()=>{
  if(!slots.some(l=>l.src))return tip('先换入照片，就可以互换左右位置啦');
  if(slots.some(l=>l.locked))return tip('请先解锁照片图层');
  change(()=>{
  for(const key of ['src','flip','cropX','cropY','cropZoom','opacity']){
   const [a,b]=slots;[a[key],b[key]]=[b[key],a[key]];
  }
  });
 };
 slots.forEach((l,i)=>{$(i?'rightPhoto':'leftPhoto').onclick=()=>{
  if(l.locked)return tip('请先解锁照片图层');
  pick(l);replace(l);
 }});
}
function decorate(node,l){
 if(!l.album)return;
 node.classList.add(l.mat,l.album);
 if(l.mat==='stamp'&&l.album==='sea'){
  node.firstChild.insertAdjacentHTML('beforeend','<div class="postmark">'+svg('<g fill="none" stroke="#476378" stroke-width="1.5"><circle cx="29" cy="29" r="25"/><circle cx="29" cy="29" r="20"/><path d="M46 22q9-6 18 0t18 0t18 0M46 29q9-6 18 0t18 0t18 0M46 36q9-6 18 0t18 0t18 0M14 31l11-14 8 12 4-4 7 8H14ZM21 38h15"/></g>',102,58)+'</div>');
 }
}
function showLayouts(){
 const slots=albumPair();
 $('albumHelp').textContent=slots?'换版式保留两张照片和取景，边框和配饰会重新排列。':'选择双图版式后，点「换左图」「换右图」放入照片。';
 for(const mode of styleKeys){
  const spec=layouts[mode],d=albumLayout(mode,slots);
  const b=button(spec.title,()=>switchAlbum(mode));
  b.className='layoutCard'+(slots?.[0].mat===mode?' active':'');
  b.innerHTML='<div class="mini"></div><b></b><small></small>';
  b.querySelector('b').textContent=spec.title;
  b.lastChild.textContent=spec.tip;
  const mini=b.firstChild;mini.style.background=d.background;
  for(const l of d.layers){
   if(!l.album&&!l.albumAccent)continue;
   const node=document.createElement('div');node.className='piece';
   node.innerHTML='<div class="motion"><div class="art"></div></div>';
   decorate(node,l);
   const a=node.querySelector('.art');content(a,l);
   a.style.transform=l.flip?'scaleX(-1)':'';
   Object.assign(node.style,{top:l.y/124*100+'%',left:(l.x-55)/280*100+'%',width:l.w/280*100+'%',height:l.h/124*100+'%',transform:'translate(-50%,-50%) rotate('+l.angle+'deg)'});
   mini.append(node);
  }
  $('albumCards').append(b);
 }
}

let doc=albumLayout('prints'),chosen='',tab='layers',preview=false,zoom=1,pan={x:0,y:0},past=[],future=[],presets={},db,saveTimer,msgTimer;
const selected=()=>doc.layers.find(x=>x.id===chosen);
const tip=t=>{clearTimeout(msgTimer);$('toast').textContent=t;$('toast').hidden=false;msgTimer=setTimeout(()=>$('toast').hidden=true,3100)};
function popup(t,html){
 $('title').textContent=t;$('body').innerHTML=html;
 if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0;
}
const closeDialog=()=>{$('modal').close();$('albumCards')?.replaceChildren()};
$('modal').addEventListener('close',()=>{if(!$('modal').open)$('albumCards')?.replaceChildren()});
$('close').onclick=closeDialog;
function button(title,handler,glyph=''){
 const b=document.createElement('button');b.title=title;b.setAttribute('aria-label',title);
 if(glyph)b.innerHTML=icon(glyph);else b.textContent=title;b.onclick=handler;return b;
}
function localStore(){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('cheese-header-v1',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('local');
  req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error());
  req.onsuccess=()=>{db=req.result;const q=db.transaction('local').objectStore('local').get('studio');q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)};
 });
}
function failed(){ $('status').textContent='未保存';tip('本机保存失败，请导出完整工程备份') }
function save(){
 clearTimeout(saveTimer);saveTimer=null;$('status').textContent='保存中…';
 try{
  const tx=db.transaction('local','readwrite');
  tx.objectStore('local').put({doc,presets},'studio');
  tx.oncomplete=()=>$('status').textContent='已存本机';
  tx.onabort=failed;
 }catch{failed()}
}
function schedule(){clearTimeout(saveTimer);saveTimer=setTimeout(save,240)}
// Share immutable image strings between history entries.
const snapshot=()=>({doc:{...doc,layers:doc.layers.map(l=>({...l}))},chosen});
function checkpoint(state=snapshot()){past.push(state);if(past.length>45)past.shift();future=[]}
function undoRedo(a,b){
 if(!a.length)return;b.push(snapshot());const prev=a.pop();doc=prev.doc;chosen=prev.chosen;finish();
}
$('undo').onclick=()=>undoRedo(past,future);$('redo').onclick=()=>undoRedo(future,past);
function finish(){preview=false;render();panel();schedule()}
function change(fn){checkpoint();fn();finish()}
function safeLink(s){
 try{const u=new URL(s);return u.protocol==='https:'&&!u.username&&!u.password}catch{return false}
}
function content(el,l,thumb=false){
 el.replaceChildren();
 if(l.src){
  const im=new Image();im.referrerPolicy='no-referrer';im.alt='';im.draggable=false;
  im.onerror=()=>{el.innerHTML=art.image;if(!thumb&&el.isConnected)tip('有图片未能加载，可在调整中替换')};
  if(!thumb&&(l.circle||l.framed)){el.classList.add('framed');paintCrop(im,l)}
  im.src=l.src;el.append(im);
 }else if(l.album){el.innerHTML=vista(l.album)}else if(l.kind==='text'){
  const span=document.createElement('span');span.textContent=thumb?'Aa':l.text;span.style.color=l.color;el.append(span);
 }else el.innerHTML=art[l.kind];
}
function box(node,l){
 Object.assign(node.style,{left:l.x/doc.width*100+'%',top:l.y/doc.height*100+'%',width:l.w/doc.width*100+'%',height:l.h/doc.height*100+'%',transform:'translate(-50%,-50%) rotate('+l.angle+'deg)'});
}
function frame(){
 const l=selected();$('corners').hidden=!l||l.hidden||preview;
 if(l)box($('corners'),l);
}
function position(node,l){
 box(node,l);node.style.opacity=l.opacity/100;node.hidden=l.hidden;node.classList.toggle('locked',l.locked);
 const a=node.querySelector('.art');a.style.transform=l.flip?'scaleX(-1)':'';a.classList.toggle('round',l.circle);
 if(l.kind==='text')a.style.fontSize=l.h/doc.width*100+'cqw';
 node.firstChild.style.animation=l.effect==='none'||(!preview&&l.id===chosen)?'none':l.effect+' '+l.seconds+'s '+(l.effect==='turn'?'linear':'ease-in-out')+' infinite';
}
function sync(){
 const l=selected();if(l)position($('p'+l.id),l);frame();
}
function fit(){
 const mat=$('mat'),w=mat.clientWidth,h=mat.clientHeight-46;
 const factor=Math.min((w-28)/doc.width,(h-14)/doc.height)*zoom;
 const a=doc.width*factor,b=doc.height*factor;
 const mx=Math.max(0,(a-w+32)/2),my=Math.max(0,(b-h+24)/2);
 pan.x=clamp(pan.x,-mx,mx);pan.y=clamp(pan.y,-my,my);
 Object.assign($('stage').style,{width:a+'px',height:b+'px',transform:'translate(calc(-50% + '+pan.x+'px),calc(-50% + '+(pan.y-20)+'px))'});
 $('fit').textContent=zoom===1?'适应':Math.round(zoom*100)+'%';
 $('hint').textContent=zoom>1?'拖空白处平移 · 点比例复位':preview?'预览中 · 再点一次退出':'拖动摆放 · 双指缩放旋转';
}
function resetView(){zoom=1;pan={x:0,y:0};fit()}
$('fit').onclick=resetView;
$('plus').onclick=()=>{zoom=Math.min(4,zoom+.5);fit()};
$('minus').onclick=()=>{zoom=Math.max(1,zoom-.5);fit()};
new ResizeObserver(fit).observe($('mat'));
function render(){
 quickAlbum();
 $('undo').disabled=!past.length;$('redo').disabled=!future.length;
 $('size').textContent=doc.width+' × '+doc.height;
 $('preview').innerHTML=icon('eye')+(preview?'退出':'预览');$('preview').classList.toggle('active',preview);
 $('paper').style.background=doc.transparent?'transparent':doc.background;$('paper').replaceChildren();
 for(const l of doc.layers){
  const node=document.createElement('div');node.className='piece';node.id='p'+l.id;node.dataset.key=l.id;
  node.innerHTML='<div class="motion"><div class="art"></div></div>';
  decorate(node,l);content(node.querySelector('.art'),l);position(node,l);$('paper').append(node);
 }
 fit();frame();
}
$('preview').onclick=()=>{preview=!preview;render()};
const area=$('panel');
function show(tabName){tab=tabName;panel();area.scrollTop=0}
all('[data-tab]').forEach(b=>b.onclick=()=>show(b.dataset.tab));
$('size').onclick=()=>show('canvas');
function pick(l){
 chosen=l?.id||'';preview=false;render();show(l?'edit':'layers');
}
function reorder(l,d){
 const i=doc.layers.indexOf(l),j=clamp(i+d,0,doc.layers.length-1);
 if(i!==j)change(()=>{doc.layers.splice(i,1);doc.layers.splice(j,0,l);chosen=l.id});
}
function panel(){
 const scroll=area.scrollTop;
 all('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));
 if(tab==='layers'){
  area.innerHTML='<div class="row"><b>全部图层 · '+doc.layers.length+'</b><small class="end">点名称编辑 · 上层在前</small></div>';
  if(!doc.layers.length)area.insertAdjacentHTML('beforeend','<p>画布还是空的，点「相册」或「组件」添加第一层吧。</p>');
  for(const l of [...doc.layers].reverse()){
   const row=document.createElement('div');row.className='row layer'+(l.id===chosen?' selected':'')+(l.hidden?' dim':'');
   const name=button('',()=>pick(l));name.className='name';name.setAttribute('aria-label',l.name);
   name.innerHTML='<span class="thumb"></span><span></span>';name.lastChild.textContent=l.name;content(name.firstChild,l,true);
   const up=button('上移一层',()=>reorder(l,1),'up'),down=button('下移一层',()=>reorder(l,-1),'down');
   up.disabled=l.locked||l===doc.layers.at(-1);down.disabled=l.locked||l===doc.layers[0];
   row.append(name,up,down,button(l.locked?'解锁':'锁定',()=>change(()=>l.locked=!l.locked),l.locked?'lock':'unlock'),button(l.hidden?'显示':'隐藏',()=>change(()=>l.hidden=!l.hidden),l.hidden?'hide':'eye'));area.append(row);
  }
 }else if(tab==='canvas'){
  area.innerHTML='<b>画布尺寸</b><div class="fields block"><label>宽度 px<input id="cw" type="number" min="100" max="2400"></label><label>高度 px<input id="ch" type="number" min="32" max="1600"></label><label>背景色<input type="color" id="bg"></label><label class="row"><input id="trans" type="checkbox">透明背景</label></div><label class="row"><input type="checkbox" id="adapt" checked>按比例移动图层，素材保持原比例</label><div class="row grow block"><button class="primary" id="apply">应用画布</button><button id="store">存为模板</button></div><small>模板仅存本机，保留当前画布和所有图层。换设备前请导出完整工程。</small>';
  $('cw').value=doc.width;$('ch').value=doc.height;$('bg').value=doc.background;$('trans').checked=doc.transparent;
  function apply(){
   const w=+$('cw').value,h=+$('ch').value,bg=$('bg').value,t=$('trans').checked,a=$('adapt').checked;
   if(!w||!h||!$('cw').reportValidity()||!$('ch').reportValidity()){tip('宽度 100–2400，高度 32–1600');return false}
   change(()=>{
    const k=Math.min(w/doc.width,h/doc.height);
    if(a)for(const l of doc.layers){l.x=round(l.x*w/doc.width);l.y=round(l.y*h/doc.height);l.w=Math.max(.01,round(l.w*k));l.h=round(l.h*k)}
    Object.assign(doc,{width:w,height:h,background:bg,transparent:t});
   });resetView();return true;
  }
  $('apply').onclick=()=>{if(apply())tip('已应用画布')};
  $('store').onclick=()=>{if(apply())savePreset()};
 }else edit(selected());
 area.scrollTop=scroll;
}
function edit(l){
 if(!l){area.innerHTML='<p>点一下画布里的头像、按钮或装饰，就可以调整它。</p>';area.append(button('选择图层',()=>show('layers')));return}
 area.innerHTML='<div class="row"><b id="editName"></b><button id="freeze" class="end tiny"></button></div>';
 $('editName').textContent=l.name;$('freeze').textContent=l.locked?'解锁':'锁定';$('freeze').onclick=()=>change(()=>l.locked=!l.locked);
 if(l.locked){area.append('解锁后可以移动和编辑');return}
 const isText=l.kind==='text';
 area.insertAdjacentHTML('beforeend','<div class="row grow block"><button id="raise">置顶</button><button id="lower">置底</button><button id="duplicate">复制</button><button id="remove" class="danger">删除</button></div>'+
 (isText?'<div class="row block"><input id="phrase" maxlength="60" aria-label="文字内容"><input type="color" style="width:58px" id="ink" aria-label="文字颜色"></div>':'<div class="row grow block"><button id="replace">换图</button><button id="mirror">镜像</button><button id="crop">圆形</button></div>')+
 '<div class="fields" id="numbers"></div><div class="row grow block" id="step"></div><div class="row"><button id="center">居中</button><label class="row"><input type="checkbox" id="ratio" checked>锁定比例</label></div>'+
 '<div id="sliders" class="block"></div><div class="fields"><label>预览动效<select id="effect"></select></label><label>周期（秒）<input id="seconds" type="number" min=".3" max="60" step=".1"></label></div><p class="muted">坐标按图层中心计算。选中时暂停动效，点「预览」播放全部。</p><label>图层名称<input maxlength="35" id="rename"></label>');
 $('ratio').checked=ratioLock;$('ratio').onchange=e=>ratioLock=e.target.checked;
 $('raise').onclick=()=>reorder(l,1e4);$('lower').onclick=()=>reorder(l,-1e4);
 $('remove').onclick=()=>change(()=>{doc.layers.splice(doc.layers.indexOf(l),1);chosen='';tab='layers'});
 $('duplicate').onclick=()=>insert([{...l,id:uid(),extraCopy:true,albumAccent:false,x:clamp(l.x+8,0,doc.width),y:clamp(l.y+8,0,doc.height),name:l.name.slice(0,30)+' 副本'}]);
 $('rename').value=l.name;$('rename').onchange=e=>change(()=>{l.name=e.target.value.trim()||names[l.kind]});
 if(l.hidden)area.prepend(button('已隐藏 · 点此显示',()=>change(()=>l.hidden=false)));
 if(isText){
  $('phrase').value=l.text;$('ink').value=l.color;
  let beforeText;
  $('phrase').oninput=e=>{if(!beforeText)beforeText=snapshot();l.text=e.target.value;content($('p'+l.id).querySelector('.art'),l);schedule()};
  $('phrase').onchange=()=>{if(beforeText){checkpoint(beforeText);beforeText=null;render();schedule()}};
  $('ink').onchange=e=>change(()=>l.color=e.target.value);
 }else{
  $('replace').onclick=()=>replace(l);
  if(l.src){
   const adjust=button('调整取景',()=>viewfinder(l));adjust.id='viewfinder';
   adjust.insertAdjacentHTML('afterbegin',icon('canvas'));$('numbers').before(adjust);
  }
  $('mirror').classList.toggle('active',l.flip);$('crop').classList.toggle('active',l.circle);
  $('mirror').onclick=()=>change(()=>l.flip=!l.flip);
  if(l.album)$('crop').hidden=true;
  $('crop').onclick=()=>change(()=>{l.circle=!l.circle;if(l.circle)l.h=l.w});
 }
 for(const [k,t] of Object.entries({x:'横向 X',y:'纵向 Y',w:'宽度',h:isText?'字号':'高度'})){
  const label=document.createElement('label');label.textContent=t;
  const n=document.createElement('input');n.type='number';n.id='v'+k;n.step='any';n.value=l[k];
  n.onchange=()=>{if(!n.value)return n.value=l[k];const size=['w','h'].includes(k);
   const value=clamp(+n.value,size?1:-5000,5000);
   change(()=>{if(size&&$('ratio').checked){const other=k==='w'?'h':'w';l[other]=round(clamp(l[other]*value/l[k],.01,5000))}l[k]=value})};
  label.append(n);$('numbers').append(label);
 }
 for(const [s,key,d] of [['←','x',-1],['↑','y',-1],['↓','y',1],['→','x',1]])$('step').append(button(s+' 1',()=>change(()=>l[key]=round(l[key]+d))));
 const scale=document.createElement('input');scale.type='range';scale.min=-100;scale.max=100;scale.value=0;
 const label=document.createElement('label');label.textContent='等比缩放 · 松手后可继续调';label.append(scale);$('sliders').append(label);
 let beforeScale;
 scale.oninput=()=>{if(!beforeScale)beforeScale=snapshot();const old=beforeScale.doc.layers.find(a=>a.id===l.id);
  const factor=clamp(2**(+scale.value/50),1/Math.max(old.w,old.h),5000/Math.max(old.w,old.h));
  for(const k of ['w','h'])$('v'+k).value=l[k]=Math.max(.01,round(old[k]*factor));sync()};
 scale.onchange=()=>{if(beforeScale){checkpoint(beforeScale);beforeScale=null;scale.value=0;render();schedule()}};
 $('center').onclick=()=>change(()=>{l.x=doc.width/2;l.y=doc.height/2});
 for(const [k,t,min,max] of [['angle','旋转 °',-180,180],['opacity','不透明度 %',0,100]]){
  const label=document.createElement('label');label.textContent=t+' ';
  const v=document.createElement('b'),n=document.createElement('input');v.textContent=l[k];n.type='range';n.min=min;n.max=max;n.value=l[k];
  let start;
  n.oninput=()=>{if(!start)start=snapshot();v.textContent=l[k]=+n.value;sync()};
  n.onchange=()=>{if(start){checkpoint(start);start=null;render();schedule()}};
  label.append(v,n);$('sliders').append(label);
 }
 for(const [v,t] of Object.entries(effects))$('effect').add(new Option(t,v,false,l.effect===v));
 $('effect').onchange=e=>{change(()=>l.effect=e.target.value);preview=true;render()};
 $('seconds').value=l.seconds;$('seconds').onchange=e=>change(()=>l.seconds=clamp(+e.target.value,.3,60));
}
function insert(layers){
 if(!layers.length)return;
 if(doc.layers.length+layers.length>100)return tip('每个工程最多 100 层');
 change(()=>{doc.layers.push(...layers);chosen=layers.at(-1).id;tab='edit'});area.scrollTop=0;
}
function addPart(k){
 const width=({text:86,left:54,right:54,line:260,bird:42})[k]||28;
 insert([layer(k,doc.width/2,doc.height/2,width,k==='text'?{h:16}:{})]);
}
$('parts').onclick=()=>{
 popup('添加组件','<div id="choices" class="gallery"></div>');
 for(const k in art)if(k!=='image'){
  const b=button(names[k],()=>{closeDialog();addPart(k)});b.insertAdjacentHTML('afterbegin',art[k]);$('choices').append(b)
 }
};
$('caption').onclick=()=>{addPart('text');$('phrase')?.select()};
function savePreset(){
 const name=prompt('给模板起个名字',doc.width+' × '+doc.height)?.trim().slice(0,35);
 if(!name)return;
 const key='t:'+name;if(presets[key]&&!confirm('覆盖同名模板？'))return;
 presets[key]=snapshot().doc;save();if(db)tip('模板已加入本机列表');
}
function loadDoc(d){change(()=>{doc=structuredClone(d);chosen='';tab='layers'});resetView();closeDialog();area.scrollTop=0}
$('templates').onclick=()=>{
 popup('选择顶栏模板','<b>双图相册</b><small id="albumHelp"></small><div class="options" id="albumCards"></div><b>基础布局</b><div class="options block" id="defaults"></div><hr><div class="row"><b>我的模板</b><button class="end" id="remember">存下当前布局</button></div><div class="stack block" id="saved"></div><small>切换模板会替换当前画布，可以撤销。</small>');
 showLayouts();
 for(const [k,t] of Object.entries({spring:'青鸟相伴',pair:'双人头像',single:'单人头像',title:'居中备注',blank:'空白画布'}))$('defaults').append(button(t,()=>{const d=template(k);if(k==='blank'){d.width=doc.width;d.height=doc.height}loadDoc(d)}));
 $('remember').onclick=()=>{closeDialog();savePreset()};
 for(const [k,d] of Object.entries(presets)){
  const row=document.createElement('div');row.className='row';
  const b=button(k.slice(2),()=>loadDoc(d));b.style.whiteSpace='normal';b.style.overflowWrap='anywhere';b.style.flex=1;
  row.append(b,button('删除模板',()=>{if(confirm('从本机删除这个模板？')){delete presets[k];row.remove();save()}},'trash'));$('saved').append(row)
 }
};
// Rebase when a finger joins or leaves, so dragging continues from the new pose.
const pointers=new Map(),stage=$('stage');
let gesture;
function measure(){
 const [a,b=a]=[...pointers.values()];
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,len:Math.max(1,Math.hypot(b.x-a.x,b.y-a.y)),angle:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI};
}
function anchor(){Object.assign(gesture,{base:measure(),origin:{...(gesture.l||pan)}})}
stage.onpointerdown=e=>{
 if(e.button!==0||pointers.size>=2||preview)return;
 e.preventDefault();stage.setPointerCapture(e.pointerId);
 if(!pointers.size){
  const l=doc.layers.find(v=>v.id===e.target.closest('.piece')?.dataset.key);
  gesture={l,before:snapshot(),dirty:false};chosen=l?.id||'';
  for(const item of doc.layers)position($('p'+item.id),item);
  frame();show(l?'edit':'layers');
 }
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});anchor();
};
stage.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return;
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 const m=measure(),{base:b,origin:o,l}=gesture,dx=m.x-b.x,dy=m.y-b.y;
 if(!l){pan={x:o.x+dx,y:o.y+dy};fit();return}
 if(!gesture.dirty&&Math.abs(dx)+Math.abs(dy)+Math.abs(m.len-b.len)<1)return;
 gesture.dirty=true;
 const scale=doc.width/stage.getBoundingClientRect().width;
 l.x=round(clamp(o.x+dx*scale,0,doc.width));l.y=round(clamp(o.y+dy*scale,0,doc.height));
 if(pointers.size>1){
  const k=clamp(m.len/b.len,4/Math.max(o.w,o.h),5000/Math.max(o.w,o.h));
  l.w=Math.max(.01,round(o.w*k));l.h=Math.max(.01,round(o.h*k));
  l.angle=round(((o.angle+m.angle-b.angle+540)%360)-180);
 }
 $('axisX').hidden=Math.abs(l.x-doc.width/2)>2*scale;$('axisY').hidden=Math.abs(l.y-doc.height/2)>2*scale;
 sync();for(const k of ['x','y','w','h'])if($('v'+k))$('v'+k).value=l[k];
};
function release(e){
 if(!pointers.delete(e.pointerId))return;
 if(pointers.size){anchor();return}
 $('axisX').hidden=$('axisY').hidden=true;
 if(gesture.dirty){checkpoint(gesture.before);finish()}gesture=null;
}
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=release;
stage.oncontextmenu=e=>e.preventDefault();
let targetId='';
// Store alignment as a percentage of the spare image on each axis.
// Scaling the image box and using the same object-position keeps its edges covered.
function paintCrop(img,view){
 const {cropX:x=50,cropY:y=50,cropZoom:z=1}=view;
 Object.assign(img.style,{width:z*100+'%',height:z*100+'%',left:(1-z)*x+'%',top:(1-z)*y+'%',objectPosition:x+'% '+y+'%'});
}
function viewfinder(l){
 const source=$('p'+l.id).querySelector('img');
 if(!source?.naturalWidth){tip('图片还没加载好，请稍后再试或换图');return}
 const draft={cropZoom:l.cropZoom??1,cropX:l.cropX??50,cropY:l.cropY??50};
 popup('调整取景',`
  <div id="cropDesk"><div id="windowBox" class="framed"></div></div>
  <p id="dragNote">单指拖动照片，双指缩放。外框保持原位。</p>
  <label class="row">照片缩放 <b id="scaleValue" class="end"></b></label>
  <div class="row"><button id="zoomDown" title="缩小照片">−</button><input type="range" min="100" max="600" step="1" id="imageZoom" aria-label="照片缩放"><button id="zoomUp" title="放大照片">＋</button></div>
  <small id="panHint"></small>
  <div class="row cropActions"><button id="restoreCrop">重置</button><button class="end" id="discardCrop">取消</button><button class="primary" id="applyCrop">完成</button></div>`);
 const frame=$('windowBox'),desk=$('cropDesk'),im=source.cloneNode();
 frame.classList.toggle('round',l.circle);
 if(l.mat==='arch')frame.classList.add('archMask');
 if(l.mat==='disc'&&l.album==='sea')frame.classList.add('discMask');
 frame.style.aspectRatio=l.w+' / '+l.h;
 frame.style.width='min(100%, '+(Math.min(300,innerHeight*.38)*l.w/l.h)+'px)';
 frame.style.background=doc.transparent?'#fff':doc.background;
 frame.style.transform=l.flip?'scaleX(-1)':'';
 frame.append(im);
 const ratio=source.naturalWidth/source.naturalHeight;
 const factorX=Math.max(1,ratio*l.h/l.w),factorY=Math.max(1,l.w/l.h/ratio);
 function refresh(){
  paintCrop(im,draft);
  const z=draft.cropZoom;
  $('imageZoom').value=Math.round(100*z);$('scaleValue').textContent=Math.round(100*z)+'%';
  $('zoomDown').disabled=z<=1;$('zoomUp').disabled=z>=6;
  $('panHint').textContent=z>1?'拖到边缘会自动停住，避免露出空白。':
    (factorX>1.001?'现在可左右拖，放大后也能上下拖。':factorY>1.001?'现在可上下拖，放大后也能左右拖。':'照片刚好铺满，先放大一点就能拖动。');
 }
 const fingers=new Map();let start;
 function measureTouch(){
  const [a,b=a]=[...fingers.values()],r=frame.getBoundingClientRect();
  return {x:((a.x+b.x)/2-r.left)/r.width,y:((a.y+b.y)/2-r.top)/r.height,
   dist:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
 }
 function update(old,p,q,z){
  const next=clamp(round(z),1,6);
  // Keep the image point under the gesture midpoint stationary while pinching.
  function axis(prev,from,to,scale){
   const overflow=scale*next-1;
   if(overflow<1e-7)return 50;
   const pos=((from+(scale*old.cropZoom-1)*prev/100)*next/old.cropZoom-to)/overflow;
   return clamp(round(pos*100),0,100);
  }
  const mirror=x=>l.flip?1-x:x;
  draft.cropX=axis(old.cropX,mirror(p.x),mirror(q.x),factorX);
  draft.cropY=axis(old.cropY,p.y,q.y,factorY);draft.cropZoom=next;refresh();
 }
 const center={x:.5,y:.5};
 const scale=z=>update({...draft},center,center,z);
 $('imageZoom').oninput=e=>scale(+e.target.value/100);
 $('zoomDown').onclick=()=>scale(draft.cropZoom-.15);
 $('zoomUp').onclick=()=>scale(draft.cropZoom+.15);
 function rebase(){start={view:{...draft},p:measureTouch()}}
 desk.onpointerdown=e=>{
  if(e.button!==0||fingers.size===2)return;
  e.preventDefault();desk.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});rebase();
 };
 desk.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const m=measureTouch();
  update(start.view,start.p,m,start.view.cropZoom*m.dist/start.p.dist);
 };
 desk.onpointercancel=desk.onlostpointercapture=desk.onpointerup=e=>{
  if(fingers.delete(e.pointerId)&&fingers.size)rebase();
 };
 desk.oncontextmenu=e=>e.preventDefault();
 $('restoreCrop').onclick=()=>{Object.assign(draft,{cropX:50,cropY:50,cropZoom:1});refresh()};
 $('discardCrop').onclick=closeDialog;
 $('applyCrop').onclick=()=>{
  closeDialog();change(()=>Object.assign(l,draft,{framed:true}));tip('取景已保存，框的位置没有改变');
 };
 refresh();
}

function replace(l){
 popup('替换图片','<div class="stack"><button id="swapPic">从相册替换</button><button id="swapUrl">使用直链</button><button id="swapHost">从芝士图床选择</button></div>');
 $('swapPic').onclick=()=>pickLocal(l.id);$('swapUrl').onclick=()=>askLink(l.id);$('swapHost').onclick=()=>gallery(l.id);
}
function pickLocal(id){targetId=id;closeDialog();$('pictures').multiple=!id;$('pictures').click()}
$('album').onclick=()=>pickLocal('');
const readData=file=>new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=fail;r.readAsDataURL(file)});
function inspect(src){
 return new Promise((ok,fail)=>{
  const img=new Image();img.referrerPolicy='no-referrer';const timer=setTimeout(()=>fail(Error()),18000);
  img.onload=()=>{clearTimeout(timer);if(img.naturalWidth&&img.naturalHeight)ok(img);else fail(Error())};
  img.onerror=()=>{clearTimeout(timer);fail(Error())};img.src=src;
 });
}
async function importPics(inputs,id=''){
 const active=doc,created=[];let failed=0;
 if(!id&&inputs.length+doc.layers.length>100)return tip('每个工程最多 100 层');
 tip('正在读取 '+inputs.length+' 张图片…');
 for(const f of inputs){
  try{
   if(f instanceof File&&(!/^image\/(jpeg|png|webp|gif|avif)$/i.test(f.type)||f.size>15*1024*1024))throw Error();
   const src=typeof f==='string'?f:await readData(f);
   if(typeof f==='string'&&!safeLink(src))throw Error();
   const im=await inspect(src);if(doc!==active)return tip('画布已切换，已停止添加');
   if(id){
    const l=doc.layers.find(o=>o.id===id);
    if(l&&!l.locked)change(()=>{l.src=src;if(l.album){Object.assign(l,{cropX:50,cropY:50,cropZoom:1,framed:true});return}delete l.cropX;delete l.cropY;delete l.cropZoom;delete l.framed;if(!l.circle)l.h=round(clamp(l.w*im.naturalHeight/im.naturalWidth,.01,5000))});
    return tip('已替换图片');
   }
   const k=Math.min(doc.width*.45/im.naturalWidth,doc.height*.65/im.naturalHeight);
   const offset=(created.length%5)*3;
   created.push(layer('image',doc.width/2+offset,doc.height/2+offset,Math.max(.01,round(im.naturalWidth*k)),{h:Math.max(.01,round(im.naturalHeight*k)),src,name:'素材 '+(doc.layers.length+created.length+1)}));
  }catch{failed++}
 }
 insert(created);tip(failed?'有 '+failed+' 张未载入，请检查链接或图片格式':'已添加 '+created.length+' 张素材');
}
$('pictures').onchange=e=>{const files=[...e.target.files];e.target.value='';if(files.length)importPics(files,targetId)};
function askLink(id=''){
 popup('粘贴图片直链','<label>HTTPS 图片地址<input type="url" id="linkInput" placeholder="https://…" autocomplete="off"></label><p>使用直链会从对应网站加载图片。请勿填写令牌或私人访问链接。</p><button id="useLink" class="primary">载入图片</button>');
 const input=$('linkInput');input.focus();
 $('useLink').onclick=()=>{const s=input.value.trim();if(!safeLink(s)){input.setCustomValidity('请粘贴 HTTPS 图片直链');input.reportValidity();return}closeDialog();importPics([s],id)};
 input.oninput=()=>input.setCustomValidity('');input.onkeydown=e=>{if(e.key==='Enter')$('useLink').click()};
}
$('url').onclick=()=>askLink();
const raw='https://raw.githubusercontent.com/KL091-Jun/image-host/main/images/';
async function gallery(id=''){
 popup('芝士图床','<div class="row"><a href="../image-host/" class="btn" id="manage">管理图床 ↗</a><button id="manual">粘贴直链</button></div><input id="filter" type="search" placeholder="筛选素材名称"><div id="gallery" class="gallery"></div><small id="msg">正在读取公开素材…</small><button id="addMany" class="primary" disabled>添加到画布</button>');
 $('manage').onclick=()=>save();$('manual').onclick=()=>askLink(id);
 const g=$('gallery'),choices=new Set(),msg=$('msg'),add=$('addMany');
 add.onclick=()=>{closeDialog();importPics([...choices],id)};
 try{
  const res=await fetch('https://api.github.com/repos/KL091-Jun/image-host/contents/images',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)});
  if(!res.ok)throw Error();const items=await res.json();
  if(!g.isConnected)return;
  for(const item of items){
   if(item.type!=='file'||!/[.](png|webp|jpg|jpeg|gif|avif)$/i.test(item.name))continue;
   const src=raw+encodeURIComponent(item.name),b=button(item.name,()=>{
    if(id){closeDialog();importPics([src],id);return}
    if(choices.has(src))choices.delete(src);else choices.add(src);
    b.classList.toggle('active',choices.has(src));add.disabled=!choices.size;add.textContent='添加到画布（'+choices.size+'）';
   });
   b.innerHTML='<img loading="lazy" referrerpolicy="no-referrer" alt=""><span></span>';b.firstChild.src=src;b.lastChild.textContent=item.name;g.append(b);
  }
  msg.textContent=g.children.length?(id?'点图片替换':'可选多张图片'):'暂无公开图片';add.hidden=!!id;
  $('filter').oninput=e=>{for(const b of g.children)b.hidden=!b.title.toLowerCase().includes(e.target.value.toLowerCase())};
 }catch{msg.textContent='图床列表暂时不可用，请粘贴图片直链。';add.hidden=true}
}
$('host').onclick=()=>gallery();
function project(mode){
 const d=snapshot().doc;
 for(const [i,l] of d.layers.entries()){
  if(mode==='layout'){l.name=names[l.kind]+' '+(i+1);l.text=l.kind==='text'?'备注':''}
  if(mode==='layout'||(mode==='links'&&!safeLink(l.src)))l.src='';
 }
 return {...d,mode,units:'px',origin:'top-left',anchor:'center',order:'back-to-front'};
}
function download(mode){
 const url=URL.createObjectURL(new Blob([JSON.stringify(project(mode),null,2)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='芝士拼贴_'+({full:'完整工程',layout:'纯布局',links:'直链布局'})[mode]+'_'+Date.now()+'.json';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);closeDialog();
}
$('export').onclick=()=>{
 popup('导出 JSON','<div class="stack"><button class="primary" id="full">完整工程 · 自己留存</button><small>包含图片、直链、备注和全部参数。可以再次导入继续修改。</small><button id="layout">纯布局 · 只发参数</button><small>移除原图、链接、自定义名称和文字，用占位图保留尺寸与层次。</small><button id="links">直链布局 · 用于制作美化</button><small>保留公开直链、文字和图层名称，不含本地图片。分享前请检查链接和备注。</small></div>');
 for(const mode of ['full','layout','links'])$(mode).onclick=()=>download(mode);
};
function check(p){if(!p)throw Error('工程格式无效')}
function validate(d){
 check(d?.version===1&&Array.isArray(d.layers)&&d.layers.length<=100&&Number.isInteger(d.width)&&Number.isInteger(d.height)&&d.width>=100&&d.width<=2400&&d.height>=32&&d.height<=1600);
 const hex=s=>typeof s==='string'&&/^#[0-9a-f]{6}$/i.test(s);check(hex(d.background));
 const result={version:1,width:d.width,height:d.height,background:d.background,transparent:!!d.transparent,layers:[]};
 for(const a of d.layers){
  check(typeof a.kind==='string'&&Object.hasOwn(names,a.kind)&&typeof a.effect==='string'&&Object.hasOwn(effects,a.effect)&&hex(a.color));
  const l=layer(a.kind,0,0,1);
  for(const key of ['x','y','w','h','seconds','angle','opacity']){
   check(Number.isFinite(a[key])&&Math.abs(a[key])<=10000);l[key]=a[key];
  }
  check(l.w>0&&l.h>0&&l.seconds>=.3&&l.seconds<=60&&l.opacity>=0&&l.opacity<=100);
  for(const k of ['flip','locked','hidden','circle'])l[k]=!!a[k];
  check(typeof a.text==='string'&&typeof a.name==='string'&&typeof a.src==='string');
  check(!a.src||safeLink(a.src)||/^data:image\/(png|jpeg|webp|gif|avif);base64,[a-zA-Z0-9+/]+=*$/.test(a.src));
  l.text=a.text.slice(0,60);l.name=a.name.slice(0,35);l.src=a.src;l.effect=a.effect;l.color=a.color;
  if(a.framed){
   check(Number.isFinite(a.cropZoom)&&a.cropZoom>=1&&a.cropZoom<=6);
   for(const k of ['cropX','cropY'])check(Number.isFinite(a[k])&&a[k]>=0&&a[k]<=100);
   Object.assign(l,{framed:true,cropZoom:a.cropZoom,cropX:a.cropX,cropY:a.cropY});
  }
  if(['snow','sea'].includes(a.album)&&styleKeys.includes(a.mat)){
   Object.assign(l,{album:a.album,mat:a.mat,extraCopy:a.extraCopy===true});
   if(!l.framed)Object.assign(l,{framed:true,cropX:50,cropY:50,cropZoom:1});
  }
  if(a.albumAccent===true)l.albumAccent=true;
  result.layers.push(l);
 }
 return result;
}
$('files').onclick=()=>{
 popup('本机工程','<div class="stack"><small id="current"></small><button id="read">导入工程 JSON</button><button id="keep">把当前工程存为模板</button><button id="backup">下载完整备份</button><button id="clear">新建同尺寸空白画布</button><small>草稿自动保存在当前浏览器。清理浏览器数据或更换设备后需导入备份。</small></div>');
 $('current').textContent=$('status').textContent+' · '+doc.layers.length+' 层';
 $('read').onclick=()=>{closeDialog();$('json').click()};$('keep').onclick=()=>{closeDialog();savePreset()};
 $('backup').onclick=()=>download('full');$('clear').onclick=()=>loadDoc({...doc,layers:[]});
};
$('json').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{
  const d=validate(JSON.parse(await f.text()));
  if(d.layers.some(l=>safeLink(l.src))&&!confirm('工程含外部直链，导入时会访问图片网站。继续吗？'))return;
  loadDoc(d);tip('已导入，可以撤销');
 }catch{tip('无法导入，请选择芝士拼贴工坊的 JSON 文件')}
};
$('help').onclick=()=>popup('拼贴小指南','<p>相册模式 · 用「换左图」「换右图」选照片。「互换」交换两侧取景，「下一款」切换相框并重新排版。点模板可以同时比较六种构图，点照片再选「调整取景」可单独裁切。切换前可以存为模板保留你调整过的位置。</p><p>① 点「模板」选起点，也可以点尺寸调整画布。选中头像或按钮，在「调整」里换图。点「调整取景」只移动或放大框内照片，不改变图层大小。</p><p>② 从相册、芝士图床或直链添加素材。单指移动，双指缩放和旋转。点「＋」放大画布，拖空白处平移。</p><p>③ 点「图层」调整遮挡关系，锁住摆好的装饰。「预览」能看到完整动效。</p><p>④ 导出完整工程自己保存。只分享位置时选「纯布局」，要让对方使用图片直链时选「直链布局」。</p><small>这是通用顶栏设计稿，导出的 JSON 需要另行适配为美化代码。相册素材只在本机处理，图床是公开的。</small>');
async function init(){
 try{const saved=await localStore();if(saved){doc=saved.doc;presets=saved.presets}}catch{failed()}
 render();panel();
 const url=new URL(location.href),src=url.searchParams.get('hostImage');
 if(src){
  url.searchParams.delete('hostImage');history.replaceState(null,'',url);
  if(src.startsWith(raw)&&safeLink(src)&&new URL(src).href.startsWith(raw))await importPics([src]);
  else tip('请选择芝士图床中的素材');
 }
 window.addEventListener('pagehide',()=>{if(saveTimer)save()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&saveTimer)save()});
}
init();
