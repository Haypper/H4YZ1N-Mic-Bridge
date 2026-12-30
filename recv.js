(function(){if(window.__h4micRecv)return;window.__h4micRecv=1;
var d=document.createElement('div');
d.style.cssText='position:fixed;right:12px;bottom:12px;z-index:2147483647;background:#05070d;color:#e8eefc;border:2px solid #22ff88;border-radius:14px;padding:16px;font-family:sans-serif;text-align:center;width:260px';
d.innerHTML='<b>🎙️ H4 Mic</b><div id="h4st">Carregando...</div><div id="h4code" style="font-size:34px;color:#22ff88;letter-spacing:3px"></div>';
document.body.appendChild(d);
var s=document.createElement('script');s.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';
s.onload=function(){
 var c=Math.random().toString(36).slice(2,8).toUpperCase();
 document.getElementById('h4code').textContent=c;
 document.getElementById('h4st').textContent='Digite no iPhone:';
 var peer=new Peer('h4mic-'+c);
 peer.on('call',function(call){call.answer();call.on('stream',function(stream){
  var a=document.createElement('audio');a.autoplay=true;a.srcObject=stream;document.body.appendChild(a);a.play();
  document.getElementById('h4st').textContent='Microfone conectado ✅';
 })});
 peer.on('error',function(e){document.getElementById('h4st').textContent='Erro: '+e.type});
};
document.body.appendChild(s);})();
