<script id="brandJS">
(function(){
var last=null,st=null;
function hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn,h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));h=mx==r?((g-b)/d+6)%6:mx==g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]}
function hex(h,s,l){h=((h%360)+360)%360;var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0;
 if(h<60){r=c;g=x}else if(h<120){r=x;g=c}else if(h<180){g=c;b=x}else if(h<240){g=x;b=c}else if(h<300){r=x;b=c}else{r=c;b=x}
 return'#'+[r,g,b].map(function(v){return('0'+Math.round((v+m)*255).toString(16)).slice(-2)}).join('')}
function rgb(h,s,l){var x=hex(h,s,l);return[parseInt(x.substr(1,2),16),parseInt(x.substr(3,2),16),parseInt(x.substr(5,2),16)].join(',')}
function pick(img){var cv=document.createElement('canvas'),w=Math.min(120,img.naturalWidth),hh=Math.max(1,Math.round(img.naturalHeight*w/img.naturalWidth));cv.width=w;cv.height=hh;var cx=cv.getContext('2d');cx.drawImage(img,0,0,w,hh);var d;try{d=cx.getImageData(0,0,w,hh).data}catch(e){return null}
 var B=[];for(var i=0;i<12;i++)B.push({w:0,hs:0,ss:0});
 for(var p=0;p<d.length;p+=4){if(d[p+3]<128)continue;var v=hsl(d[p],d[p+1],d[p+2]);if(v[1]<.25||v[2]<.15||v[2]>.85)continue;var k=Math.floor(v[0]/30)%12,wt=v[1];B[k].w+=wt;B[k].hs+=v[0]*wt;B[k].ss+=v[1]*wt}
 var o=B.map(function(b,i){return{i:i,w:b.w,h:b.w?b.hs/b.w:i*30+15,s:b.w?b.ss/b.w:0}}).sort(function(a,b){return b.w-a.w});
 if(!o[0].w)return null;var P=o[0],S=null;for(var j=1;j<o.length;j++){if(o[j].w>o[0].w*.12){var dh=Math.abs(o[j].h-P.h);dh=Math.min(dh,360-dh);if(dh>=40){S=o[j];break}}}
 var ph=P.h,ps=Math.max(.55,Math.min(.9,P.s)),sh=S?S.h:ph+150,ss=S?Math.max(.5,Math.min(.85,S.s)):ps*.9;return{ph:ph,ps:ps,sh:sh,ss:ss}}
function tones(h,s,light){
 return light?{base:hex(h,s,.38),hi:hex(h,s,.55),deep:hex(h,s,.30),deep2:hex(h,s,.22),rgb:rgb(h,s,.38),rgb2:rgb(h,s,.30)}
  :{base:hex(h,s,.58),hi:hex(h,s,.76),deep:hex(h,s,.42),deep2:hex(h,s,.30),rgb:rgb(h,s,.58),rgb2:rgb(h,s,.42)}}
var BL=['#4a8bf5','#8fb6fa','#1f5fd6','#174aa8','#6aa0f6','#4a86f0','#3d8bff','#2563eb','#3b82f6'],GR=['#3ddc84','#8af0b6','#1f7a4d','#5fcf97','#2ab86a','#5fe89a','#14583a'];
function map(txt,P,S){
 var m={'#4a8bf5':P.base,'#8fb6fa':P.hi,'#1f5fd6':P.base,'#174aa8':P.deep,'#6aa0f6':P.hi,'#4a86f0':P.base,'#3d8bff':P.base,'#2563eb':P.base,'#3b82f6':P.base,'#4a9bff':P.base,'#8fb0ee':P.hi,
 '#3ddc84':S.base,'#8af0b6':S.hi,'#1f7a4d':S.deep,'#5fcf97':S.hi,'#2ab86a':S.base,'#5fe89a':S.hi,'#14583a':S.deep2};
 txt=txt.replace(/#[0-9a-fA-F]{6}\b/g,function(x){var k=x.toLowerCase();return m[k]||x});
 txt=txt.replace(/rgb\(\s*(\d+),\s*(\d+),\s*(\d+)\s*\)/g,function(x,a,b2,c){var k='#'+[a,b2,c].map(function(v){return('0'+(+v).toString(16)).slice(-2)}).join('');return m[k]||x});
 txt=txt.replace(/rgba\(\s*(74,\s*139,\s*245|31,\s*95,\s*214)\s*,/g,function(){return'rgba('+P.rgb+','});
 txt=txt.replace(/rgba\(\s*61,\s*220,\s*132\s*,/g,function(){return'rgba('+S.rgb+','});return txt}
function rules(list,out,P,S,Pl,Sl){
 for(var i=0;i<list.length;i++){var r=list[i];if(r.cssRules&&r.type!==1){var inner=[];rules(r.cssRules,inner,P,S,Pl,Sl);if(inner.length&&r.conditionText!==undefined)out.push('@media '+r.conditionText+'{'+inner.join('')+'}');else if(inner.length&&r.type===4)out.push('@media '+r.media.mediaText+'{'+inner.join('')+'}');continue}
  if(!r.selectorText)continue;var t=r.cssText;
  if(r.selectorText.indexOf('data-scheme="blue"')<0){if(r.selectorText.indexOf('data-scheme')>=0||r.selectorText.indexOf('brandTheme')>=0)continue;var mm=map(t,P,S);if(mm===t)continue;
   var sel=r.selectorText.split(',').map(function(x){x=x.trim();return /^:root\b/.test(x)?':root[data-scheme="blue"]'+x.slice(5):':root[data-scheme="blue"] '+x}).join(',');var body=mm.slice(mm.indexOf('{'));out.push(sel+body);continue}
  var light=r.selectorText.indexOf('data-theme="light"')>=0;
  out.push(map(t,light?Pl:P,light?Sl:S))}}
function build(c){
 var out=[],P=tones(c.ph,c.ps,false),S=tones(c.sh,c.ss,false),Pl=tones(c.ph,c.ps,true),Sl=tones(c.sh,c.ss,true);
 for(var i=0;i<document.styleSheets.length;i++){var sh=document.styleSheets[i];if(sh.ownerNode&&sh.ownerNode.id==='brandTheme')continue;var rs;try{rs=sh.cssRules}catch(e){continue}rules(rs,out,P,S,Pl,Sl)}
 /* variable-level safety net */
 out.push(':root[data-scheme="blue"]{--gold:'+P.base+';--gold-hi:'+P.hi+';--amber:'+S.base+'}:root[data-scheme="blue"][data-theme="light"]{--gold:'+Pl.base+';--gold-hi:'+Pl.hi+';--amber:'+Sl.base+'}');
 if(!st){st=document.createElement('style');st.id='brandTheme'}st.textContent=out.join('\n');document.documentElement.appendChild(st);
 var cs=[S.base,P.base,S.hi,P.hi],sp=document.querySelectorAll('.fxbg span');for(var k=0;k<sp.length;k++)sp[k].style.setProperty('--c',cs[k%4])}
function clear(){if(st&&st.parentNode)st.parentNode.removeChild(st);var cs=['#3ddc84','#3d8bff','#5fe89a','#4a86f0'],sp=document.querySelectorAll('.fxbg span');for(var k=0;k<sp.length;k++)sp[k].style.setProperty('--c',cs[k%4])}
function chk(){var v=(window.S&&S.settings&&S.settings.merchantLogo)||'';if(!v&&window.S===undefined){try{v=localStorage.getItem('goldieMLogo')||''}catch(e){}}
 if(v===last)return;last=v;if(!v){clear();return}
 var im=new Image();im.onload=function(){var c=pick(im);if(c)build(c);else clear()};im.src=v}
window.__brandRefresh=function(){var v=last;last=null;chk()};
setInterval(chk,1000);setTimeout(chk,300);
var sel=document.getElementById('schemeSel');if(sel)sel.addEventListener('change',function(){setTimeout(function(){var c=document.querySelectorAll('.fxbg span');if(c.length&&last)window.__brandRefresh()},300)});
})();
</script>
