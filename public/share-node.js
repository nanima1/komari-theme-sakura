
(function(){
  var nodes=null;
  function load(){return fetch('/api/nodes').then(function(r){return r.json()}).then(function(d){nodes=d.data||[]}).catch(function(){})}
  function addBtns(){
    if(!nodes)return;
    document.querySelectorAll('.sd-srv-card').forEach(function(card){
      if(card.querySelector('.tz-share'))return;
      var h=card.querySelector('.sd-srv-id h3');if(!h)return;
      var name=h.textContent.trim();
      var node=nodes.filter(function(n){return n.name===name})[0];if(!node)return;
      var b=document.createElement('button');
      b.className='tz-share';b.textContent='🔗 分享';
      b.style.cssText='position:absolute;top:10px;right:10px;z-index:5;background:rgba(20,22,42,.55);color:#ffd7e8;border:1px solid rgba(255,183,213,.55);border-radius:999px;padding:3px 10px;cursor:pointer;font-size:12px;backdrop-filter:blur(8px)';
      if(getComputedStyle(card).position==='static')card.style.position='relative';
      b.addEventListener('click',function(ev){
        ev.preventDefault();ev.stopPropagation();
        var url=location.origin+'/?node='+node.uuid;
        if(navigator.share){navigator.share({title:name+' · 黑白の探针',url:url}).catch(function(){})}
        else if(navigator.clipboard){navigator.clipboard.writeText(url);b.textContent='✓ 已复制';setTimeout(function(){b.textContent='🔗 分享'},1600)}
        else{prompt('复制分享链接',url)}
      });
      card.appendChild(b);
    });
  }
  function openShared(){
    var uuid=new URLSearchParams(location.search).get('node');
    if(!uuid||!nodes)return;
    var node=nodes.filter(function(n){return n.uuid===uuid})[0];if(!node)return;
    var tries=0;
    var iv=setInterval(function(){
      tries++;
      var cards=document.querySelectorAll('.sd-srv-card');
      for(var i=0;i<cards.length;i++){
        var h=cards[i].querySelector('.sd-srv-id h3');
        if(h&&h.textContent.trim()===node.name){clearInterval(iv);cards[i].scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){cards[i].click()},500);return}
      }
      if(tries>30)clearInterval(iv);
    },500);
  }
  load().then(function(){openShared();fetch('/api/me').then(function(r){return r.json()}).then(function(d){if(d&&d.logged_in){addBtns();new MutationObserver(addBtns).observe(document.body,{childList:true,subtree:true});setInterval(addBtns,3000)}}).catch(function(){})});
})();
