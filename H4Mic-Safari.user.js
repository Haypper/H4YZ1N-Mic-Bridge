// ==UserScript==
// @name H4 Mic Bridge
// @namespace H4YZ1N
// @version 1.0.0
// @match *://*/*
// @grant none
// ==/UserScript==
(function(){if(window.__h4mic)return;window.__h4mic=1;
var b=document.createElement('button');b.textContent='🎙️ H4 Mic';
b.style.cssText='position:fixed;right:14px;bottom:90px;z-index:2147483647;background:#22ff88;color:#000;border:0;border-radius:999px;padding:13px 18px;font-weight:800';
b.onclick=function(){location.href='https://haypper.github.io/H4YZ1N-Mic-Bridge/?role=send'};
document.body.appendChild(b);})();
