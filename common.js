(function () {
  'use strict';
  function by(id) { return document.getElementById(id); }
  function num(v,d,min,max) { v=Number(v); return isFinite(v)?Math.max(min,Math.min(max,v)):d; }
  function str(v,d) { return typeof v==='string'?v:d; }
  function color(v,d) { return /^#[0-9a-f]{6}$/i.test(v)?v:d; }
  function url(v,img) {
    v=str(v,'').trim();
    if (/^https:\/\//i.test(v)) return v;
    if(img && /^data:image\/(jpeg|png|webp|gif);base64,[a-z0-9+/=]+$/i.test(v)) return v;
    if(img && /^(\.\/)?images\/[a-z0-9_./% -]+$/i.test(v) && v.indexOf('..')===-1) return v;
    return '';
  }
  function defaults(n) {
    return {version:1,deviceName:n===3?'Test-Fernseher':'Fernseher '+n,school:n===3?'DSB · Testanzeige':'Gesamtschule der Stadt Geldern',background:'',backgroundFit:'cover',backgroundX:50,backgroundY:50,backgroundColor:'#142438',accent:'#a6e34d',textColor:'#ffffff',panelColor:'#15283c',panelOpacity:94,font:'Arial',header:true,clock:true,settings:true,headerSize:24,headingSize:20,tickerSize:23,ticker:n===3,tickerText:n===3?'Testbetrieb – keine echten Vertretungsdaten':'',tickerSpeed:18,planReload:120,plans:[
      {enabled:true,title:'Vertretungsplan 1',url:n===3?'':'https://ges-geldern.webuntis.com/WebUntis/monitor?school=ges-geldern&monitorType=subst&format=Heute%202',x:2,y:13,w:47,h:n===3?76:84,heading:true,zoom:100},
      {enabled:true,title:'Vertretungsplan 2',url:'',x:51,y:13,w:47,h:n===3?76:84,heading:true,zoom:100}
    ]};
  }
  function normalize(raw,n) {
    if(!raw || typeof raw!=='object' || raw.version!==1 || !Array.isArray(raw.plans)) throw Error('Ungültiges Konfigurationsformat');
    var d=defaults(n), k;
    ['deviceName','school','tickerText'].forEach(function(k){d[k]=str(raw[k],d[k]);});
    ['header','clock','settings','ticker'].forEach(function(k){if(typeof raw[k]==='boolean') d[k]=raw[k];});
    ['backgroundColor','accent','textColor','panelColor'].forEach(function(k){d[k]=color(raw[k],d[k]);});
    d.background=url(raw.background,true); d.backgroundFit=raw.backgroundFit==='contain'?'contain':'cover';
    d.font=['Arial','Verdana','Tahoma','Georgia'].indexOf(raw.font)>=0?raw.font:d.font;
    ['backgroundX','backgroundY','panelOpacity','headerSize','headingSize','tickerSize','tickerSpeed','planReload'].forEach(function(k){
      var ranges={backgroundX:[0,100],backgroundY:[0,100],panelOpacity:[0,100],headerSize:[12,70],headingSize:[10,60],tickerSize:[12,60],tickerSpeed:[5,60],planReload:[0,3600]};
      d[k]=num(raw[k]===undefined?d[k]:raw[k],d[k],ranges[k][0],ranges[k][1]);
    });
    d.plans=d.plans.map(function(p,i){
      var a=raw.plans[i]||{};
      p.enabled=typeof a.enabled==='boolean'?a.enabled:p.enabled; p.heading=typeof a.heading==='boolean'?a.heading:p.heading;
      p.title=str(a.title,p.title); p.url=url(a.url,false);
      p.w=num(a.w===undefined?p.w:a.w,p.w,10,100); p.h=num(a.h===undefined?p.h:a.h,p.h,10,100);
      p.x=num(a.x===undefined?p.x:a.x,p.x,0,100-p.w); p.y=num(a.y===undefined?p.y:a.y,p.y,0,100-p.h);
      p.zoom=num(a.zoom===undefined?p.zoom:a.zoom,p.zoom,50,180);
      return p;
    });
    return d;
  }
  function get(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function set(k,v){try{localStorage.setItem(k,v);return true;}catch(e){return false;}}
  function load(n,cb){
    var r=new XMLHttpRequest();
    r.open('GET','config/tv'+n+'.json?_='+Date.now(),true);
    r.timeout=12000;
    r.onload=function(){try{if(r.status!==200)throw Error('HTTP '+r.status);cb(null,normalize(JSON.parse(r.responseText),n));}catch(e){cb(e);}};
    r.onerror=r.ontimeout=function(){cb(Error('Verbindung fehlgeschlagen'));};
    try{r.send();}catch(e){cb(e);}
  }
  function rgba(hex,opacity){return 'rgba('+parseInt(hex.slice(1,3),16)+','+parseInt(hex.slice(3,5),16)+','+parseInt(hex.slice(5,7),16)+','+(opacity/100)+')';}
  function show(el,b){el.style.display=b?'':'none';}
  function render(root,c,preview){
    root.style.backgroundColor=c.backgroundColor;
    root.style.backgroundImage=c.background?'url("'+c.background.replace(/"/g,'%22')+'")':'none';
    root.style.backgroundSize=c.backgroundFit;root.style.backgroundPosition=c.backgroundX+'% '+c.backgroundY+'%';
    root.style.color=c.textColor;root.style.fontFamily=c.font+', sans-serif';
    var header=root.querySelector('.board-header'), title=root.querySelector('.school'), time=root.querySelector('.clock'), ticker=root.querySelector('.ticker'), status=root.querySelector('.board-status'), gear=root.querySelector('.board-gear');
    show(header,c.header);show(time,c.clock);show(gear,c.settings&&!preview);
    header.style.background=rgba(c.panelColor,c.panelOpacity);header.style.borderBottomColor=c.accent;title.textContent=c.school;title.style.fontSize=c.headerSize/10+'em';
    ticker.style.background=rgba(c.panelColor,c.panelOpacity);ticker.style.borderTopColor=c.accent;show(ticker,c.ticker);
    var tt=ticker.querySelector('span');tt.textContent=c.tickerText;tt.style.fontSize=c.tickerSize/10+'em';tt.style.animationDuration=c.tickerSpeed+'s';
    c.plans.forEach(function(p,i){
      var panel=root.querySelector('.plan'+(i+1)), bar=panel.querySelector('.plan-title'), frame=panel.querySelector('iframe'), empty=panel.querySelector('.plan-empty');
      show(panel,p.enabled);panel.style.left=p.x+'%';panel.style.top=p.y+'%';panel.style.width=p.w+'%';panel.style.height=p.h+'%';panel.style.backgroundColor=rgba(c.panelColor,c.panelOpacity);panel.style.borderColor=c.accent;
      show(bar,p.heading);bar.textContent=p.title;bar.style.fontSize=c.headingSize/10+'em';
      if(preview){show(frame,false);show(empty,true);empty.textContent=p.url?'WebUntis · '+p.title:'Noch kein WebUntis-Link';}
      else {show(frame,!!p.url);show(empty,!p.url);empty.textContent='Kein WebUntis-Link eingerichtet';if(frame.getAttribute('data-url')!==p.url){frame.setAttribute('data-url',p.url);frame.src=p.url||'about:blank';}frame.style.width=(10000/p.zoom)+'%';frame.style.height=(10000/p.zoom)+'%';frame.style.transform='scale('+(p.zoom/100)+')';}
    });
  }
  function clock(root){var d=new Date();function pad(n){return ('0'+n).slice(-2);}root.querySelector('.clock').textContent=pad(d.getDate())+'.'+pad(d.getMonth()+1)+'.'+d.getFullYear()+'  |  '+pad(d.getHours())+':'+pad(d.getMinutes());}
  window.DSB={by:by,defaults:defaults,normalize:normalize,get:get,set:set,load:load,render:render,clock:clock};
}());
