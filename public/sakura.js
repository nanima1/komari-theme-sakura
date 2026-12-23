(function(){
  var KEY='tz.sakura';
  var on=true;
  try{on=localStorage.getItem(KEY)==='1'}catch(e){}
  var cv=document.createElement('canvas');
  cv.id='tz-sakura';
  cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60';
  document.body.appendChild(cv);
  var ctx=cv.getContext('2d'),W,H,petals=[];
  function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight}
  resize();addEventListener('resize',resize);
  function make(init){
    var depth=.35+Math.random()*.65;
    return{x:Math.random()*(W+200)-100,y:init?Math.random()*H:-30,depth:depth,
      r:(5+Math.random()*7)*depth+2,
      vy:(.35+Math.random()*.55)*depth+.18,
      swayAmp:18+Math.random()*36,swaySpeed:.35+Math.random()*.55,
      rot:Math.random()*6.28,vr:(-.5+Math.random())*.012,
      flip:Math.random()*6.28,flipSpeed:.008+Math.random()*.02,
      ph:Math.random()*6.28,op:.3+depth*.55,baseX:0};
  }
  for(var i=0;i<34;i++){var p=make(true);p.baseX=p.x;petals.push(p)}
  var t=0,last=performance.now();
  function draw(now){
    var dt=Math.min(50,now-last)/16.7;last=now;
    ctx.clearRect(0,0,W,H);
    if(on){
      t+=.016*dt;
      var gust=Math.sin(t*.23)*.35+Math.sin(t*.071)*.45;
      petals.forEach(function(p,i){
        p.y+=p.vy*dt;
        p.baseX+=(gust*p.depth+.12)*dt;
        p.x=p.baseX+Math.sin(t*p.swaySpeed*2+p.ph)*p.swayAmp*.45;
        p.rot+=p.vr*dt+Math.sin(t*p.swaySpeed+p.ph)*.004*dt;
        p.flip+=p.flipSpeed*dt;
        if(p.y>H+30){petals[i]=make(false);petals[i].baseX=petals[i].x}
        if(p.baseX>W+160)p.baseX=-140;
        if(p.baseX<-180)p.baseX=W+120;
        var sx=Math.abs(Math.cos(p.flip))*.85+.15;
        ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.scale(sx,1);ctx.globalAlpha=p.op;
        var g=ctx.createLinearGradient(0,-p.r,0,p.r);
        g.addColorStop(0,'#ffd9e8');g.addColorStop(.55,'#ffb7d5');g.addColorStop(1,'#ff8fbe');
        ctx.fillStyle=g;
        ctx.beginPath();
        ctx.moveTo(0,-p.r*.72);
        ctx.bezierCurveTo(p.r*.25,-p.r*1.05,p.r*.95,-p.r*.75,p.r*.88,-p.r*.1);
        ctx.bezierCurveTo(p.r*.82,p.r*.55,p.r*.35,p.r*.95,0,p.r);
        ctx.bezierCurveTo(-p.r*.35,p.r*.95,-p.r*.82,p.r*.55,-p.r*.88,-p.r*.1);
        ctx.bezierCurveTo(-p.r*.95,-p.r*.75,-p.r*.25,-p.r*1.05,0,-p.r*.72);
        ctx.fill();
        ctx.strokeStyle='rgba(255,120,175,.35)';ctx.lineWidth=.6;ctx.stroke();
        ctx.restore();
      });
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
  function addBtn(){
    if(document.getElementById('tz-sakura-btn'))return;
    var els=document.querySelectorAll('button,a,div,span'),target=null;
    els.forEach(function(e){if((e.textContent||'').trim()==='天气')target=e});
    if(!target)return;
    var btn=document.createElement('button');
    btn.id='tz-sakura-btn';
    btn.textContent='🌸 樱花';
    btn.style.cssText='position:fixed;right:18px;bottom:76px;z-index:70;background:rgba(20,22,42,.55);color:#ffd7e8;border:1px solid rgba(255,183,213,.6);border-radius:999px;padding:6px 14px;margin:0 4px;cursor:pointer;font-size:13px;backdrop-filter:blur(10px)';
    btn.style.opacity=on?'1':'.45';
    btn.title='樱花瓣动画开关';
    btn.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();on=!on;try{localStorage.setItem(KEY,on?'1':'0')}catch(e){}btn.style.opacity=on?'1':'.45'});
    document.body.appendChild(btn);
  }
  addBtn();new MutationObserver(addBtn).observe(document.body,{childList:true,subtree:true});setInterval(addBtn,2000);
})();
